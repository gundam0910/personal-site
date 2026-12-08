import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Contact } from "../components/Contact";
import { profile } from "../data/profile";

function fillValidForm() {
	fireEvent.change(screen.getByLabelText("Name"), { target: { value: "Ana Reyes" } });
	fireEvent.change(screen.getByLabelText("Email"), {
		target: { value: "ana@example.com" },
	});
	fireEvent.change(screen.getByLabelText("Message"), {
		target: { value: "We're building a payments platform and could use your help." },
	});
}

afterEach(() => {
	vi.unstubAllGlobals();
});

describe("Contact", () => {
	it("shows an honest not-connected state while formspreeId is null", () => {
		render(<Contact formspreeIdOverride={null} />);
		expect(screen.getByText(/not yet connected/i)).toBeInTheDocument();
		expect(screen.getByLabelText("Name")).toBeDisabled();
		expect(screen.getByRole("button", { name: /send message/i })).toBeDisabled();
		expect(screen.queryByText(/message sent/i)).not.toBeInTheDocument();
	});

	it("validates client-side before any request is made", async () => {
		const fetchMock = vi.fn();
		vi.stubGlobal("fetch", fetchMock);
		render(<Contact formspreeIdOverride="testid" />);
		fireEvent.click(screen.getByRole("button", { name: /send message/i }));
		expect(await screen.findByText("Name is too short")).toBeInTheDocument();
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it("posts validated submissions to the Formspree endpoint and confirms", async () => {
		const fetchMock = vi.fn().mockResolvedValue({ ok: true });
		vi.stubGlobal("fetch", fetchMock);
		render(<Contact formspreeIdOverride="testid" />);
		fillValidForm();
		fireEvent.click(screen.getByRole("button", { name: /send message/i }));
		expect(await screen.findByText(/message sent/i)).toBeInTheDocument();
		expect(fetchMock).toHaveBeenCalledTimes(1);
		const [url, init] = fetchMock.mock.calls[0];
		expect(url).toBe("https://formspree.io/f/testid");
		expect(init.method).toBe("POST");
		// Formspree rejects JSON bodies sent with a browser Origin header;
		// urlencoded (their documented Ajax shape) is the reliable path.
		const body = new URLSearchParams(init.body as string);
		expect(body.get("name")).toBe("Ana Reyes");
		expect(body.get("email")).toBe("ana@example.com");
		expect(body.get("message")).toBe(
			"We're building a payments platform and could use your help.",
		);
	});

	it("never fakes success: a failed POST points to direct email", async () => {
		const fetchMock = vi.fn().mockResolvedValue({ ok: false });
		vi.stubGlobal("fetch", fetchMock);
		render(<Contact formspreeIdOverride="testid" />);
		fillValidForm();
		fireEvent.click(screen.getByRole("button", { name: /send message/i }));
		expect(await screen.findByText(new RegExp(profile.email))).toBeInTheDocument();
		expect(screen.queryByText(/message sent/i)).not.toBeInTheDocument();
	});

	it("links the real channels", () => {
		render(<Contact />);
		expect(screen.getByRole("link", { name: /github/i })).toHaveAttribute("href", profile.github);
		expect(screen.getByRole("link", { name: /linkedin/i })).toHaveAttribute(
			"href",
			profile.linkedin,
		);
		expect(screen.getByRole("link", { name: profile.email })).toHaveAttribute(
			"href",
			`mailto:${profile.email}`,
		);
	});
});
