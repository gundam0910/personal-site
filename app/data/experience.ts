import { z } from "zod";

const stackSchema = z.object({
	frontend: z.string().optional(),
	backend: z.string().optional(),
	infra: z.string().optional(),
});

const roleSchema = z.object({
	org: z.string(),
	title: z.string(),
	project: z.string().optional(),
	// Unconfirmed ranges ship as "dates tbd" — a visible TODO, never invented.
	period: z.string(),
	status: z.enum(["online", "shipped", "in-progress"]),
	summary: z.string(),
	stack: stackSchema,
});

export type Role = z.infer<typeof roleSchema>;
export { roleSchema };
export const rolesSchema = z.array(roleSchema);

export const roles: Role[] = rolesSchema.parse([
	{
		org: "98Labs Inc.",
		title: "Software Engineer",
		project: "Regan (risi.biz)",
		period: "Aug 2026 – present",
		status: "in-progress",
		summary: "Platform/product engineering on risi.biz, engaged through 98Labs.",
		stack: { frontend: "Next.js · React · Tailwind", backend: "Supabase" },
	},
	{
		org: "98Labs Inc.",
		title: "Senior Software Engineer",
		project: "PICK.A.ROO Merchant Portal",
		period: "2025 – Jun 2026",
		status: "online",
		summary:
			"Frontend engineering on the merchant portal of a Filipino lifestyle super-app, plus architecture docs and technical handover.",
		stack: { frontend: "React · Next.js", backend: "Node.js" },
	},
	{
		org: "Metrobank",
		title: "Core Banking & Tellering System",
		period: "2021 – 2024",
		status: "online",
		summary:
			"Teller-facing and back-office flows for one of the Philippines' largest banks — transaction-critical, strict accuracy and compliance.",
		stack: { frontend: "React · TypeScript", backend: "Node.js · PostgreSQL" },
	},
	{
		org: "Philippine Government",
		title: "National Health Digitalization",
		period: "dates tbd",
		status: "shipped",
		summary:
			"National-scale program moving health services and records onto modern digital rails, built for reliability at government scale.",
		stack: { frontend: "TypeScript", backend: "PHP (Laravel) · PostgreSQL" },
	},
]);
