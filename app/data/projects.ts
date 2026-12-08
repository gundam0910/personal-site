import { z } from "zod";

const projectSchema = z.object({
	slug: z.string(),
	name: z.string(),
	summary: z.string(),
	impact: z.string(),
	tags: z.array(z.string()),
	// NDA / internal-only work gets the "access :: internal" chip.
	internal: z.boolean().optional(),
	// TODO(Geoffrey): add live/repo links where they exist.
	links: z.array(z.object({ label: z.string(), url: z.url() })).optional(),
});

export type Project = z.infer<typeof projectSchema>;
export { projectSchema };
export const projectsSchema = z.array(projectSchema);

export const projects: Project[] = projectsSchema.parse([
	{
		slug: "pickaroo-merchant-portal",
		name: "PICK.A.ROO Merchant Portal",
		summary: "Merchant portal for a Filipino lifestyle super-app.",
		impact: "handover-ready — docs + KT for the next team",
		tags: ["React", "Next.js"],
	},
	{
		slug: "timekeepers-payroll",
		name: "Timekeepers Payroll",
		summary: "Full-stack payroll platform POC built on Remix.",
		impact: "end-to-end — frontend, API, production",
		tags: ["Remix", "Supabase", "Fintech"],
	},
	{
		slug: "core-banking-tellering",
		name: "Core Banking & Tellering",
		summary: "Teller & back-office tooling for enterprise banking.",
		impact: "accuracy · auditability · uptime",
		tags: ["React", "PostgreSQL"],
		internal: true,
	},
	{
		slug: "pasig-hudson-gtm",
		name: "Pasig & Hudson GTM",
		summary: "Go-to-market platform, full-stack, Docker on AWS.",
		impact: "owned across every layer",
		tags: ["React", "Laravel", "AWS"],
	},
	{
		slug: "quadx-kaberx",
		name: "Quad X — KaberX",
		summary: "Cross-platform consumer app for a lifestyle platform.",
		impact: "3-week mvp → iterated release",
		tags: ["Angular", "Ionic", "Redis"],
	},
	{
		slug: "quadx-checkmeout",
		name: "Quad X — CheckMeOut",
		summary: "Retail platform — REST API + React/Redux frontend.",
		impact: "four-year engagement, direct client coordination",
		tags: ["React", "Redux", "Laravel"],
	},
]);
