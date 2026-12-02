import { useForgotPassword } from '@/features/auth/hooks/useForgotPassword';
import { sendPasswordRecoveryEmail } from '@/features/auth/services/passwordRecoveryService';
import { act, renderHook } from '@testing-library/react-native';

jest.mock('@/features/auth/services/passwordRecoveryService', () => ({
	sendPasswordRecoveryEmail: jest.fn(),
}));

beforeEach(() => {
	jest.clearAllMocks();
});

describe("useForgotPassword", () => {

	const mockData = "emailteste@mail.com";

	it("deve inicializar com sucesso", async () => {
		const { result } = await renderHook(() => useForgotPassword());

		expect(result.current.isLoading).toEqual(false);
		expect(result.current.error).toBeNull();
		expect(typeof result.current.forgotPassword).toBe("function");
	});
	
	it("deve realizar o forgotPassword com sucesso", async () => {
		(sendPasswordRecoveryEmail as jest.Mock).mockResolvedValue(undefined);
		
		let success: boolean;
		const { result } = await renderHook(() => useForgotPassword());

		await act(async () => {
			success = await result.current.forgotPassword(mockData)	
		})

		expect(success!).toBe(true);
		expect(result.current.error).toBeNull();
		expect(result.current.isLoading).toBe(false);
		expect(sendPasswordRecoveryEmail).toHaveBeenCalledTimes(1);
		expect(sendPasswordRecoveryEmail).toHaveBeenCalledWith("emailteste@mail.com");
	});
	
	it("deve retornar a mensagem genérica quando o forgotPassword falhar", async () => {
		(sendPasswordRecoveryEmail as jest.Mock).mockRejectedValue(undefined);
		
		let success: boolean;
		const { result } = await renderHook(() => useForgotPassword());

		await act(async () => {
			success = await result.current.forgotPassword(mockData)	
		})

		expect(success!).toBe(false);
		expect(result.current.error).toEqual("Não foi possível realizar o envio de e-mail para reset de senha.");
		expect(result.current.isLoading).toBe(false);
		expect(sendPasswordRecoveryEmail).toHaveBeenCalledTimes(1);
		expect(sendPasswordRecoveryEmail).toHaveBeenCalledWith("emailteste@mail.com");
	});
	
	it("deve retornar a mensagem do erro quando o forgotPassword falhar", async () => {
		(sendPasswordRecoveryEmail as jest.Mock).mockRejectedValue(
			new Error("Não foi possível enviar o e-mail de recuperação.")
		);
		
		let success: boolean;
		const { result } = await renderHook(() => useForgotPassword());

		await act(async () => {
			success = await result.current.forgotPassword(mockData)	
		})

		expect(success!).toBe(false);
		expect(result.current.error).toBe("Não foi possível enviar o e-mail de recuperação.");
		expect(result.current.isLoading).toBe(false);
		expect(sendPasswordRecoveryEmail).toHaveBeenCalledTimes(1);
		expect(sendPasswordRecoveryEmail).toHaveBeenCalledWith("emailteste@mail.com");
	});
	
	it("deve manter isLoading ativo enquanto o forgotPassword está em andamento", async () => {
		let resolveSendPasswordRecoveryEmail!: () => void;

		(sendPasswordRecoveryEmail as jest.Mock).mockImplementation(
			() => new Promise<void>((resolve) => {
				resolveSendPasswordRecoveryEmail = resolve;
			})
		);
		
		const { result } = await renderHook(() => useForgotPassword());
		let forgotPasswordPromise!: Promise<boolean>;

		await act(async () => {
			forgotPasswordPromise = result.current.forgotPassword(mockData);
			await Promise.resolve();
		});
		expect(result.current.isLoading).toBe(true);

		await act(async () => {
			resolveSendPasswordRecoveryEmail();
			await forgotPasswordPromise;
		});

		expect(result.current.isLoading).toBe(false);
		expect(result.current.error).toBeNull();
	});
});