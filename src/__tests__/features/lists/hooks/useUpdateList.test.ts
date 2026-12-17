import { useUpdateList } from '@/features/lists/hooks/useUpdateList';
import { updateList } from '@/features/lists/services/listsService';
import { act, renderHook } from '@testing-library/react-native';
import { listFixture } from '../../../fixtures/listsFixture';
import { List } from '@/features/lists/types/listsType';

jest.mock('@/features/lists/services/listsService', () => ({
    updateList: jest.fn(),
}));

beforeEach(() => {
	jest.resetAllMocks();
});

describe("useUpdateList", () => {

	const mockData = listFixture();

	it("deve inicializar com sucesso", async () => {
		const { result } = await renderHook(() => useUpdateList());

		expect(result.current.isLoading).toEqual(false);
		expect(result.current.error).toBeNull();
		expect(typeof result.current.update).toBe("function");
	});
	
	it("deve atualizar a lista com sucesso", async () => {
		(updateList as jest.Mock).mockResolvedValue(mockData);
		
		let success = false;
		const { result } = await renderHook(() => useUpdateList());

		await act(async () => {
			success = await result.current.update(mockData.id, "Novo nome")	
		})

		expect(success).toBe(true);
		expect(result.current.error).toBeNull();
		expect(result.current.isLoading).toBe(false);
		expect(updateList).toHaveBeenCalledTimes(1);
		expect(updateList).toHaveBeenCalledWith(mockData.id, "Novo nome");
	});
	
	it("deve retornar a mensagem genérica quando ocorrer um erro ao atualizar a lista", async () => {
		(updateList as jest.Mock).mockRejectedValue(undefined);
		
		let success = false;
		const { result } = await renderHook(() => useUpdateList());

		await act(async () => {
			success = await result.current.update(mockData.id, "Novo nome")	
		})

		expect(success).toBe(false);
		expect(result.current.error).toEqual("Não foi possível atualizar a lista.");
		expect(result.current.isLoading).toBe(false);
		expect(updateList).toHaveBeenCalledTimes(1);
		expect(updateList).toHaveBeenCalledWith(mockData.id, "Novo nome");
	});
	
	it("deve retornar a mensagem do erro quando a atualização falhar", async () => {
		(updateList as jest.Mock).mockRejectedValue(
			new Error("Erro ao atualizar a lista.")
		);
		
		let success = false;
		const { result } = await renderHook(() => useUpdateList());

		await act(async () => {
			success = await result.current.update(mockData.id, "Novo nome")	
		})

		expect(success).toBe(false);
		expect(result.current.error).toBe("Erro ao atualizar a lista.");
		expect(result.current.isLoading).toBe(false);
		expect(updateList).toHaveBeenCalledTimes(1);
		expect(updateList).toHaveBeenCalledWith(mockData.id, "Novo nome");
	});
	
	it("deve manter isLoading ativo enquanto a atualização está em andamento", async () => {
		let resolveUpdateList!: (value: List) => void;

		(updateList as jest.Mock).mockImplementation(
			() => new Promise<List>((resolve) => {
				resolveUpdateList = resolve;
			})
		);
		
		const { result } = await renderHook(() => useUpdateList());
		let updatePromise!: Promise<boolean>;

		await act(async () => {
			updatePromise = result.current.update(mockData.id, "Novo nome");
			await Promise.resolve();
		});
		expect(result.current.isLoading).toBe(true);

		await act(async () => {
			resolveUpdateList(mockData);
			await updatePromise;
		});

		expect(result.current.isLoading).toBe(false);
		expect(result.current.error).toBeNull();
	});
});