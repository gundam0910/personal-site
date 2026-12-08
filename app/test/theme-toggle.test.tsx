import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { ThemeToggle } from "../components/ThemeToggle";

describe("ThemeToggle", () => {
	beforeEach(() => {
		window.localStorage.clear();
		document.documentElement.removeAttribute("data-theme");
	});

	it("toggles data-theme light→dark→light and persists under site-theme", () => {
		render(<ThemeToggle />);
		const btn = screen.getByRole("button", { name: /toggle light \/ dark theme/i });

		fireEvent.click(btn);
		expect(document.documentElement.getAttribute("data-theme")).toBe("dark");
		expect(window.localStorage.getItem("site-theme")).toBe("dark");
		expect(btn.textContent).toBe("☼");

		fireEvent.click(btn);
		expect(document.documentElement.getAttribute("data-theme")).toBe("light");
		expect(window.localStorage.getItem("site-theme")).toBe("light");
		expect(btn.textContent).toBe("☾");
	});

	it("honors a stored preference on mount", async () => {
		window.localStorage.setItem("site-theme", "dark");
		render(<ThemeToggle />);
		await waitFor(() => {
			expect(document.documentElement.getAttribute("data-theme")).toBe("dark");
		});
		expect(screen.getByRole("button").textContent).toBe("☼");
	});
});
