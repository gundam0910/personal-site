import { z } from "zod";

const profileSchema = z.object({
	name: z.string(),
	role: z.string(),
	tagline: z.string(),
	positioning: z.string(),
	summary: z.string(),
	email: z.email(),
	github: z.url(),
	linkedin: z.url(),
	location: z.string(),
	focus: z.string(),
	availability: z.string(),
	coreStack: z.string(),
	githubSince: z.string(),
	photo: z.string(),
	resumeReady: z.boolean(),
});

export type Profile = z.infer<typeof profileSchema>;
export { profileSchema };

export const profile: Profile = profileSchema.parse({
	name: "Geoffrey Ayap",
	role: "Senior Software Engineer",
	tagline: "15+ years shipping systems that can't afford downtime.",
	positioning:
		"15+ years shipping systems that can't afford downtime — banking, government, and super-app work where correctness isn't negotiable.",
	summary:
		"Full-stack engineer specializing in JavaScript/TypeScript (React, Next.js, Angular, Node.js) and PHP (Laravel, Lumen). Background spans core banking, government digitalization, and consumer super-apps — systems where correctness and uptime aren't negotiable.",
	email: "geoffrey.ayap@gmail.com",
	github: "https://github.com/gundam0910",
	linkedin: "https://www.linkedin.com/in/geoff101/",
	location: "Philippines · UTC+8",
	focus: "Fintech · Govtech · Product",
	availability: "Open — remote / freelance",
	coreStack: "TS · React · Node · Laravel",
	githubSince: "2011",
	photo: "/img/geoffrey-portrait.webp",
	resumeReady: true,
});
