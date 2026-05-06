// @ts-check
import withNuxt from "./.nuxt/eslint.config.mjs";

export default withNuxt({
	rules: {
		// for whatever reason my editor self-closes all elements and i cba to fix it
		"vue/html-self-closing": "off",
	},
});
