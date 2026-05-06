import type { Participant } from "~~/shared/types/participants";

/*
	by default useStorage uses memory, so it isn't saved across sessions and wouldn't be used in production
	for a real website i would probably use a mysql database, with this in nuxt.config.ts:
	nitro: {
		storage: {
			store: {
				driver: "sqlite",
				database: "storage",
				user: useRuntimeConfig().databaseUser,
				password: useRuntimeConfig().databasePassword,
			}
		}
	}
	docs: https://nitro.build/docs/storage
*/
export const store = useStorage<{ participants: Participant[] }>();

(async () => {
	if (!import.meta.dev) return;
	const currentParticipants = await store.getItem("participants");
	if (currentParticipants && currentParticipants.length > 0) return;

	const participants: Participant[] = [
		{
			id: "dev1",
			fullName: "John Pork",
			events: ["5K Run"],
			type: "individual",
			scores: {
				"5K Run": 85,
			},
		},
		{
			id: "dev2",
			fullName: "Alice Smith",
			events: ["10K Cycling", "Plank Challenge"],
			type: "individual",
			scores: {
				"10K Cycling": 92,
				"Plank Challenge": 78,
			},
		},
		{
			id: "dev3",
			fullName: "Bob Johnson",
			events: ["5K Run", "Plank Challenge"],
			type: "individual",
			scores: {
				"5K Run": 70,
			},
		},
		{
			id: "dev4",
			fullName: "Sarah Connor",
			events: ["Obstacle Course (Team)", "10K Cycling"],
			type: "team",
			teamName: "The Terminators",
			scores: {
				"Obstacle Course (Team)": 95,
				"10K Cycling": 88,
			},
		},
		{
			id: "dev5",
			fullName: "Kyle Reese",
			events: ["Obstacle Course (Team)", "Rowing Machine Relay (Team)"],
			type: "team",
			teamName: "The Terminators",
			scores: {
				"Obstacle Course (Team)": 90,
				"Rowing Machine Relay (Team)": 82,
			},
		},
		{
			id: "dev6",
			fullName: "Tony Stark",
			events: ["Rowing Machine Relay (Team)"],
			type: "team",
			teamName: "Avengers",
			scores: {
				"Rowing Machine Relay (Team)": 99,
			},
		},
		{
			id: "dev7",
			fullName: "Steve Rogers",
			events: ["Obstacle Course (Team)", "Rowing Machine Relay (Team)"],
			type: "team",
			teamName: "Avengers",
			scores: {
				"Obstacle Course (Team)": 98,
				"Rowing Machine Relay (Team)": 95,
			},
		},
	];

	await store.setItem("participants", participants);
})();
