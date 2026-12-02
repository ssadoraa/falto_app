import { useResetPassword } from '@/features/auth/hooks/useResetPassword';
import { updatePassword } from '@/features/auth/services/passwordUpdateService';
import { act, renderHook } from '@testing-library/react-native';

jest.mock('@/features/auth/services/passwordUpdateService', () => ({
	updatePassword: jest.fn(),
}));

beforeEach(() => {
	jest.clearAllMocks();
});

describe("useResetPassword", () => {

	const mockData = "12345678";

	it("deve inicializar com sucesso", async () => {
		const { result } = await renderHook(() => useResetPassword());

		expect(result.current.isLoading).toEqual(false);
		expect(result.current.error).toBeNull();
		expect(typeof result.current.resetPassword).toBe("function");
	});
	
	it("deve realizar o resetPassword com sucesso", async () => {
		(updatePassword as jest.Mock).mockResolvedValue(undefined);
		
		let success: boolean;
		const { result } = await renderHook(() => useResetPassword());

		await act(async () => {
			success = await result.current.resetPassword(mockData)	
		})

		expect(success!).toBe(true);
		expect(result.current.error).toBeNull();
		expect(result.current.isLoading).toBe(false);
		expect(updatePassword).toHaveBeenCalledTimes(1);
		expect(updatePassword).toHaveBeenCalledWith("12345678");
	});
	
	it("deve retornar a mensagem genérica quando o resetPassword falhar", async () => {
		(updatePassword as jest.Mock).mockRejectedValue(undefined);
		
		let success: boolean;
		const { result } = await renderHook(() => useResetPassword());

		await act(async () => {
			success = await result.current.resetPassword(mockData)	
		})

		expect(success!).toBe(false);
		expect(result.current.error).toEqual("Não foi possível realizar a redefinição de senha.");
		expect(result.current.isLoading).toBe(false);
		expect(updatePassword).toHaveBeenCalledTimes(1);
		expect(updatePassword).toHaveBeenCalledWith("12345678");
	});
	
	it("deve retornar a mensagem do erro quando o resetPassword falhar", async () => {
		(updatePassword as jest.Mock).mockRejectedValue(
			new Error("Não foi possível atualizar a senha.")
		);
		
		let success: boolean;
		const { result } = await renderHook(() => useResetPassword());

		await act(async () => {
			success = await result.current.resetPassword(mockData)	
		})

		expect(success!).toBe(false);
		expect(result.current.error).toBe("Não foi possível atualizar a senha.");
		expect(result.current.isLoading).toBe(false);
		expect(updatePassword).toHaveBeenCalledTimes(1);
		expect(updatePassword).toHaveBeenCalledWith("12345678");
	});
	
	it("deve manter isLoading ativo enquanto o resetPassword está em andamento", async () => {
		let resolveUpdatePassword!: () => void;

		(updatePassword as jest.Mock).mockImplementation(
			() => new Promise<void>((resolve) => {
				resolveUpdatePassword = resolve;
			})
		);
		
		const { result } = await renderHook(() => useResetPassword());
		let resetPasswordPromise!: Promise<boolean>;

		await act(async () => {
			resetPasswordPromise = result.current.resetPassword(mockData);
			await Promise.resolve();
		});
		expect(result.current.isLoading).toBe(true);

		await act(async () => {
			resolveUpdatePassword();
			await resetPasswordPromise;
		});

		expect(result.current.isLoading).toBe(false);
		expect(result.current.error).toBeNull();
	});
});