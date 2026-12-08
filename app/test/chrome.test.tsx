import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";
import { PageLayout } from "../components/PageLayout";
import { site } from "../data/site";

describe("Header", () => {
	it("renders the wordmark and one anchor link per nav section", () => {
		render(<Header />);
		expect(screen.getByRole("link", { name: "Geoffrey." })).toBeInTheDocument();
		for (const item of site.nav) {
			const link = screen.getByRole("link", { name: item.label });
			expect(link).toHaveAttribute("href", `/#${item.id}`);
		}
	});

	it("offers the theme toggle", () => {
		render(<Header />);
		expect(
			screen.getByRole("button", { name: /toggle light \/ dark theme/i }),
		).toBeInTheDocument();
	});
});

describe("Footer", () => {
	it("signs off with the online marker and the year", () => {
		render(<Footer />);
		const year = new Date().getFullYear();
		expect(screen.getByText(new RegExp(String(year)))).toBeInTheDocument();
		expect(screen.getByText(/all systems online/i)).toBeInTheDocument();
	});
});

describe("PageLayout", () => {
	it("provides a skip link and a main landmark", () => {
		render(
			<PageLayout>
				<p>content</p>
			</PageLayout>,
		);
		const skip = screen.getByRole("link", { name: /skip to content/i });
		expect(skip).toHaveAttribute("href", "#main");
		expect(screen.getByRole("main")).toHaveAttribute("id", "main");
	});
});
