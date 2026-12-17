import { useCreateList } from '@/features/lists/hooks/useCreateList';
import { createList } from '@/features/lists/services/listsService';
import { act, renderHook } from '@testing-library/react-native';
import { listFixture } from '../../../fixtures/listsFixture';
import { List } from '@/features/lists/types/listsType';
import { useActiveSpace } from "@/shared/hooks/useActiveSpace";

const mockUseActiveSpace = jest.mocked(useActiveSpace);

jest.mock('@/features/lists/services/listsService', () => ({
	createList: jest.fn(),
}));

jest.mock("@/shared/hooks/useActiveSpace", () => ({
	useActiveSpace: jest.fn(),
}));

beforeEach(() => {
	jest.clearAllMocks();

	mockUseActiveSpace.mockReturnValue({
		activeSpaceId: "space-123",
	} as ReturnType<typeof useActiveSpace>);
});

describe("useCreateList", () => {

	const mockData = listFixture();

	it("deve inicializar com sucesso", async () => {
		const { result } = await renderHook(() => useCreateList());

		expect(result.current.isLoading).toEqual(false);
		expect(result.current.error).toBeNull();
		expect(typeof result.current.create).toBe("function");
	});
	
	it("deve criar uma lista com sucesso", async () => {
		(createList as jest.Mock).mockResolvedValue(mockData);
		
		let list: List | null = null;
		const { result } = await renderHook(() => useCreateList());

		await act(async () => {
			list = await result.current.create({ list_name: mockData.list_name })	
		})

		expect(result.current.error).toBeNull();
		expect(result.current.isLoading).toBe(false);
		expect(createList).toHaveBeenCalledTimes(1);
		expect(createList).toHaveBeenCalledWith(
			"space-123",
			{ list_name: mockData.list_name }
		);
		expect(list).toEqual(mockData);
	});
	
	it("deve retornar a mensagem genérica quando ocorrer um erro ao criar uma lista", async () => {
		(createList as jest.Mock).mockRejectedValue(undefined);
		
		let list: List | null = null;
		const { result } = await renderHook(() => useCreateList());

		await act(async () => {
			list = await result.current.create({ list_name: mockData.list_name })	
		})

		expect(result.current.error).toEqual("Não foi possível criar a lista.");
		expect(result.current.isLoading).toBe(false);
		expect(createList).toHaveBeenCalledTimes(1);
		expect(createList).toHaveBeenCalledWith(
			"space-123",
			{ list_name: mockData.list_name }
		);
		expect(list).toBeNull();
	});
	
	it("deve retornar a mensagem do erro quando a criação falhar", async () => {
		(createList as jest.Mock).mockRejectedValue(
			new Error("Erro ao criar uma nova lista.")
		);
		
		let list: List | null = null;
		const { result } = await renderHook(() => useCreateList());

		await act(async () => {
			list = await result.current.create({ list_name: mockData.list_name })	
		})

		expect(result.current.error).toBe("Erro ao criar uma nova lista.");
		expect(result.current.isLoading).toBe(false);
		expect(createList).toHaveBeenCalledTimes(1);
		expect(createList).toHaveBeenCalledWith(
			"space-123",
			{ list_name: mockData.list_name }
		);
		expect(list).toBeNull();
	});
	
	it("deve manter isLoading ativo enquanto o cadastro está em andamento", async () => {
		let resolveCreateList!: (value: List) => void;

		(createList as jest.Mock).mockImplementation(
			() => new Promise<List>((resolve) => {
				resolveCreateList = resolve;
			})
		);

		const { result } = await renderHook(() => useCreateList());
		let createPromise!: Promise<List | null>;

		await act(async () => {
			createPromise = result.current.create({ list_name: mockData.list_name });
			await Promise.resolve();
		});
		expect(result.current.isLoading).toBe(true);

		await act(async () => {
			resolveCreateList(mockData);
			await createPromise;
		});

		expect(result.current.isLoading).toBe(false);
		expect(result.current.error).toBeNull();
	});

	it("deve retornar erro quando não existir espaço ativo", async () => {
    	mockUseActiveSpace.mockReturnValue({
			activeSpaceId: null,
		} as ReturnType<typeof useActiveSpace>);

		const { result } = await renderHook(() => useCreateList());

		let list: List | null = null;

		await act(async () => {
			list = await result.current.create({
				list_name: mockData.list_name,
			});
		});

		expect(list).toBeNull();
		expect(result.current.error).toBe("Nenhum espaço ativo selecionado.");
		expect(result.current.isLoading).toBe(false);
		expect(createList).not.toHaveBeenCalled();
	});
});