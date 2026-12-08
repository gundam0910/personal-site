import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { MemoryRouter } from "react-router";
import Home, { links, meta } from "../routes/home";

describe("Home meta/SEO", () => {
	const metas = meta({} as Parameters<typeof meta>[0]);

	it("titles the page and describes the positioning", () => {
		expect(metas).toEqual(
			expect.arrayContaining([
				{ title: "Geoffrey Ayap — Senior Software Engineer" },
				{
					name: "description",
					content: expect.stringContaining("can't afford downtime"),
				},
			]),
		);
	});

	it("carries Open Graph and Twitter card tags with the share image", () => {
		expect(metas).toEqual(
			expect.arrayContaining([
				{ property: "og:image", content: "https://geoff-ayap.site/og.png" },
				{ property: "og:url", content: "https://geoff-ayap.site/" },
				{ property: "og:image:width", content: "1200" },
				{ property: "og:image:height", content: "630" },
				{ name: "twitter:card", content: "summary_large_image" },
			]),
		);
	});

	it("sets the canonical URL", () => {
		expect(links()).toEqual([
			{ rel: "canonical", href: "https://geoff-ayap.site/" },
		]);
	});
});

describe("Home composition", () => {
	it("mounts all five sections in order under the shared shell", () => {
		const { container } = render(
			<MemoryRouter>
				<Home />
			</MemoryRouter>,
		);
		for (const id of ["about", "experience", "projects", "recognition", "contact"]) {
			expect(container.querySelector(`#${id}`)).not.toBeNull();
		}
		expect(container.querySelector("h1")?.textContent).toBe("Geoffrey Ayap");
	});

	it("embeds Person JSON-LD", () => {
		const { container } = render(
			<MemoryRouter>
				<Home />
			</MemoryRouter>,
		);
		const ld = container.querySelector('script[type="application/ld+json"]');
		expect(ld).not.toBeNull();
		const data = JSON.parse(ld?.textContent ?? "{}") as Record<string, unknown>;
		expect(data["@type"]).toBe("Person");
		expect(data.url).toBe("https://geoff-ayap.site/");
	});
});
