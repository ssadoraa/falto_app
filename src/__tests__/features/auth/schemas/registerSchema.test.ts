import { registerSchema } from "@/features/auth/schemas/registerSchema";

describe("registerSchema", () => {
	it("deve aceitar dados válidos", () => {
		const validData = {
			full_name: "Nome de Teste",
			email: "emailteste@mail.com",
			password: "senhatest12",
			confirmPassword: "senhatest12"
		}

		const result = registerSchema.safeParse(validData);
		expect(result.success).toBe(true);
	});
	
	it("deve aceitar nome com exatamente 3 caracteres", () => {
		const validData = {
			full_name: "Nom",
			email: "emailteste@mail.com",
			password: "senhatest12",
			confirmPassword: "senhatest12"
		}

		const result = registerSchema.safeParse(validData);
		expect(result.success).toBe(true);
	});
	
	it("deve aceitar senha com exatamente 6 caracteres", () => {
		const validData = {
			full_name: "Nome de Teste",
			email: "emailteste@mail.com",
			password: "123456",
			confirmPassword: "123456"
		}

		const result = registerSchema.safeParse(validData);
		expect(result.success).toBe(true);
	});
	
	it("deve rejeitar nomes com menos de 3 caracteres", () => {
		const invalidData = {
			full_name: "No",
			email: "emailteste@mail.com",
			password: "senhatest12",
			confirmPassword: "senhatest12"
		}

		const result = registerSchema.safeParse(invalidData);
		expect(result.success).toBe(false);
		if (!result.success) {
			expect(result.error.issues[0].path).toEqual(["full_name"]);
		}
	});
	
	it("deve rejeitar e-mails inválidos", () => {
		const invalidData = {
			full_name: "Nome de Teste",
			email: "emailteste",
			password: "senhatest12",
			confirmPassword: "senhatest12"
		}

		const result = registerSchema.safeParse(invalidData);
		expect(result.success).toBe(false);
		if (!result.success) {
			expect(result.error.issues[0].path).toEqual(["email"]);
		}
	});
	
	it("deve rejeitar senha com menos de 6 caracteres", () => {
		const invalidData = {
			full_name: "Nome de Teste",
			email: "emailteste@mail.com",
			password: "senha",
			confirmPassword: "senha"
		}

		const result = registerSchema.safeParse(invalidData);
		expect(result.success).toBe(false);
		if (!result.success) {
			expect(result.error.issues[0].path).toEqual(["password"]);
		}
	});
	
	it("deve rejeitar quando campos de senhas são diferentes", () => {
		const invalidData = {
			full_name: "Nome de Teste",
			email: "emailteste@mail.com",
			password: "senhatest12",
			confirmPassword: "senhatest1234"
		}

		const result = registerSchema.safeParse(invalidData);
		expect(result.success).toBe(false);
		if (!result.success) {
			expect(result.error.issues[0].path).toEqual(["confirmPassword"]);
		}
	});
	
	it("deve rejeitar nome vazio", () => {
		const invalidData = {
			full_name: "",
			email: "emailteste@mail.com",
			password: "senhatest12",
			confirmPassword: "senhatest12"
		}

		const result = registerSchema.safeParse(invalidData);
		expect(result.success).toBe(false);
		if (!result.success) {
			expect(result.error.issues[0].path).toEqual(["full_name"]);
		}
	});

	it("deve rejeitar email vazio", () => {
		const invalidData = {
			full_name: "Nome de teste",
			email: "",
			password: "senhatest12",
			confirmPassword: "senhatest12"
		}

		const result = registerSchema.safeParse(invalidData);
		expect(result.success).toBe(false);
		if (!result.success) {
			expect(result.error.issues[0].path).toEqual(["email"]);
		}
	});

	it("deve rejeitar senha vazia", () => {
		const invalidData = {
			full_name: "Nome de teste",
			email: "emailteste@mail.com",
			password: "",
			confirmPassword: "senhatest12"
		}

		const result = registerSchema.safeParse(invalidData);
		expect(result.success).toBe(false);
		if (!result.success) {
			expect(result.error.issues[0].path).toEqual(["password"]);
		}
	});
});