import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import tseslint from "typescript-eslint";

export default tseslint.config(
	{
		ignores: [
			"build/**",
			".react-router/**",
			".superpowers/**",
			"node_modules/**",
			"worker-configuration.d.ts",
		],
	},
	js.configs.recommended,
	...tseslint.configs.recommended,
	{
		files: ["**/*.{js,jsx,ts,tsx}"],
		plugins: { "react-hooks": reactHooks },
		languageOptions: {
			globals: { ...globals.browser, ...globals.node },
		},
		rules: {
			...reactHooks.configs.recommended.rules,
			// Template code uses the leading-underscore convention for
			// intentionally unused parameters (e.g. `_loadContext`).
			"@typescript-eslint/no-unused-vars": [
				"error",
				{ argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
			],
		},
	},
);
