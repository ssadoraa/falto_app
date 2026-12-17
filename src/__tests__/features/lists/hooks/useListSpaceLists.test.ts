import { listSpaceListsFixture } from "@/__tests__/fixtures/listsFixture";
import { useListSpaceLists } from "@/features/lists/hooks/useListSpaceLists";
import { listSpaceLists } from "@/features/lists/services/listsService";
import { useActiveSpace } from "@/shared/hooks/useActiveSpace";
import { renderHook } from "@testing-library/react-native";
import { act } from "react";

const mockUseActiveSpace = jest.mocked(useActiveSpace);

jest.mock('@/features/lists/services/listsService', () => ({
	listSpaceLists: jest.fn(),
}));

jest.mock("@/shared/hooks/useActiveSpace", () => ({
	useActiveSpace: jest.fn(),
}));

beforeEach(() => {
	jest.resetAllMocks();

	mockUseActiveSpace.mockReturnValue({
		activeSpaceId: "space-123",
	} as ReturnType<typeof useActiveSpace>);
});


describe("useListSpaceLists", () => {

	const mockData = listSpaceListsFixture();

	it("deve inicializar com sucesso", async () => {
		const { result } = await renderHook(() => useListSpaceLists());

		expect(result.current.isLoading).toEqual(false);
		expect(result.current.error).toBeNull();
		expect(typeof result.current.list).toBe("function");
		expect(result.current.lists).toEqual([]);
	});
	
	it("deve listar as listas do espaço com sucesso", async () => {
		(listSpaceLists as jest.Mock).mockResolvedValue(mockData);
		
		let success = false;
		const { result } = await renderHook(() => useListSpaceLists());

		await act(async () => {
			success = await result.current.list()	
		})

		expect(success).toBe(true);
		expect(result.current.error).toBeNull();
		expect(result.current.isLoading).toBe(false);
		expect(listSpaceLists).toHaveBeenCalledTimes(1);
		expect(result.current.lists).toEqual(mockData);
		expect(listSpaceLists).toHaveBeenCalledWith("space-123");
	});
	
	it("deve retornar a mensagem genérica quando ocorrer um erro ao listar as listas do espaço", async () => {
		(listSpaceLists as jest.Mock).mockRejectedValue(undefined);
		
		let success = false;
		const { result } = await renderHook(() => useListSpaceLists());

		await act(async () => {
			success = await result.current.list()	
		})

		expect(success).toBe(false);
		expect(result.current.error).toEqual("Não foi possível carregar as listas do espaço.");
		expect(result.current.isLoading).toBe(false);
		expect(listSpaceLists).toHaveBeenCalledTimes(1);
	});
	
	it("deve retornar a mensagem do erro quando a listagem falhar", async () => {
		(listSpaceLists as jest.Mock).mockRejectedValue(
			new Error("Erro ao carregar as listas do espaço.")
		);
		
		let success = false;
		const { result } = await renderHook(() => useListSpaceLists());

		await act(async () => {
			success = await result.current.list()	
		})

		expect(success).toBe(false);
		expect(result.current.error).toBe("Erro ao carregar as listas do espaço.");
		expect(result.current.isLoading).toBe(false);
		expect(listSpaceLists).toHaveBeenCalledTimes(1);
	});
	
	it("deve manter isLoading ativo enquanto a listagem está em andamento", async () => {
		let resolveListSpaceLists!: (value: typeof mockData) => void;

		(listSpaceLists as jest.Mock).mockImplementation(
			() => new Promise<typeof mockData>((resolve) => {
				resolveListSpaceLists = resolve;
			})
		);
		
		const { result } = await renderHook(() => useListSpaceLists());
		let listPromise!: Promise<boolean>;

		await act(async () => {
			listPromise = result.current.list();
			await Promise.resolve();
		});
		expect(result.current.isLoading).toBe(true);

		await act(async () => {
			resolveListSpaceLists(mockData);
			await listPromise;
		});

		expect(result.current.isLoading).toBe(false);
		expect(result.current.error).toBeNull();
	});

	it("deve retornar erro quando não existir espaço ativo", async () => {
		mockUseActiveSpace.mockReturnValue({
			activeSpaceId: null,
		} as ReturnType<typeof useActiveSpace>);

		const { result } = await renderHook(() => useListSpaceLists());

		let success = true;

		await act(async () => {
			success = await result.current.list();
		});

		expect(success).toBe(false);
		expect(result.current.error).toBe("Nenhum espaço ativo selecionado.");
		expect(result.current.isLoading).toBe(false);
		expect(result.current.lists).toEqual([]);
		expect(listSpaceLists).not.toHaveBeenCalled();
	});
});