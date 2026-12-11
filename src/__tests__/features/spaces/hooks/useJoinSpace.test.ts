import { useJoinSpace } from '@/features/spaces/hooks/useJoinSpace';
import { joinSpace } from '@/features/spaces/services/spacesService';
import { act, renderHook } from '@testing-library/react-native';
import { spaceFixture } from '../../../fixtures/spacesFixture';

jest.mock('@/features/spaces/services/spacesService', () => ({
	joinSpace: jest.fn(),
}));

beforeEach(() => {
	jest.clearAllMocks();
});

describe("useJoinSpace", () => {

	const mockData = spaceFixture();

	it("deve inicializar com sucesso", async () => {
		const { result } = await renderHook(() => useJoinSpace());

		expect(result.current.isLoading).toEqual(false);
		expect(result.current.error).toBeNull();
		expect(typeof result.current.join).toBe("function");
	});
	
	it("deve entrar em um espaço com sucesso", async () => {
		(joinSpace as jest.Mock).mockResolvedValue(mockData.id);
		
		let space: string | null = null;
		const { result } = await renderHook(() => useJoinSpace());

		await act(async () => {
			space = await result.current.join(mockData.invite_code)	
		})

		expect(result.current.error).toBeNull();
		expect(result.current.isLoading).toBe(false);
		expect(joinSpace).toHaveBeenCalledTimes(1);
		expect(joinSpace).toHaveBeenCalledWith(mockData.invite_code);
		expect(space).toBe(mockData.id);
	});
	
	it("deve retornar a mensagem genérica quando ocorrer um erro ao entrar em um espaço", async () => {
		(joinSpace as jest.Mock).mockRejectedValue(undefined);
		
		let space: string | null = null;
		const { result } = await renderHook(() => useJoinSpace());

		await act(async () => {
			space = await result.current.join(mockData.invite_code)	
		})

		expect(result.current.error).toEqual("Não foi possível entrar no espaço.");
		expect(result.current.isLoading).toBe(false);
		expect(joinSpace).toHaveBeenCalledTimes(1);
		expect(joinSpace).toHaveBeenCalledWith(mockData.invite_code);
		expect(space).toBeNull();
	});
	
	it("deve retornar a mensagem do erro quando a entrada falhar", async () => {
		(joinSpace as jest.Mock).mockRejectedValue(
			new Error("O código de convite é inválido.")
		);
		
		let space: string | null = null;
		const { result } = await renderHook(() => useJoinSpace());

		await act(async () => {
			space = await result.current.join(mockData.invite_code)	
		})

		expect(result.current.error).toBe("O código de convite é inválido.");
		expect(result.current.isLoading).toBe(false);
		expect(joinSpace).toHaveBeenCalledTimes(1);
		expect(joinSpace).toHaveBeenCalledWith(mockData.invite_code);
		expect(space).toBeNull();
	});
	
	it("deve manter isLoading ativo enquanto a entrada no espaço está em andamento", async () => {
		let resolveJoinSpace!: (value: string) => void;

		(joinSpace as jest.Mock).mockImplementation(
			() => new Promise<string>((resolve) => {
				resolveJoinSpace = resolve;
			})
		);

		const { result } = await renderHook(() => useJoinSpace());
		let joinPromise!: Promise<string | null>;

		await act(async () => {
			joinPromise = result.current.join(mockData.invite_code);
			await Promise.resolve();
		});
		expect(result.current.isLoading).toBe(true);

		await act(async () => {
			resolveJoinSpace(mockData.invite_code);
			await joinPromise;
		});

		expect(result.current.isLoading).toBe(false);
		expect(result.current.error).toBeNull();
	});
});