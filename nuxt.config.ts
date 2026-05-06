import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
	compatibilityDate: "2025-07-15",
	devtools: { enabled: false },
	modules: ["@nuxt/ui", "@nuxt/icon", "@nuxt/eslint", "@nuxtjs/google-fonts"],
	css: ["~/assets/css/main.css"],
	vite: {
		plugins: [tailwindcss()],
		optimizeDeps: { include: ["@vue/devtools-core", "@vue/devtools-kit"] },
	},
	googleFonts: {
		families: {
			Inter: "200..700",
		},
	},
	routeRules: {
		"/": { redirect: "/dashboard" },
	},
});
