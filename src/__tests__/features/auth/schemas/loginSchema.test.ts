import { loginSchema } from "@/features/auth/schemas/loginSchema";

describe("loginSchema", () => {
	it("deve aceitar dados válidos", () => {
		const validData = {
			email: "emailteste@mail.com",
			password: "senhatest12"
		}

		const result = loginSchema.safeParse(validData);
		expect(result.success).toBe(true);
	});
	
	it("deve rejeitar e-mail inválido", () => {
		const invalidData = {
			email: "emailteste",
			password: "senhatest12"
		}

		const result = loginSchema.safeParse(invalidData);
		expect(result.success).toBe(false);
		if (!result.success) {
			expect(result.error.issues[0].path).toEqual(["email"]);
		}
	});
	
	it("deve rejeitar email vazio", () => {
		const invalidData = {
			email: "",
			password: "senhatest12"
		}

		const result = loginSchema.safeParse(invalidData);
		expect(result.success).toBe(false);
		if (!result.success) {
			expect(result.error.issues[0].path).toEqual(["email"]);
		}
	});

	it("deve rejeitar senha vazia", () => {
		const invalidData = {
			email: "emailteste@mail.com",
			password: "",
		}

		const result = loginSchema.safeParse(invalidData);
		expect(result.success).toBe(false);
		if (!result.success) {
			expect(result.error.issues[0].path).toEqual(["password"]);
		}
	});
});