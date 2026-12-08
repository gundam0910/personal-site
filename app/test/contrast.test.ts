/// <reference types="node" />
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const css = readFileSync(resolve(process.cwd(), "app/app.css"), "utf8");

function tokensFor(theme: "light" | "dark"): Record<string, string> {
	const marker = theme === "light" ? '[data-theme="light"]' : '[data-theme="dark"]';
	const start = css.indexOf(marker);
	const end = css.indexOf("}", start);
	const block = css.slice(start, end);
	const tokens: Record<string, string> = {};
	for (const [, name, value] of block.matchAll(/--([a-z-]+):\s*(#[0-9a-f]{6})/gi)) {
		tokens[`--${name}`] = value;
	}
	return tokens;
}

function luminance(hex: string): number {
	const n = parseInt(hex.slice(1), 16);
	const channel = (v: number): number => {
		const c = v / 255;
		return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
	};
	const r = channel((n >> 16) & 0xff);
	const g = channel((n >> 8) & 0xff);
	const b = channel(n & 0xff);
	return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** WCAG 2.x contrast ratio between two hex colors. */
function contrast(a: string, b: string): number {
	const la = luminance(a);
	const lb = luminance(b);
	const [hi, lo] = la >= lb ? [la, lb] : [lb, la];
	return (hi + 0.05) / (lo + 0.05);
}

describe.each([
	["light", tokensFor("light")],
	["dark", tokensFor("dark")],
])("%s theme WCAG AA", (_theme, t) => {
	// The backgrounds the tokens are actually rendered against.
	const surfaces: Array<[string, string]> = [
		["--card", t["--card"]],
		["--bg", t["--bg"]],
		["--bg-soft", t["--bg-soft"]],
	];

	it("keeps content-bearing text tokens at AA (4.5:1) on every surface they appear on", () => {
		for (const token of ["--dim", "--faint"]) {
			for (const [surfaceName, surface] of surfaces) {
				expect(contrast(t[token], surface), `${token} on ${surfaceName}`).toBeGreaterThanOrEqual(
					4.5,
				);
			}
		}
	});

	it("keeps the -text accent variants at AA on the chip/card surfaces", () => {
		for (const token of ["--amber-text", "--teal-text", "--blue-text", "--err-text"]) {
			expect(t[token], `${token} must exist in ${_theme}`).toBeDefined();
			for (const surface of [t["--card"], t["--bg-soft"]]) {
				expect(contrast(t[token], surface), `${token}`).toBeGreaterThanOrEqual(4.5);
			}
		}
	});
});
