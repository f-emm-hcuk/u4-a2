// i somewhat regret sticking with no abbreviations and having to type "participant" a million times

// used for /results to add scores for a participant
export default defineEventHandler(async (event) => {
	const id = getRouterParam(event, "id");
	const eventName = getRouterParam(event, "event");
	const body = await readBody(event);
	const ranking = typeof body == "object" ? (body.rank as number) : null;

	if (
		typeof id !== "string" ||
		typeof eventName !== "string" ||
		typeof ranking !== "number" ||
		!ALL_EVENTS.includes(eventName)
	) {
		throw createError({
			statusCode: 400,
			statusText: "Bad Request",
			message: "Invalid params or body",
		});
	}

	const participants = (await store.getItem("participants")) ?? [];

	// scoring logic: 100 - ((rank - 1) * 5)
	// constants defined in shared/types/events.ts (auto-imported by nitro)
	const score = Math.max(0, FIRST_SCORE - (ranking - 1) * SCORE_PER_RANKING);

	participants.map((participant) => {
		if (participant.id !== id) return participant;
		return {
			...participant,
			scores: {
				...participant.scores,
				[eventName]: score,
			},
		};
	});

	await store.setItem("participants", participants);

	return {
		success: true,
	};
});
