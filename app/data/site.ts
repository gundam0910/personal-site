import { z } from "zod";

const siteSchema = z.object({
	typedPhrases: z.array(z.string()).min(1),
	nav: z.array(z.object({ id: z.string(), label: z.string() })),
	stats: z.array(z.object({ label: z.string(), value: z.string() })),
	formspreeId: z.string().nullable(),
});

export type Site = z.infer<typeof siteSchema>;
export { siteSchema };

export const site: Site = siteSchema.parse({
	typedPhrases: [
		"I build core banking systems",
		"I build government platforms",
		"I build super-app portals",
		"I ship systems that stay up",
	],
	nav: [
		{ id: "about", label: "About" },
		{ id: "experience", label: "Experience" },
		{ id: "projects", label: "Projects" },
		{ id: "recognition", label: "Recognition" },
		{ id: "contact", label: "Contact" },
	],
	stats: [
		{ label: "Years in production", value: "15+" },
		{ label: "Systems shipped & kept running", value: "10+" },
		{ label: "Domains — banking · gov · retail", value: "3" },
	],
	// TODO(Geoffrey): create the form at formspree.io and paste the endpoint id
	// (e.g. "abcdwxyz") — until then the contact form renders "not yet connected".
	formspreeId: "mzegzyyn",
});
