import { randomUUIDv7 } from "bun";

// used for register to create a new participant
// in production this would have rate limits and more checks
export default defineEventHandler(async (event) => {
	const participants = (await store.getItem("participants")) ?? [];

	if (
		participants.filter((participant) => participant.type == "individual")
			.length >= MAX_INDIVIDUALS
	) {
		throw createError({
			statusCode: 400,
			statusText: "Bad Request",
			message: `The ${MAX_INDIVIDUALS} spaces for individuals have been taken`,
		});
	}

	const rawParticipant = await readBody(event);

	const result = participantSchema.safeParse(rawParticipant);
	if (!result.success) {
		throw createError({
			statusCode: 400,
			statusText: "Bad Request",
			message: "Invalid input",
			data: result.error,
		});
	}

	const id = randomUUIDv7().slice(-5);
	participants.push({
		id,
		scores: {},
		...result.data,
	});

	console.log(`Adding ${id}, now have ${participants.length} entries`);
	await store.setItem("participants", participants);

	return {
		success: true,
		entries: await store.getItem("participants"),
	};
});
