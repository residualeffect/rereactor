import { defineConfig } from "vitest/config";

export default defineConfig({
	test: {
		environment: "jsdom",
		include: ["tests/**/*.test.tsx"],
		coverage: {
			provider: "v8",
			reporter: ["html", "json"],
			reportsDirectory: ".output/coverage"
		}
	}
});
