export const EVENTS = ["5K Run", "10K Cycling", "Plank Challenge"];

export const TEAM_EVENTS = [
	"Obstacle Course (Team)",
	"Rowing Machine Relay (Team)",
];

export const ALL_EVENTS = EVENTS.concat(TEAM_EVENTS);

// so 1st is 100, 2nd is 95, 3rd is 90, and so on, 20th and lower gives 0 score
export const SCORE_PER_RANKING = 5;
export const FIRST_SCORE = 100;
