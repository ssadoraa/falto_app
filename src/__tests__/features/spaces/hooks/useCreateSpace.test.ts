import { useCreateSpace } from '@/features/spaces/hooks/useCreateSpace';
import { createSpace } from '@/features/spaces/services/spacesService';
import { act, renderHook } from '@testing-library/react-native';
import { spaceFixture } from '../../../fixtures/spacesFixture';
import { Space } from '@/features/spaces/types/spacesType';

jest.mock('@/features/spaces/services/spacesService', () => ({
    createSpace: jest.fn(),
}));

beforeEach(() => {
    jest.clearAllMocks();
});

describe("useCreateSpace", () => {

	const mockData = spaceFixture();

	it("deve inicializar com sucesso", async () => {
		const { result } = await renderHook(() => useCreateSpace());

		expect(result.current.isLoading).toEqual(false);
		expect(result.current.error).toBeNull();
		expect(typeof result.current.create).toBe("function");
	});
	
	it("deve criar um espaço com sucesso", async () => {
		(createSpace as jest.Mock).mockResolvedValue(mockData);
		
		let space: Space | null = null;
		const { result } = await renderHook(() => useCreateSpace());

		await act(async () => {
			space = await result.current.create({ name: mockData.name })	
		})

		expect(result.current.error).toBeNull();
		expect(result.current.isLoading).toBe(false);
		expect(createSpace).toHaveBeenCalledTimes(1);
		expect(createSpace).toHaveBeenCalledWith({ name: "Nome do Espaço de Teste" });
		expect(space).toEqual(mockData);
	});
	
	it("deve retornar a mensagem genérica quando ocorrer um erro ao criar um espaço", async () => {
		(createSpace as jest.Mock).mockRejectedValue(undefined);
		
		let space: Space | null = null;
		const { result } = await renderHook(() => useCreateSpace());

		await act(async () => {
			space = await result.current.create({ name: mockData.name })	
		})

		expect(result.current.error).toEqual("Não foi possível criar o espaço.");
		expect(result.current.isLoading).toBe(false);
		expect(createSpace).toHaveBeenCalledTimes(1);
		expect(createSpace).toHaveBeenCalledWith({ name: "Nome do Espaço de Teste" });
		expect(space).toBeNull();
	});
	
	it("deve retornar a mensagem do erro quando a criação falhar", async () => {
		(createSpace as jest.Mock).mockRejectedValue(
			new Error("Erro ao criar um novo espaço.")
		);
		
		let space: Space | null = null;
		const { result } = await renderHook(() => useCreateSpace());

		await act(async () => {
			space = await result.current.create({ name: mockData.name })	
		})

		expect(result.current.error).toBe("Erro ao criar um novo espaço.");
		expect(result.current.isLoading).toBe(false);
		expect(createSpace).toHaveBeenCalledTimes(1);
		expect(createSpace).toHaveBeenCalledWith({ name: "Nome do Espaço de Teste" });
		expect(space).toBeNull();
	});
	
	it("deve manter isLoading ativo enquanto o cadastro está em andamento", async () => {
		let resolveCreateSpace!: (value: Space) => void;

		(createSpace as jest.Mock).mockImplementation(
			() => new Promise<Space>((resolve) => {
				resolveCreateSpace = resolve;
			})
		);

		const { result } = await renderHook(() => useCreateSpace());
		let createPromise!: Promise<Space | null>;

		await act(async () => {
			createPromise = result.current.create({ name: mockData.name });
			await Promise.resolve();
		});
		expect(result.current.isLoading).toBe(true);

		await act(async () => {
			resolveCreateSpace(mockData);
			await createPromise;
		});

		expect(result.current.isLoading).toBe(false);
		expect(result.current.error).toBeNull();
	});
});