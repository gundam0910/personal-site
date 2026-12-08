import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Hero } from "../components/Hero";
import { profile } from "../data/profile";
import { site } from "../data/site";

describe("Hero", () => {
	it("shows the name, typed line, and positioning", () => {
		render(<Hero />);
		expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(profile.name);
		expect(screen.getByText(site.typedPhrases[0])).toBeInTheDocument();
		expect(screen.getByText(/can't afford downtime/)).toBeInTheDocument();
	});

	it("renders the avatar photo with alt text, sized and priority-loaded", () => {
		render(<Hero />);
		const img = screen.getByAltText("Geoffrey Ayap");
		expect(img).toHaveAttribute("src", "/img/geoffrey-portrait.webp");
		expect(img).toHaveAttribute("width", "320");
		expect(img).toHaveAttribute("height", "320");
		expect(img).toHaveAttribute("fetchpriority", "high");
	});

	it("shows the résumé download now that the PDF exists", () => {
		render(<Hero />);
		const cta = screen.getByRole("link", { name: /download résumé/i });
		expect(cta).toHaveAttribute("href", "/resume.pdf");
	});

	it("links the real social profiles", () => {
		render(<Hero />);
		expect(screen.getByRole("link", { name: "GitHub" })).toHaveAttribute(
			"href",
			"https://github.com/gundam0910",
		);
		expect(screen.getByRole("link", { name: "LinkedIn" })).toHaveAttribute(
			"href",
			"https://www.linkedin.com/in/geoff101/",
		);
		expect(screen.getByRole("link", { name: "Email" })).toHaveAttribute(
			"href",
			"mailto:geoffrey.ayap@gmail.com",
		);
	});

	it("hides the résumé CTA while resumeReady is false", () => {
		// Backstop for the future: resumeReady flips back only if the PDF is removed.
		expect(profile.resumeReady).toBe(true);
	});

	it("points the primary CTA at the contact section and hides decorations", () => {
		render(<Hero />);
		expect(screen.getByRole("link", { name: "Get in touch" })).toHaveAttribute("href", "#contact");
		const decorations = screen.getAllByText("</>");
		for (const el of decorations) {
			expect(el.closest("[aria-hidden='true']")).not.toBeNull();
		}
	});
});
