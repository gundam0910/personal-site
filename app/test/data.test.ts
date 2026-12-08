import { describe, expect, it } from "vitest";
import { profile, profileSchema } from "../data/profile";
import { site, siteSchema } from "../data/site";
import { roles, rolesSchema } from "../data/experience";
import { trainings } from "../data/trainings";
import { projects, projectsSchema } from "../data/projects";
import { testimonials } from "../data/testimonials";

describe("profile data", () => {
	it("carries the real contact identity", () => {
		expect(profile.name).toBe("Geoffrey Ayap");
		expect(profile.github).toBe("https://github.com/gundam0910");
		expect(profile.linkedin).toBe("https://www.linkedin.com/in/geoff101/");
		expect(profile.email).toBe("geoffrey.ayap@gmail.com");
	});

	it("serves the real portrait and résumé now that both exist", () => {
		expect(profile.photo).toBe("/img/geoffrey-portrait.webp");
		expect(profile.resumeReady).toBe(true);
	});

	it("rejects malformed profiles", () => {
		const bad = { ...profile, resumeReady: "yes" };
		expect(profileSchema.safeParse(bad).success).toBe(false);
	});
});

describe("site data", () => {
	it("is wired to the live Formspree endpoint", () => {
		expect(site.formspreeId).toBe("mzegzyyn");
	});

	it("exposes the five single-page nav anchors in order", () => {
		expect(site.nav.map((n) => n.id)).toEqual([
			"about",
			"experience",
			"projects",
			"recognition",
			"contact",
		]);
	});

	it("keeps exactly the three honest stats", () => {
		expect(site.stats.map((s) => s.value)).toEqual(["15+", "10+", "3"]);
	});

	it("provides typed role phrases", () => {
		expect(site.typedPhrases.length).toBeGreaterThanOrEqual(3);
		expect(site.typedPhrases[0]).toBe("I build core banking systems");
	});

	it("rejects a non-null junk form id shape", () => {
		const bad = { ...site, formspreeId: 42 };
		expect(siteSchema.safeParse(bad).success).toBe(false);
	});
});

describe("experience data", () => {
	it("orders roles current-first with the right statuses", () => {
		expect(roles.map((r) => r.status)).toEqual(["in-progress", "online", "online", "shipped"]);
		expect(roles[0].org).toBe("98Labs Inc.");
	});

	it("leads with the Regan engagement (via 98Labs, started Aug 2026)", () => {
		expect(roles[0].project).toBe("Regan (risi.biz)");
		expect(roles[0].title).toBe("Software Engineer");
		expect(roles[0].period).toBe("Aug 2026 – present");
		expect(roles[0].summary).toContain("risi.biz");
	});

	it("closes PICK.A.ROO in June 2026 but keeps the system online", () => {
		expect(roles[1].project).toBe("PICK.A.ROO Merchant Portal");
		expect(roles[1].period).toBe("2025 – Jun 2026");
		expect(roles[1].status).toBe("online");
	});

	it("marks the gov-health dates as unconfirmed", () => {
		expect(roles[3].period).toBe("dates tbd");
	});

	it("maps stacks by layer", () => {
		expect(roles[2].stack.frontend).toBe("React · TypeScript");
		expect(roles[2].stack.backend).toBe("Node.js · PostgreSQL");
	});

	it("omits the stack line where no layers are known", () => {
		expect(roles[0].stack.frontend).toBe("Next.js · React · Tailwind");
		expect(roles[0].stack.backend).toBe("Supabase");
	});

	it("rejects an unknown status", () => {
		const bad = { ...roles[0], status: "DEPRECATED" };
		expect(rolesSchema.safeParse([bad]).success).toBe(false);
	});
});

describe("trainings data", () => {
	it("lists the three real engagements, newest first", () => {
		expect(trainings.map((t) => t.year)).toEqual([2019, 2015, 2014]);
	});

	it("records the TADHack achievement", () => {
		expect(trainings[2].achievement).toBe("1st Runner-up");
	});
});

describe("projects data", () => {
	it("shows the six public projects without the gov duplicate", () => {
		expect(projects).toHaveLength(6);
		expect(projects.some((p) => p.slug.includes("gov"))).toBe(false);
	});

	it("marks only internal/NDA work", () => {
		const internal = projects.filter((p) => p.internal);
		expect(internal).toHaveLength(1);
		expect(internal[0].slug).toBe("core-banking-tellering");
	});

	it("carries an impact line for every project", () => {
		for (const p of projects) expect(p.impact.length).toBeGreaterThan(5);
	});

	it("rejects an unknown-shaped link entry", () => {
		const bad = { ...projects[0], links: [{ label: "repo" }] };
		expect(projectsSchema.safeParse([bad]).success).toBe(false);
	});
});

describe("testimonials data", () => {
	it("is empty today; the section stays hidden", () => {
		expect(testimonials).toEqual([]);
	});
});
