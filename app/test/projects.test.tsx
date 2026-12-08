import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Projects } from "../components/Projects";
import { projects } from "../data/projects";

describe("Projects", () => {
	it("renders one card per project", () => {
		const { container } = render(<Projects />);
		expect(container.querySelectorAll(".proj")).toHaveLength(projects.length);
		expect(container.querySelector("#projects")).not.toBeNull();
	});

	it("shows names, summaries, and impact lines", () => {
		render(<Projects />);
		expect(screen.getByText("PICK.A.ROO Merchant Portal")).toBeInTheDocument();
		expect(
			screen.getByText(/handover-ready — docs \+ KT for the next team/),
		).toBeInTheDocument();
	});

	it("marks exactly one project as internal access", () => {
		render(<Projects />);
		expect(screen.getAllByText("access :: internal")).toHaveLength(1);
	});

	it("labels generated cover art as a TODO slot", () => {
		const { container } = render(<Projects />);
		expect(container.querySelectorAll(".art-id")).toHaveLength(projects.length);
		expect(container.textContent).toContain("◊");
	});

	it("cycles the six cover art classes", () => {
		const { container } = render(<Projects />);
		for (const c of ["c1", "c2", "c3", "c4", "c5", "c6"]) {
			expect(container.querySelector(`.cover.${c}`)).not.toBeNull();
		}
	});
});
