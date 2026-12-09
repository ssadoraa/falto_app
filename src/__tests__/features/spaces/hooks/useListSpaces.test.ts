import { listSpaces } from '@/features/spaces/services/spacesService';
import { act, renderHook } from '@testing-library/react-native';
import { spacesListFixture } from '../../../fixtures/spacesFixture';
import { useListSpaces } from '@/features/spaces/hooks/useListSpaces';

jest.mock('@/features/spaces/services/spacesService', () => ({
    listSpaces: jest.fn(),
}));

beforeEach(() => {
    jest.clearAllMocks();
});

describe("useListSpaces", () => {

	const mockData = spacesListFixture();

	it("deve inicializar com sucesso", async () => {
		const { result } = await renderHook(() => useListSpaces());

		expect(result.current.isLoading).toEqual(false);
		expect(result.current.error).toBeNull();
		expect(typeof result.current.list).toBe("function");
		expect(result.current.spaces).toEqual([]);
	});
	
	it("deve listar os espaços com sucesso", async () => {
		(listSpaces as jest.Mock).mockResolvedValue(mockData);
		
		let success = false;
		const { result } = await renderHook(() => useListSpaces());

		await act(async () => {
			success = await result.current.list()	
		})

		expect(success).toBe(true);
		expect(result.current.error).toBeNull();
		expect(result.current.isLoading).toBe(false);
		expect(listSpaces).toHaveBeenCalledTimes(1);
		expect(result.current.spaces).toEqual(mockData);
	});
	
	it("deve retornar a mensagem genérica quando ocorrer um erro ao listar os espaços", async () => {
		(listSpaces as jest.Mock).mockRejectedValue(undefined);
		
		let success = false;
		const { result } = await renderHook(() => useListSpaces());

		await act(async () => {
			success = await result.current.list()	
		})

		expect(success).toBe(false);
		expect(result.current.error).toEqual("Não foi possível carregar os espaços do usuário.");
		expect(result.current.isLoading).toBe(false);
		expect(listSpaces).toHaveBeenCalledTimes(1);
	});
	
	it("deve retornar a mensagem do erro quando a listagem falhar", async () => {
		(listSpaces as jest.Mock).mockRejectedValue(
			new Error("Erro ao carregar os espaços.")
		);
		
		let success = false;
		const { result } = await renderHook(() => useListSpaces());

		await act(async () => {
			success = await result.current.list()	
		})

		expect(success).toBe(false);
		expect(result.current.error).toBe("Erro ao carregar os espaços.");
		expect(result.current.isLoading).toBe(false);
		expect(listSpaces).toHaveBeenCalledTimes(1);
	});
	
	it("deve manter isLoading ativo enquanto a listagem está em andamento", async () => {
		let resolvelistSpaces!: () => void;

		(listSpaces as jest.Mock).mockImplementation(
			() => new Promise<typeof mockData>((resolve) => {
				resolvelistSpaces = () => resolve(mockData);
			})
		);
		
		const { result } = await renderHook(() => useListSpaces());
		let listPromise!: Promise<boolean>;

		await act(async () => {
			listPromise = result.current.list();
			await Promise.resolve();
		});
		expect(result.current.isLoading).toBe(true);

		await act(async () => {
			resolvelistSpaces();
			await listPromise;
		});

		expect(result.current.isLoading).toBe(false);
		expect(result.current.error).toBeNull();
	});
});