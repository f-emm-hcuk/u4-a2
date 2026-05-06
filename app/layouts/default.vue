<script setup lang="ts">
const route = useRoute();
const tabs = {
	Dashboard: "/dashboard",
	Register: "/register",
	Results: "/results",
	Leaderboard: "/leaderboard",
};
</script>

<template>
	<div
		class="bg-neutral-900 flex flex-col p-5 min-h-screen gap-4 max-w-5xl mx-auto text-neutral-100"
	>
		<h1 class="text-3xl font-bold">Fitness Challenge Scoring</h1>
		<!-- using role="navigation" ensures screen readers understand this element properly -->
		<div class="flex bg-neutral-800 rounded-2xl p-2 gap-1" role="navigation">
			<!-- semantic button element to allow keyboard navigation -->
			<!-- using vue list rendering to reduce repeated code and ensure tabs are extensible -->
			<NuxtLink
				v-for="(path, name) in tabs"
				:key="path"
				:class="[
					route.path == path
						? 'bg-primary-500 hover:bg-primary-400 text-neutral-100'
						: 'text-neutral-500 hover:bg-neutral-700',
					// using focus-visible: (or just focus:) pseudo classes means keyboard navigation looks consistent with the site's theme
					'w-full text-center py-3 rounded-md focus-visible:bg-neutral-700 focus-visible:text-neutral-400 focus-visible:outline-none transition-colors',
				]"
				:to="path"
			>
				{{ name }}
			</NuxtLink>
		</div>
		<slot />
	</div>
</template>
