// used for dashboard, results and leaderboard to fetch all participants
export default defineEventHandler(async (_event) => {
	const participants = (await store.getItem("participants")) ?? [];
	console.log(`Returning ${participants.length} entries`);
	return participants;
});
