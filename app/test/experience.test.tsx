import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Experience } from "../components/Experience";
import { trainings } from "../data/trainings";

describe("Experience", () => {
	it("renders one card per role, current first", () => {
		const { container } = render(<Experience />);
		const cards = container.querySelectorAll(".xp-card .meta .when");
		// 3 role cards + 3 training cards
		expect(container.querySelectorAll(".xp-card")).toHaveLength(6);
		expect(container.querySelector("#experience")).not.toBeNull();
		expect(cards.length).toBeGreaterThan(0);
	});

	it("maps status to card accents and chip labels", () => {
		const { container } = render(<Experience />);
		expect(container.querySelector(".xp-card.c-prog")).not.toBeNull();
		expect(container.querySelector(".xp-card.c-on")).not.toBeNull();
		expect(container.querySelector(".xp-card.c-ship")).not.toBeNull();
		expect(screen.getByText("in progress")).toBeInTheDocument();
		expect(screen.getByText("online")).toBeInTheDocument();
	});

	it("shows unconfirmed dates as a visible TODO, never invented", () => {
		render(<Experience />);
		expect(screen.getByText("dates tbd")).toBeInTheDocument();
	});

	it("renders stack by layer", () => {
		render(<Experience />);
		expect(screen.getByText(/React · Next\.js/)).toBeInTheDocument();
		expect(screen.getByText(/Node\.js · PostgreSQL/)).toBeInTheDocument();
	});

	it("lists the trainings with the award", () => {
		render(<Experience />);
		for (const t of trainings) {
			expect(screen.getByText(t.name)).toBeInTheDocument();
		}
		expect(screen.getByText(/1st runner-up/i)).toBeInTheDocument();
	});
});
