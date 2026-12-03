import { registerSchema } from "@/features/auth/schemas/registerSchema";
import { registerFixture } from "../../../fixtures/authFixtures";

describe("registerSchema", () => {
	
	const mockData = registerFixture();

	it("deve aceitar dados válidos", () => {
		const result = registerSchema.safeParse(mockData);
		expect(result.success).toBe(true);
	});
	
	it("deve aceitar nome com exatamente 3 caracteres", () => {
		const result = registerSchema.safeParse(mockData);
		expect(result.success).toBe(true);
	});
	
	it("deve aceitar senha com exatamente 6 caracteres", () => {
		const result = registerSchema.safeParse(mockData);
		expect(result.success).toBe(true);
	});
	
	it("deve rejeitar nomes com menos de 3 caracteres", () => {
		const invalidData = registerFixture({
			full_name: "No"
		});

		const result = registerSchema.safeParse(invalidData);
		expect(result.success).toBe(false);
		if (!result.success) {
			expect(result.error.issues[0].path).toEqual(["full_name"]);
		}
	});
	
	it("deve rejeitar e-mails inválidos", () => {
		const invalidData = registerFixture({
			email: "emailteste"
		});
		
		const result = registerSchema.safeParse(invalidData);
		expect(result.success).toBe(false);
		if (!result.success) {
			expect(result.error.issues[0].path).toEqual(["email"]);
		}
	});
	
	it("deve rejeitar senha com menos de 6 caracteres", () => {
		const invalidData = registerFixture({
			password: "senha"
		});

		const result = registerSchema.safeParse(invalidData);
		expect(result.success).toBe(false);
		if (!result.success) {
			expect(result.error.issues[0].path).toEqual(["password"]);
		}
	});
	
	it("deve rejeitar quando campos de senhas são diferentes", () => {
		const invalidData = registerFixture({
			confirmPassword: "senhatest1234"
		});

		const result = registerSchema.safeParse(invalidData);
		expect(result.success).toBe(false);
		if (!result.success) {
			expect(result.error.issues[0].path).toEqual(["confirmPassword"]);
		}
	});
	
	it("deve rejeitar nome vazio", () => {
		const invalidData = registerFixture({
			full_name: ""
		});

		const result = registerSchema.safeParse(invalidData);
		expect(result.success).toBe(false);
		if (!result.success) {
			expect(result.error.issues[0].path).toEqual(["full_name"]);
		}
	});

	it("deve rejeitar email vazio", () => {
		const invalidData = registerFixture({
			email: ""
		});

		const result = registerSchema.safeParse(invalidData);
		expect(result.success).toBe(false);
		if (!result.success) {
			expect(result.error.issues[0].path).toEqual(["email"]);
		}
	});

	it("deve rejeitar senha vazia", () => {
		const invalidData = registerFixture({
			password: ""
		});

		const result = registerSchema.safeParse(invalidData);
		expect(result.success).toBe(false);
		if (!result.success) {
			expect(result.error.issues[0].path).toEqual(["password"]);
		}
	});
});