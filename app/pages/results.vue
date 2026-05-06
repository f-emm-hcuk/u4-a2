<script setup lang="ts">
import z from "zod";
import type { FormSubmitEvent } from "@nuxt/ui";

const {
	data: participants,
	error,
	status,
} = useFetch("/api/participants", { lazy: true });

const participantOptions = computed(() => {
	if (!participants.value) return [];
	return participants.value.map((participant) => ({
		label:
			participant.fullName +
			(participant.type === "team" ? ` (${participant.teamName})` : ""),
		value: participant.id,
		events: participant.events,
	}));
});

const schema = z.object({
	participantId: z
		.string("Participant is required")
		.min(1, "Participant is required"),
	event: z.string("Event is required").min(1, "Event is required"),
	rank: z
		.number("Rank is required")
		.min(1, "Rank must be at least 1")
		.max(20, "Rank must not exceed 20"),
});

type Schema = z.output<typeof schema>;
const state = reactive<Partial<Schema>>({
	participantId: undefined,
	event: undefined,
	rank: undefined,
});

let previousParticipantId: string | undefined = undefined;
watch(state, () => {
	if (state.participantId !== previousParticipantId) {
		console.log("clearing");
		state.event = undefined;
		state.rank = undefined;
	}
	previousParticipantId = state.participantId;
});

const availableEvents = computed(() => {
	if (!state.participantId) return [];
	const participant = participantOptions.value.find(
		(otherParticipant) => otherParticipant.value === state.participantId,
	);
	return participant?.events || [];
});

const toast = useToast();
async function onSubmit(formEvent: FormSubmitEvent<Schema>) {
	await $fetch(
		`/api/participants/${formEvent.data.participantId}/results/${formEvent.data.event}`,
		{
			method: "POST",
			body: { rank: formEvent.data.rank },
		},
	);

	toast.add({
		id: "submitted",
		title: "Success",
		description: "Result has been saved.",
		color: "success",
	});

	state.participantId = undefined;
	state.event = undefined;
	state.rank = undefined;
}
</script>

<template>
	<div class="flex flex-col w-full gap-5 items-center">
		<main class="rounded-2xl w-full flex flex-col gap-3 max-w-xl">
			<div class="bg-neutral-800 rounded-xl">
				<h2 class="text-2xl px-4 py-3 font-semibold">
					Enter Event Results
				</h2>
				<hr class="text-neutral-700" />
				<UForm
					:schema="schema"
					:state="state"
					class="flex flex-col px-4 py-4 gap-4"
					@submit="onSubmit"
				>
					<UFormField label="Participant" name="participantId">
						<USelect
							v-model="state.participantId"
							class="w-full"
							placeholder="Select a participant..."
							:loading="status == 'pending'"
							:items="participantOptions"
							:disabled="participantOptions.length === 0"
						/>

						<p v-if="error" class="text-red-400 text-xs mt-1">
							Failed to fetch participants: {{ error }}
						</p>
						<p
							v-if="
								participantOptions.length === 0 && status !== 'pending'
							"
							class="text-xs text-neutral-500 mt-1"
						>
							No participants registered yet.
						</p>
					</UFormField>

					<UFormField label="Event" name="event">
						<USelect
							v-model="state.event"
							class="w-full"
							placeholder="Select event..."
							:items="availableEvents"
							:disabled="
								!state.participantId || availableEvents.length === 0
							"
						/>
						<p
							v-if="state.participantId && availableEvents.length === 0"
							class="text-xs text-neutral-500 mt-1"
						>
							This participant is not registered for any events.
						</p>
					</UFormField>

					<UFormField label="Rank / Placing" name="rank">
						<UInput
							v-model="state.rank"
							type="number"
							min="1"
							class="w-full"
							placeholder="e.g. 1 for first place"
						/>
						<p class="text-xs text-neutral-500 mt-1">
							1st = 100pts, 2nd = 95pts, 3rd = 90pts, etc.
						</p>
					</UFormField>

					<UButton
						icon="material-symbols:save-outline"
						type="submit"
						class="w-full justify-center mt-2"
						size="lg"
						color="primary"
						loading-auto
					>
						Save Result
					</UButton>
				</UForm>
			</div>
		</main>
	</div>
</template>
