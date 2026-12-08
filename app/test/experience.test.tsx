import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Experience } from "../components/Experience";
import { trainings } from "../data/trainings";

describe("Experience", () => {
	it("renders one card per role, current first", () => {
		const { container } = render(<Experience />);
		const cards = container.querySelectorAll(".xp-card .meta .when");
		// 4 role cards + 3 training cards
		expect(container.querySelectorAll(".xp-card")).toHaveLength(7);
		expect(container.querySelector("#experience")).not.toBeNull();
		expect(cards.length).toBeGreaterThan(0);
	});

	it("leads with the Regan engagement and closes PICK.A.ROO in June", () => {
		const { container } = render(<Experience />);
		const whens = [...container.querySelectorAll(".xp-card .meta .when")].map(
			(el) => el.textContent,
		);
		expect(whens[0]).toBe("Aug 2026 – present");
		expect(whens[1]).toBe("2025 – Jun 2026");
		expect(screen.getByText("Regan (risi.biz)")).toBeInTheDocument();
	});

	it("maps status to card accents and chip labels", () => {
		const { container } = render(<Experience />);
		expect(container.querySelector(".xp-card.c-prog")).not.toBeNull();
		expect(container.querySelector(".xp-card.c-on")).not.toBeNull();
		expect(container.querySelector(".xp-card.c-ship")).not.toBeNull();
		expect(screen.getByText("in progress")).toBeInTheDocument();
		expect(screen.getAllByText("online")).toHaveLength(2);
	});

	it("shows unconfirmed dates as a visible TODO, never invented", () => {
		render(<Experience />);
		expect(screen.getByText("dates tbd")).toBeInTheDocument();
	});

	it("renders stack lines only where layers are known", () => {
		const { container } = render(<Experience />);
		expect(screen.getByText(/React · Next\.js/)).toBeInTheDocument();
		expect(screen.getByText(/Node\.js · PostgreSQL/)).toBeInTheDocument();
		// The Regan stack comes from the risi-biz-web monorepo.
		const reganCard = [...container.querySelectorAll(".xp-card")].find((c) =>
			c.textContent?.includes("Regan"),
		);
		expect(reganCard?.querySelector(".stackline")?.textContent).toContain("Next.js");
	});

	it("lists the trainings with the award", () => {
		render(<Experience />);
		for (const t of trainings) {
			expect(screen.getByText(t.name)).toBeInTheDocument();
		}
		expect(screen.getByText(/1st runner-up/i)).toBeInTheDocument();
	});
});
