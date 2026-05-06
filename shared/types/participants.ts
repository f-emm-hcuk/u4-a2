import * as z from "zod";

export const MAX_INDIVIDUALS = 20;
export const MAX_TEAMS = 4;
export const MAX_TEAM_SIZE = 5;

export type Participant = {
	id: string;
	fullName: string;
	events: string[];
	scores: Record<string, number>;
} & (
	| {
			type: "individual";
	  }
	| {
			type: "team";
			teamName: string;
	  }
);

export const participantSchema = z.union([
	z.object({
		fullName: z.string("Full name is required").min(1),
		type: z.literal("team", "Type is required"),
		teamName: z.string("Team name is required").min(1),
		events: z.array(z.string()).min(1, "Select at least one event"),
	}),
	z.object({
		fullName: z.string("Full name is required").min(1),
		type: z.literal("individual", "Type is required"),
		events: z.array(z.string()).min(1, "Select at least one event"),
	}),
]);

// export const simpleSchema = z.object({
// 	fullName: z.string("Full name is required").min(1),
// 	type: z.string("Type is required").min(1),
// 	teamName: z.string().custom((value) => {
// 		if ()
// 	}),
// 	events: z.array(z.string()).min(1, "Select at least one event"),
// });

export type ParticipantSchema = z.output<typeof participantSchema>;
