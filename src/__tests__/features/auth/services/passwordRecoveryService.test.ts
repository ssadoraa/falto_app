import { sendPasswordRecoveryEmail } from "@/features/auth/services/passwordRecoveryService";
import { supabase } from "@/services/supabase";
import { AuthError } from "@supabase/supabase-js";
import { Platform } from "react-native";

jest.mock("@/services/supabase", () => ({
	supabase: {
		auth: {
			resetPasswordForEmail: jest.fn()
		}
	}
}));

jest.mock("react-native", () => ({
	Platform: {
		OS: "web"
	}
}));

beforeEach(() => {
    jest.clearAllMocks();

    Object.defineProperty(Platform, "OS", {
        configurable: true,
        value: "web"
    });
});

describe("resetPasswordForEmail", () => {	
	it("deve realizar o envio do email com sucesso URL web", async () => {
		jest.mocked(supabase.auth.resetPasswordForEmail).mockResolvedValue({
			data: {},
			error: null
		});

		const result = await sendPasswordRecoveryEmail("emailteste@mail.com");
		expect(result).toBeUndefined();
		expect(supabase.auth.resetPasswordForEmail).toHaveBeenCalledWith(
			"emailteste@mail.com",
			{
				redirectTo: "http://localhost:8081/reset-password"
			}
		);
	});
	
	it("deve realizar o envio do email com sucesso URL mobile", async () => {
		Object.defineProperty(Platform, "OS", {
			configurable: true,
			value: "android"
		});

		jest.mocked(supabase.auth.resetPasswordForEmail).mockResolvedValue({
			data: {},
			error: null
		});

		const result = await sendPasswordRecoveryEmail("emailteste@mail.com");
		expect(result).toBeUndefined();
		expect(supabase.auth.resetPasswordForEmail).toHaveBeenCalledWith(
			"emailteste@mail.com",
			{
				redirectTo: "falto://reset-password"
			}
		);
	});

	it("deve lançar erro quando o envio do email falhar", async () => {
		const mockError = new AuthError("Erro ao enviar email de recuperação de senha ao usuário", 400, "resetpasswordforemail_error");

		jest.mocked(supabase.auth.resetPasswordForEmail).mockResolvedValue({
			data: null,
			error: mockError
		});

		await expect(
			sendPasswordRecoveryEmail("emailteste@mail.com")
		).rejects.toThrow("Erro ao enviar email de recuperação de senha ao usuário");
	});
});