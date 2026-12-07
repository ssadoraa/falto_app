import * as z from "zod";

export const spaceSchema = z
	.object({
		name: z.string().min(3, "O nome deve ter ao menos 3 caracteres."),
	})

export type SpaceFormData = z.infer<typeof spaceSchema>;