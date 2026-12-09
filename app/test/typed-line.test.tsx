import { act, render, screen } from "@testing-library/react";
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
	vi.useRealTimers();
});

describe("TypedLine", () => {
	it("renders the first phrase with a prompt glyph", () => {
		render(<TypedLine phrases={phrases} />);
		expect(screen.getByText(phrases[0])).toBeInTheDocument();
		expect(screen.getByText(">")).toBeInTheDocument();
	});

	it("keeps animating even when the OS asks for reduced motion", () => {
		stubMatchMedia(true);
		vi.useFakeTimers();
		try {
			const { container } = render(<TypedLine phrases={phrases} />);
			expect(container.querySelector(".caret")).not.toBeNull();
			act(() => {
				vi.advanceTimersByTime(2000);
			});
			// 1900ms after mount the first tick starts deleting — proof it runs.
			expect(container.querySelector(".typed")?.textContent).not.toBe(phrases[0]);
		} finally {
			vi.useRealTimers();
		}
	});
});
