import "@testing-library/jest-dom/vitest";

// jsdom does not implement matchMedia; the theme script and animated
// components query it, so provide a static no-preference stub by default.
if (typeof window !== "undefined" && !window.matchMedia) {
	window.matchMedia = (query: string): MediaQueryList => ({
		matches: false,
		media: query,
		onchange: null,
		addListener: () => {},
		removeListener: () => {},
		addEventListener: () => {},
		removeEventListener: () => {},
		dispatchEvent: () => false,
	});
}
