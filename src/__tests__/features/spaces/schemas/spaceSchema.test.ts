import { spaceFixture } from "@/__tests__/fixtures/spacesFixture";
import { spaceSchema } from "@/features/spaces/schemas/spaceSchema";

describe("spaceSchema", () => {
	
	const mockData = spaceFixture();

	it("deve aceitar dados válidos", () => {
		const result = spaceSchema.safeParse(mockData);
		expect(result.success).toBe(true);
	});
	
	it("deve aceitar nome com exatamente 3 caracteres", () => {
		const result = spaceSchema.safeParse(mockData);
		expect(result.success).toBe(true);
	});
	
	it("deve rejeitar nomes com menos de 3 caracteres", () => {
		const invalidData = spaceFixture({
			name: "No"
		});

		const result = spaceSchema.safeParse(invalidData);
		expect(result.success).toBe(false);
		if (!result.success) {
			expect(result.error.issues[0].path).toEqual(["name"]);
		}
	});
	
	it("deve rejeitar nome vazio", () => {
		const invalidData = spaceFixture({
			name: ""
		});

		const result = spaceSchema.safeParse(invalidData);
		expect(result.success).toBe(false);
		if (!result.success) {
			expect(result.error.issues[0].path).toEqual(["name"]);
		}
	});
});