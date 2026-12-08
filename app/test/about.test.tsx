import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { About } from "../components/About";
import { site } from "../data/site";

describe("About", () => {
	it("renders the section with bio copy", () => {
		const { container } = render(<About />);
		expect(container.querySelector("#about")).not.toBeNull();
		expect(screen.getByText(/it mostly works" isn't good enough/)).toBeInTheDocument();
	});

	it("lists quick facts from the profile data", () => {
		render(<About />);
		expect(screen.getByText("Philippines · UTC+8")).toBeInTheDocument();
		expect(screen.getByText("Fintech · Govtech · Product")).toBeInTheDocument();
		expect(screen.getByText("member since 2011")).toBeInTheDocument();
	});

	it("shows exactly the three honest stats", () => {
		render(<About />);
		for (const s of site.stats) {
			expect(screen.getByText(s.value)).toBeInTheDocument();
			expect(screen.getByText(s.label)).toBeInTheDocument();
		}
		expect(screen.getByText("15+")).toBeInTheDocument();
		expect(screen.queryByText(/coffee/i)).not.toBeInTheDocument();
	});
});
