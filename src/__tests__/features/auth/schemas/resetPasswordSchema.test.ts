import { resetPasswordSchema } from "@/features/auth/schemas/resetPasswordSchema";

describe("resetPasswordSchema", () => {
	it("deve aceitar dados válidos", () => {
		const validData = {
			password: "senhatest12",
			confirmPassword: "senhatest12"
		}

		const result = resetPasswordSchema.safeParse(validData);
		expect(result.success).toBe(true);
	});
	
	it("deve aceitar senha com exatamente 6 caracteres", () => {
		const validData = {
			password: "123456",
			confirmPassword: "123456"
		}

		const result = resetPasswordSchema.safeParse(validData);
		expect(result.success).toBe(true);
	});
	
	it("deve rejeitar senha com menos de 6 caracteres", () => {
		const invalidData = {
			password: "senha",
			confirmPassword: "senha"
		}

		const result = resetPasswordSchema.safeParse(invalidData);
		expect(result.success).toBe(false);
		if (!result.success) {
			expect(result.error.issues[0].path).toEqual(["password"]);
		}
	});
	
	it("deve rejeitar quando campos de senhas são diferentes", () => {
		const invalidData = {
			password: "senhatest12",
			confirmPassword: "senhatest1234"
		}

		const result = resetPasswordSchema.safeParse(invalidData);
		expect(result.success).toBe(false);
		if (!result.success) {
			expect(result.error.issues[0].path).toEqual(["confirmPassword"]);
		}
	});

	it("deve rejeitar senha vazia", () => {
		const invalidData = {
			password: "",
			confirmPassword: "senhatest12"
		}

		const result = resetPasswordSchema.safeParse(invalidData);
		expect(result.success).toBe(false);
		if (!result.success) {
			expect(result.error.issues[0].path).toEqual(["password"]);
		}
	});

	it("deve rejeitar confirmação de senha vazia", () => {
		const invalidData = {
			password: "senhatest12",
			confirmPassword: ""
		};

		const result = resetPasswordSchema.safeParse(invalidData);

		expect(result.success).toBe(false);

		if (!result.success) {
			expect(result.error.issues[0].path).toEqual(["confirmPassword"]);
		}
	});

	it("deve rejeitar ambas as senhas vazias", () => {
		const invalidData = {
			password: "",
			confirmPassword: ""
		};

		const result = resetPasswordSchema.safeParse(invalidData);

		expect(result.success).toBe(false);
	});
});