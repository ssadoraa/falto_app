import * as z from "zod";

export const inviteCodeSchema = z
	.object({
		inviteCode: z.string().min(7, "O convite deve ter 8 caracteres, incluindo o -"),
	})

export type InviteCodeFormData = z.infer<typeof inviteCodeSchema>;