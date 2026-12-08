import { z } from "zod";

const testimonialSchema = z.object({
	name: z.string(),
	title: z.string(),
	quote: z.string(),
});

export type Testimonial = z.infer<typeof testimonialSchema>;
export { testimonialSchema };

// Empty today — the testimonials section renders only when this has entries.
export const testimonials: Testimonial[] = [];
