import * as z from "zod";

export const resetPasswordSchema = z
	.object({
		password: z.string().min(6, "A senha deve ter ao menos 6 caracteres."),
		confirmPassword: z.string()
	})
	.refine(
		(data) => data.password === data.confirmPassword, {
			message: "As senhas precisam ser iguais.",
			path: ["confirmPassword"]
	});

export type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>;