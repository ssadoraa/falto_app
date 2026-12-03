import { useLogin } from '@/features/auth/hooks/useLogin';
import { signIn } from '@/features/auth/services/authService';
import { act, renderHook } from '@testing-library/react-native';
import { loginFixture } from '../../../fixtures/authFixtures';

jest.mock('@/features/auth/services/authService', () => ({
	signIn: jest.fn(),
}));

beforeEach(() => {
	jest.clearAllMocks();
});

describe("useLogin", () => {

	const mockData = loginFixture();

	it("deve inicializar com sucesso", async () => {
		const { result } = await renderHook(() => useLogin());

		expect(result.current.isLoading).toEqual(false);
		expect(result.current.error).toBeNull();
		expect(typeof result.current.login).toBe("function");
	});
	
	it("deve realizar o login com sucesso", async () => {
		(signIn as jest.Mock).mockResolvedValue(undefined);
		
		let success: boolean;
		const { result } = await renderHook(() => useLogin());

		await act(async () => {
			success = await result.current.login(mockData)	
		})

		expect(success!).toBe(true);
		expect(result.current.error).toBeNull();
		expect(result.current.isLoading).toBe(false);
		expect(signIn).toHaveBeenCalledTimes(1);
		expect(signIn).toHaveBeenCalledWith({
			email: "emailteste@mail.com",
			password: "senhatest12"
		});
	});
	
	it("deve retornar a mensagem genérica quando o login falhar", async () => {
		(signIn as jest.Mock).mockRejectedValue(undefined);
		
		let success: boolean;
		const { result } = await renderHook(() => useLogin());

		await act(async () => {
			success = await result.current.login(mockData)	
		})

		expect(success!).toBe(false);
		expect(result.current.error).toEqual("Não foi possível realizar o login.");
		expect(result.current.isLoading).toBe(false);
		expect(signIn).toHaveBeenCalledTimes(1);
		expect(signIn).toHaveBeenCalledWith({
			email: "emailteste@mail.com",
			password: "senhatest12"
		});
	});
	
	it("deve retornar a mensagem do erro quando o login falhar", async () => {
		(signIn as jest.Mock).mockRejectedValue(
			new Error("E-mail ou senha inválidos.")
		);
		
		let success: boolean;
		const { result } = await renderHook(() => useLogin());

		await act(async () => {
			success = await result.current.login(mockData)	
		})

		expect(success!).toBe(false);
		expect(result.current.error).toBe("E-mail ou senha inválidos.");
		expect(result.current.isLoading).toBe(false);
		expect(signIn).toHaveBeenCalledTimes(1);
		expect(signIn).toHaveBeenCalledWith({
			email: "emailteste@mail.com",
			password: "senhatest12"
		});
	});
	
	it("deve manter isLoading ativo enquanto o login está em andamento", async () => {
		let resolvesignIn!: () => void;

		(signIn as jest.Mock).mockImplementation(
			() => new Promise<void>((resolve) => {
				resolvesignIn = resolve;
			})
		);
		
		const { result } = await renderHook(() => useLogin());
		let loginPromise!: Promise<boolean>;

		await act(async () => {
			loginPromise = result.current.login(mockData);
			await Promise.resolve();
		});
		expect(result.current.isLoading).toBe(true);

		await act(async () => {
			resolvesignIn();
			await loginPromise;
		});

		expect(result.current.isLoading).toBe(false);
		expect(result.current.error).toBeNull();
	});
});