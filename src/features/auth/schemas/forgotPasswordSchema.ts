import * as z from "zod";

export const forgotPasswordSchema = z
	.object({
		email: z.string().min(1, "É necessário informar o e-mail.").email("Informe um e-mail válido.")
	});

export type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;