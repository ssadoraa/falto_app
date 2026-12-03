import { useRegister } from '@/features/auth/hooks/useRegister';
import { signUp } from '@/features/auth/services/authService';
import { act, renderHook } from '@testing-library/react-native';
import { registerFixture } from '../../../fixtures/authFixtures';

jest.mock('@/features/auth/services/authService', () => ({
    signUp: jest.fn(),
}));

beforeEach(() => {
    jest.clearAllMocks();
});

describe("useRegister", () => {

	const mockData = registerFixture();

	it("deve inicializar com sucesso", async () => {
		const { result } = await renderHook(() => useRegister());

		expect(result.current.isLoading).toEqual(false);
		expect(result.current.error).toBeNull();
		expect(typeof result.current.register).toBe("function");
	});
	
	it("deve realizar o cadastro com sucesso", async () => {
		(signUp as jest.Mock).mockResolvedValue(undefined);
		
		let success: boolean;
		const { result } = await renderHook(() => useRegister());

		await act(async () => {
			success = await result.current.register(mockData)	
		})

		expect(success!).toBe(true);
		expect(result.current.error).toBeNull();
		expect(result.current.isLoading).toBe(false);
		expect(signUp).toHaveBeenCalledTimes(1);
		expect(signUp).toHaveBeenCalledWith({
			full_name: "Nome de Teste",
			email: "emailteste@mail.com",
			password: "senhatest12"
		});
	});
	
	it("deve retornar a mensagem genérica quando o cadastro falhar", async () => {
		(signUp as jest.Mock).mockRejectedValue(undefined);
		
		let success: boolean;
		const { result } = await renderHook(() => useRegister());

		await act(async () => {
			success = await result.current.register(mockData)	
		})

		expect(success!).toBe(false);
		expect(result.current.error).toEqual("Não foi possível realizar o cadastro.");
		expect(result.current.isLoading).toBe(false);
		expect(signUp).toHaveBeenCalledTimes(1);
		expect(signUp).toHaveBeenCalledWith({
			full_name: "Nome de Teste",
			email: "emailteste@mail.com",
			password: "senhatest12"
		});
	});
	
	it("deve retornar a mensagem do erro quando o cadastro falhar", async () => {
		(signUp as jest.Mock).mockRejectedValue(
			new Error("E-mail já cadastrado.")
		);
		
		let success: boolean;
		const { result } = await renderHook(() => useRegister());

		await act(async () => {
			success = await result.current.register(mockData)	
		})

		expect(success!).toBe(false);
		expect(result.current.error).toBe("E-mail já cadastrado.");
		expect(result.current.isLoading).toBe(false);
		expect(signUp).toHaveBeenCalledTimes(1);
		expect(signUp).toHaveBeenCalledWith({
			full_name: "Nome de Teste",
			email: "emailteste@mail.com",
			password: "senhatest12"
		});
	});
	
	it("deve manter isLoading ativo enquanto o cadastro está em andamento", async () => {
		let resolveSignUp!: () => void;

		(signUp as jest.Mock).mockImplementation(
			() => new Promise<void>((resolve) => {
				resolveSignUp = resolve;
			})
		);
		
		const { result } = await renderHook(() => useRegister());
		let registerPromise!: Promise<boolean>;

		await act(async () => {
			registerPromise = result.current.register(mockData);
			await Promise.resolve();
		});
		expect(result.current.isLoading).toBe(true);

		await act(async () => {
			resolveSignUp();
			await registerPromise;
		});

		expect(result.current.isLoading).toBe(false);
		expect(result.current.error).toBeNull();
	});
});