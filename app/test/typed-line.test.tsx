import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { TypedLine } from "../components/TypedLine";

const phrases = [
	"I build core banking systems",
	"I build government platforms",
	"I build super-app portals",
];

function stubMatchMedia(matches: boolean) {
	vi.stubGlobal(
		"matchMedia",
		vi.fn().mockReturnValue({
			matches,
			media: "(prefers-reduced-motion: reduce)",
			onchange: null,
			addListener: () => {},
			removeListener: () => {},
			addEventListener: () => {},
			removeEventListener: () => {},
			dispatchEvent: () => false,
		}),
	);
}

afterEach(() => {
	vi.unstubAllGlobals();
});

describe("TypedLine", () => {
	it("renders the first phrase with a prompt glyph", () => {
		render(<TypedLine phrases={phrases} />);
		expect(screen.getByText(phrases[0])).toBeInTheDocument();
		expect(screen.getByText(">")).toBeInTheDocument();
	});

	it("renders statically under prefers-reduced-motion", async () => {
		stubMatchMedia(true);
		const { container } = render(<TypedLine phrases={phrases} />);
		await new Promise((r) => setTimeout(r, 150));
		expect(container.querySelector(".typed")?.textContent).toBe(phrases[0]);
		expect(container.querySelector(".caret")).toBeNull();
	});
});
