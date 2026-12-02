import { forgotPasswordSchema } from "@/features/auth/schemas/forgotPasswordSchema";

describe("forgotPasswordSchema", () => {
	it("deve aceitar dados válidos", () => {
		const validData = {
			email: "emailteste@mail.com"
		}

		const result = forgotPasswordSchema.safeParse(validData);
		expect(result.success).toBe(true);
	});
	
	it("deve rejeitar e-mail inválido", () => {
		const invalidData = {
			email: "emailteste"
		}

		const result = forgotPasswordSchema.safeParse(invalidData);
		expect(result.success).toBe(false);
		if (!result.success) {
			expect(result.error.issues[0].path).toEqual(["email"]);
		}
	});
	
	it("deve rejeitar email vazio", () => {
		const invalidData = {
			email: ""
		}

		const result = forgotPasswordSchema.safeParse(invalidData);
		expect(result.success).toBe(false);
		if (!result.success) {
			expect(result.error.issues[0].path).toEqual(["email"]);
		}
	});
});