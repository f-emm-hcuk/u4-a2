// used for /dashboard to delete participants
export default defineEventHandler(async (event) => {
	const id = getRouterParam(event, "id");

	if (typeof id !== "string") {
		throw createError({
			statusCode: 400,
			statusText: "Bad Request",
			message: "Invalid participant ID",
		});
	}

	const participants = (await store.getItem("participants")) ?? [];
	const newParticipants = participants.filter(
		(participant) => participant.id !== id,
	);
	if (newParticipants.length == participants.length) {
		throw createError({
			statusCode: 404,
			statusText: "Not Found",
			message: `Could not find participant with ID ${id}`,
		});
	}
	await store.setItem("participants", newParticipants);
	console.log(`Deleted ${id}, now have ${participants.length}`);

	return {
		success: true,
	};
});
