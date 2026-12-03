import { updatePassword } from "@/features/auth/services/passwordUpdateService";
import { supabase } from "@/services/supabase";
import { AuthError } from "@supabase/supabase-js";
import { userFixture } from "../../../fixtures/authFixtures";

jest.mock("@/services/supabase", () => ({
	supabase: {
		auth: {
			updateUser: jest.fn()
		}
	}
}));

beforeEach(() => {
    jest.clearAllMocks();
});

describe("updatePassword", () => {	

	const mockUser = userFixture();
	const mockData = {
		user: mockUser,
		session: null
	}

	it("deve realizar a atualização da senha com sucesso", async () => {
		jest.mocked(supabase.auth.updateUser).mockResolvedValue({
			data: mockData,
			error: null
		});

		const result = await updatePassword("12345678");
		expect(result).toBeUndefined();
		expect(supabase.auth.updateUser).toHaveBeenCalledWith({
			"password": "12345678"
		});
	});

	it("deve lançar erro quando a atualização da senha falhar", async () => {
		const mockError = new AuthError("Erro ao atualizar a senha do usuário", 400, "updateuser_error");

		jest.mocked(supabase.auth.updateUser).mockResolvedValue({
			data: {
				user: null
			},
			error: mockError
		});

		await expect(
			updatePassword("12345678")
		).rejects.toThrow("Erro ao atualizar a senha do usuário");
	});
});