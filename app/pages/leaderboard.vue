<script setup lang="ts">
import { ref, computed } from "vue";

const { data: participants } =
	await useFetch<Participant[]>("/api/participants");

const view = ref<"individuals" | "teams">("individuals");

// calculate the rankings for each individual
const individualRankings = computed(() => {
	if (!participants.value) return [];
	return (
		participants.value
			// .filter((participant) => participant.type === "individual")
			.map((participant) => {
				const totalScore = Object.values(participant.scores || {}).reduce(
					(sum, score) => sum + score,
					0,
				);
				const scoredEvents = Object.keys(participant.scores || {}).length;
				const registeredEvents = participant.events?.length || 0;
				return {
					id: participant.id,
					name:
						participant.type == "team"
							? `${participant.fullName} (${participant.teamName})`
							: participant.fullName,
					score: totalScore,
					subtitle: `${scoredEvents} / ${registeredEvents} events scored`,
				};
			})
			.sort(
				(participantA, participantB) =>
					participantB.score - participantA.score,
			)
	);
});

// and for each team
const teamRankings = computed(() => {
	if (!participants.value) return [];
	const teamsMap = new Map<
		string,
		{ name: string; memberCount: number; score: number }
	>();

	participants.value.forEach((participant) => {
		if (participant.type !== "team" || !participant.teamName) return;
		const teamName = participant.teamName as string;
		if (!teamsMap.has(teamName)) {
			teamsMap.set(teamName, {
				name: teamName,
				memberCount: 0,
				score: 0,
			});
		}
		const team = teamsMap.get(teamName)!;
		team.memberCount++;

		let memberScore = 0;
		if (participant.scores) {
			for (const [eventName, score] of Object.entries(participant.scores)) {
				if (TEAM_EVENTS.includes(eventName)) {
					memberScore += score;
				}
			}
		}
		team.score += memberScore;
	});

	return Array.from(teamsMap.values())
		.map((team) => ({
			name: team.name,
			score: team.score,
			subtitle: `${team.memberCount} / ${MAX_TEAM_SIZE} members`,
		}))
		.sort((teamA, teamB) => teamB.score - teamA.score);
});

function getRankIcon(rank: number) {
	if (rank === 1)
		return {
			name: "material-symbols:emoji-events",
			color: "text-yellow-500",
		};
	if (rank === 2)
		return { name: "material-symbols:emoji-events", color: "text-slate-400" };
	if (rank === 3)
		return { name: "material-symbols:emoji-events", color: "text-amber-700" };
	return null;
}
</script>

<template>
	<div class="flex flex-col w-full gap-5 items-center">
		<main class="rounded-2xl w-full flex flex-col gap-3">
			<div class="bg-neutral-800 rounded-xl overflow-hidden shadow-sm">
				<div
					class="px-6 py-4 flex justify-between items-center border-b border-neutral-700"
				>
					<h2 class="text-2xl font-semibold text-white">
						Current Standings
					</h2>
					<div class="flex bg-neutral-700 p-1 gap-1 rounded-lg">
						<button
							:class="[
								'px-4 py-2 rounded-md text-sm font-medium transition-colors',
								view === 'individuals'
									? 'bg-primary-500 text-white shadow-sm'
									: 'text-neutral-300 hover:text-white hover:bg-neutral-600',
							]"
							@click="view = 'individuals'"
						>
							Individuals
						</button>
						<button
							:class="[
								'px-4 py-2 rounded-md text-sm font-medium transition-colors',
								view === 'teams'
									? 'bg-primary-500 text-white shadow-sm'
									: 'text-neutral-300 hover:text-white hover:bg-neutral-600',
							]"
							@click="view = 'teams'"
						>
							Teams
						</button>
					</div>
				</div>

				<div v-if="view === 'individuals'" class="w-full">
					<div v-if="individualRankings.length === 0" class="w-full">
						<p class="text-neutral-500 w-full text-center py-8">
							No individual participants registered yet.
						</p>
					</div>
					<div v-else class="divide-y divide-neutral-700/50">
						<div
							v-for="(participant, index) in individualRankings"
							:key="participant.id"
							:class="[
								'flex items-center px-6 py-4 transition-colors',
								index === 0
									? 'bg-primary-900/10 hover:bg-primary-900/20'
									: 'hover:bg-neutral-700/30',
							]"
						>
							<div
								class="w-12 text-center flex justify-center items-center"
							>
								<UIcon
									v-if="getRankIcon(index + 1)"
									:name="getRankIcon(index + 1)!.name"
									:class="['text-2xl', getRankIcon(index + 1)!.color]"
								/>
								<span v-else class="text-neutral-400 font-medium">{{
									index + 1
								}}</span>
							</div>
							<div class="flex-1 ml-4">
								<p class="font-semibold text-white text-lg">
									{{ participant.name }}
								</p>
								<p class="text-sm text-neutral-400">
									{{ participant.subtitle }}
								</p>
							</div>
							<div class="text-right">
								<p class="text-xl font-bold text-white">
									{{ participant.score }}
								</p>
								<p
									class="text-xs text-neutral-400 uppercase tracking-wider font-medium"
								>
									points
								</p>
							</div>
						</div>
					</div>
				</div>

				<div v-if="view === 'teams'" class="w-full">
					<div v-if="teamRankings.length === 0" class="w-full">
						<p class="text-neutral-500 w-full text-center py-8">
							No teams registered yet.
						</p>
					</div>
					<div v-else class="divide-y divide-neutral-700/50">
						<div
							v-for="(team, index) in teamRankings"
							:key="team.name"
							:class="[
								'flex items-center px-6 py-4 transition-colors',
								index === 0
									? 'bg-primary-900/10 hover:bg-primary-900/20'
									: 'hover:bg-neutral-700/30',
							]"
						>
							<div
								class="w-12 text-center flex justify-center items-center"
							>
								<UIcon
									v-if="getRankIcon(index + 1)"
									:name="getRankIcon(index + 1)!.name"
									:class="['text-2xl', getRankIcon(index + 1)!.color]"
								/>
								<span v-else class="text-neutral-400 font-medium">{{
									index + 1
								}}</span>
							</div>
							<div class="flex-1 ml-4">
								<p class="font-semibold text-white text-lg">
									{{ team.name }}
								</p>
								<p class="text-sm text-neutral-400">
									{{ team.subtitle }}
								</p>
							</div>
							<div class="text-right">
								<p class="text-xl font-bold text-white">
									{{ team.score }}
								</p>
								<p
									class="text-xs text-neutral-400 uppercase tracking-wider font-medium"
								>
									points
								</p>
							</div>
						</div>
					</div>
				</div>
			</div>
		</main>
	</div>
</template>
