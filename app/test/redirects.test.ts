import { describe, expect, it } from "vitest";
import { loader } from "../routes/legacy-redirects";

type LoaderArgs = Parameters<typeof loader>[0];
const args = (legacy: string) => ({ params: { legacy } }) as unknown as LoaderArgs;

describe("legacy route redirects", () => {
	const cases = [
		["about", "/#about"],
		["experience", "/#experience"],
		["projects", "/#projects"],
		["contact", "/#contact"],
	] as const;

	for (const [legacy, expected] of cases) {
		it(`301s /${legacy} to ${expected}`, async () => {
			const res = await loader(args(legacy));
			expect(res.status).toBe(301);
			expect(res.headers.get("location")).toBe(expected);
		});
	}

	it("404s unknown single-segment paths", async () => {
		await expect(loader(args("nope"))).rejects.toMatchObject({ status: 404 });
	});
});
