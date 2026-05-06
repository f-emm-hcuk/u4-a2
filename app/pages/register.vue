<script setup lang="ts">
import z from "zod";
import type { FormSubmitEvent } from "@nuxt/ui";

// due to limitations in zod and/or nuxt ui, unions don't work properly with form validation so we have to use a custom-ish schema
// import { simpleSchema, type SimpleSchema } from "#shared/participants";

const simpleSchema = z.object({
	fullName: z.string("Full name is required").min(1, "Full name is required"),
	type: z.string("Type is required").min(1, "Type is required"),
	// if type is team, teamName is required to be a string
	teamName: z.custom<string | undefined>((value) => {
		if (!z.string().safeParse(value)) return false;
		if (state.type == "individual") return true;
		if (state.type == "team" && !z.string().safeParse(value)) return false;

		return value;
	}, "Team name is required"),
	events: z.array(z.string()).min(1, "Select at least one event"),
});

type SimpleSchema = z.output<typeof simpleSchema>;
const state = reactive<Partial<SimpleSchema>>({
	fullName: undefined,
	type: "individual",
	teamName: undefined,
	events: [],
});

const events = computed(() =>
	EVENTS.concat(state.type === "team" ? TEAM_EVENTS : []),
);

watch(
	() => state.type,
	(newType) => {
		if (newType == "individual") {
			state.events = state.events?.filter(
				(event) => !event.includes("Team"),
			);
		}
	},
);

function clear() {
	Object.assign(state, {
		fullName: undefined,
		type: "individual",
		teamName: undefined,
		events: [],
	});
}

const toast = useToast();
async function onSubmit(event: FormSubmitEvent<SimpleSchema>) {
	await $fetch("/api/participants", { method: "POST", body: event.data });
	toast.add({
		id: "submitted",
		title: "Success",
		description: "You have been registered.",
		color: "success",
	});

	clear();
	// sometimes it doesn't clear properly on the UI
	setTimeout(clear, 300);
}
</script>

<template>
	<div class="flex flex-col w-full gap-5 items-center">
		<main class="rounded-2xl w-full flex flex-col gap-3 max-w-xl">
			<div class="bg-neutral-800 rounded-xl">
				<h2 class="text-2xl px-4 py-3 font-semibold">
					Register New Participant
				</h2>
				<hr class="text-neutral-700" />
				<UForm
					:schema="simpleSchema"
					:state="state"
					class="flex flex-col px-4 py-4 gap-4"
					@submit="onSubmit"
				>
					<UFormField label="Full Name" name="fullName">
						<UInput
							v-model="state.fullName"
							class="w-56"
							placeholder="e.g. John Pork"
						/>
					</UFormField>

					<UFormField label="Type" name="type">
						<USelect
							v-model="state.type"
							class="w-56"
							:items="[
								{ label: 'Individual Competitor', value: 'individual' },
								{ label: 'Team Member', value: 'team' },
							]"
						/>
					</UFormField>

					<UFormField
						v-if="state.type === 'team'"
						label="Team Name"
						name="teamName"
					>
						<UInput
							v-model="state.teamName"
							class="w-56"
							placeholder="e.g. Team Chicken"
						/>
					</UFormField>

					<UFormField label="Events to Enter" name="events">
						<UCheckboxGroup v-model="state.events" :items="events" />
					</UFormField>

					<UButton
						icon="material-symbols:send-outline"
						type="submit"
						class="w-full justify-center mt-2"
						size="lg"
						color="primary"
						loading-auto
					>
						Register Participant
					</UButton>
				</UForm>
			</div>
		</main>
	</div>
</template>
