import { loginSchema } from "@/features/auth/schemas/loginSchema";
import { loginFixture } from "../../../fixtures/authFixtures";

describe("loginSchema", () => {

	const mockData = loginFixture();

	it("deve aceitar dados válidos", () => {
		const result = loginSchema.safeParse(mockData);
		expect(result.success).toBe(true);
	});
	
	it("deve rejeitar e-mail inválido", () => {
		const invalidData = loginFixture({
			email: "emailteste"
		});

		const result = loginSchema.safeParse(invalidData);
		expect(result.success).toBe(false);
		if (!result.success) {
			expect(result.error.issues[0].path).toEqual(["email"]);
		}
	});
	
	it("deve rejeitar email vazio", () => {
		const invalidData = loginFixture({
			email: ""
		});

		const result = loginSchema.safeParse(invalidData);
		expect(result.success).toBe(false);
		if (!result.success) {
			expect(result.error.issues[0].path).toEqual(["email"]);
		}
	});

	it("deve rejeitar senha vazia", () => {
		const invalidData = loginFixture({
			password: ""
		});

		const result = loginSchema.safeParse(invalidData);
		expect(result.success).toBe(false);
		if (!result.success) {
			expect(result.error.issues[0].path).toEqual(["password"]);
		}
	});
});