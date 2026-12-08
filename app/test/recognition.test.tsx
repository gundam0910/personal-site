import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Recognition } from "../components/Recognition";
import { trainings } from "../data/trainings";

describe("Recognition", () => {
	it("renders one card per conference/award", () => {
		const { container } = render(<Recognition />);
		expect(container.querySelectorAll(".recog")).toHaveLength(trainings.length);
		expect(container.querySelector("#recognition")).not.toBeNull();
	});

	it("shows the award pill exactly once", () => {
		render(<Recognition />);
		expect(screen.getAllByText(/1st runner-up/i)).toHaveLength(1);
		expect(screen.getByText("NgMy — Angular Malaysia")).toBeInTheDocument();
		expect(screen.getByText("JSConf & CSSConf")).toBeInTheDocument();
	});
});
