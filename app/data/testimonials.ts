import { z } from "zod";

const testimonialSchema = z.object({
	name: z.string(),
	title: z.string(),
	quote: z.string(),
});

export type Testimonial = z.infer<typeof testimonialSchema>;
export { testimonialSchema };

// Empty today — no section consumes this yet; a future component would
// render these (e.g. a carousel) when entries exist.
export const testimonials: Testimonial[] = [];
