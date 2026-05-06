<script setup lang="ts">
import type { WatchHandle } from "vue";

const {
	data: participants,
	error,
	status,
	refresh,
} = useFetch("/api/participants", { lazy: true });

let hasFirstLoaded = false;
let watcher: WatchHandle | null = null;
watcher = watch(participants, () => {
	hasFirstLoaded = true;
	watcher?.stop();
});

const teamNames = new Set(
	participants.value
		?.map((participant) =>
			participant.type == "team" ? participant.teamName : undefined,
		)
		.filter((item) => item),
);

async function deleteParticipant(id: string) {
	await $fetch(`/api/participants/${id}`, { method: "DELETE" });
	refresh();
}
</script>

<template>
	<div class="flex flex-col w-full gap-3 items-center">
		<main class="rounded-2xl w-full flex flex-col gap-3">
			<div class="grid grid-cols-2 md:grid-cols-4 gap-3 w-full">
				<div
					aria-label="Statistics"
					class="flex flex-col w-full items-center gap-1 bg-neutral-800 p-3 rounded-xl flex-wrap"
				>
					<h2 class="uppercase text-center text-neutral-400">
						Individuals
					</h2>
					<span class="text-primary-500 text-3xl"
						>{{ participants?.length ?? "?"
						}}<span class="text-xl">/{{ MAX_INDIVIDUALS }}</span></span
					>
				</div>
				<div
					class="flex flex-col w-full items-center gap-1 bg-neutral-800 p-3 rounded-xl"
				>
					<h2 class="uppercase text-center text-neutral-400">Teams</h2>
					<span class="text-green-600 text-3xl"
						>{{ teamNames.size ?? "?"
						}}<span class="text-xl">/{{ MAX_TEAMS }}</span></span
					>
				</div>
				<div
					class="flex flex-col w-full items-center gap-1 bg-neutral-800 p-3 rounded-xl"
				>
					<h2 class="uppercase text-center text-neutral-400">
						Team Members
					</h2>
					<span class="text-orange-600 text-3xl">{{
						participants?.filter(
							(participant) => participant.type == "team",
						).length ?? "?"
					}}</span>
				</div>
				<div
					class="flex flex-col w-full items-center gap-1 bg-neutral-800 p-3 rounded-xl"
				>
					<h2 class="uppercase text-center text-neutral-400">
						Results Entered
					</h2>
					<span class="text-purple-600 text-3xl">{{
						participants?.reduce(
							(sum, participant) =>
								sum + Object.values(participant.scores).length,
							0,
						) ?? "?"
					}}</span>
				</div>
			</div>
			<div class="bg-neutral-800 rounded-xl">
				<h2 class="text-2xl px-4 py-3 font-semibold">Participants</h2>
				<hr class="text-neutral-700" />
				<div class="flex flex-col p-1">
					<!-- show some text if it's loading, there's an error, or there are no results -->
					<div
						v-if="status === 'pending' && !hasFirstLoaded"
						class="flex gap-2 my-4 w-full justify-center items-center text-neutral-400"
					>
						<!-- this doesnt show for refreshes to avoid flashing it (!hasFirstLoaded) -->
						<UIcon
							name="material-symbols:progress-activity"
							class="animate-spin"
						/>
						Loading participants
					</div>
					<p v-if="error" class="text-red-400 my-4 w-full text-center">
						Failed to fetch participants: {{ error }}
					</p>
					<p
						v-if="participants?.length == 0"
						class="text-neutral-500 my-4 w-full text-center"
					>
						No participants - go to
						<NuxtLink
							class="text-neutral-400 cursor-pointer underline underline-offset-3"
							to="/register"
						>
							Registration
						</NuxtLink>
						to get started
					</p>
					<table
						v-if="(participants?.length ?? 0) > 0"
						class="border-separate border-spacing-0"
					>
						<thead>
							<tr class="text-left">
								<th class="px-4 py-2">Name</th>
								<!-- <th class="px-4 py-2">Type</th> -->
								<th class="px-4 py-2">Team</th>
								<th class="px-4 py-2">Events</th>
								<th class="px-4 py-2 text-right">Total</th>
								<th><!-- delete icon --></th>
							</tr>
						</thead>
						<tbody>
							<tr
								v-for="participant in participants"
								:key="participant.id"
								:data-id="participant.id"
								class="text-neutral-300 group transition-colors *:group-hover:bg-neutral-700/50 *:px-4 *:py-2"
							>
								<!-- using *: to reduce repetitiveness to show that i can -->
								<td class="font-medium text-neutral-100 rounded-l-lg">
									{{ participant.fullName }}
								</td>
								<td>
									{{
										participant.type == "team"
											? participant.teamName
											: "—"
									}}
								</td>
								<td>
									{{
										participant.events
											? `Events: ${participant.events.map((event) => event.replace(" (Team)", "")).join(", ")}`
											: "—"
									}}
									<!-- the em dash was written by a human -->
								</td>
								<td class="text-right">
									{{
										Object.values(participant.scores).reduce(
											(sum, score) => sum + score,
											0,
										)
									}}
								</td>
								<td class="rounded-r-lg p-1! text-right">
									<UButton
										variant="ghost"
										color="error"
										class="rounded-sm"
										icon="material-symbols:delete-outline"
										@click="deleteParticipant(participant.id)"
									/>
								</td>
							</tr>
						</tbody>
					</table>
					<div class="flex"></div>
				</div>
			</div>
		</main>
	</div>
</template>
