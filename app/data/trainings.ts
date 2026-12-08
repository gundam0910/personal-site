import { z } from "zod";

const trainingSchema = z.object({
	name: z.string(),
	year: z.number(),
	location: z.string(),
	achievement: z.string().optional(),
});

export type Training = z.infer<typeof trainingSchema>;
export { trainingSchema };
export const trainingsSchema = z.array(trainingSchema);

export const trainings: Training[] = trainingsSchema.parse([
	{ name: "NgMy — Angular Malaysia", year: 2019, location: "Malaysia" },
	{ name: "JSConf & CSSConf", year: 2015, location: "Singapore" },
	{
		name: "TADHack Philippines",
		year: 2014,
		location: "Philippines",
		achievement: "1st Runner-up",
	},
]);
