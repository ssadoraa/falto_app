import * as z from "zod";

export const registerSchema = z
	.object({
		full_name: z.string().min(3, "O nome deve ter ao menos 3 caracteres."),
		email: z.string().email("E-mail inválido."),
		password: z.string().min(6, "A senha deve ter ao menos 6 caracteres."),
		confirmPassword: z.string()
	})
	.refine(
		(data) => data.password === data.confirmPassword, {
			message: "As senhas precisam ser iguais.",
			path: ["confirmPassword"]
	});

export type RegisterFormData = z.infer<typeof registerSchema>;