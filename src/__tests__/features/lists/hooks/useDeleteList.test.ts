import { useDeleteList } from '@/features/lists/hooks/useDeleteList';
import { deleteList } from '@/features/lists/services/listsService';
import { act, renderHook } from '@testing-library/react-native';
import { listFixture } from '../../../fixtures/listsFixture';

jest.mock('@/features/lists/services/listsService', () => ({
    deleteList: jest.fn(),
}));

beforeEach(() => {
	jest.resetAllMocks();
});

describe("useDeleteList", () => {

	const mockData = listFixture();

	it("deve inicializar com sucesso", async () => {
		const { result } = await renderHook(() => useDeleteList());

		expect(result.current.isLoading).toEqual(false);
		expect(result.current.error).toBeNull();
		expect(typeof result.current.deleteL).toBe("function");
	});
	
	it("deve deletar a lista com sucesso", async () => {
		(deleteList as jest.Mock).mockResolvedValue(true);
		
		let success = false;
		const { result } = await renderHook(() => useDeleteList());

		await act(async () => {
			success = await result.current.deleteL(mockData.id)	
		})

		expect(success).toBe(true);
		expect(result.current.error).toBeNull();
		expect(result.current.isLoading).toBe(false);
		expect(deleteList).toHaveBeenCalledTimes(1);
		expect(deleteList).toHaveBeenCalledWith(mockData.id);
	});
	
	it("deve retornar a mensagem genérica quando ocorrer um erro ao deletar a lista", async () => {
		(deleteList as jest.Mock).mockRejectedValue(undefined);
		
		let success = false;
		const { result } = await renderHook(() => useDeleteList());

		await act(async () => {
			success = await result.current.deleteL(mockData.id)	
		})

		expect(success).toBe(false);
		expect(result.current.error).toEqual("Não foi possível deletar a lista.");
		expect(result.current.isLoading).toBe(false);
		expect(deleteList).toHaveBeenCalledTimes(1);
		expect(deleteList).toHaveBeenCalledWith(mockData.id);
	});
	
	it("deve retornar a mensagem do erro quando a exclusão falhar", async () => {
		(deleteList as jest.Mock).mockRejectedValue(
			new Error("Erro ao deletar a lista.")
		);
		
		let success = false;
		const { result } = await renderHook(() => useDeleteList());

		await act(async () => {
			success = await result.current.deleteL(mockData.id)	
		})

		expect(success).toBe(false);
		expect(result.current.error).toBe("Erro ao deletar a lista.");
		expect(result.current.isLoading).toBe(false);
		expect(deleteList).toHaveBeenCalledTimes(1);
		expect(deleteList).toHaveBeenCalledWith(mockData.id);
	});
	
	it("deve manter isLoading ativo enquanto a exclusão está em andamento", async () => {
		let resolveDeleteList!: (value: boolean) => void;

		(deleteList as jest.Mock).mockImplementation(
			() => new Promise<boolean>((resolve) => {
				resolveDeleteList = resolve;
			})
		);
		
		const { result } = await renderHook(() => useDeleteList());
		let deleteLPromise!: Promise<boolean>;

		await act(async () => {
			deleteLPromise = result.current.deleteL(mockData.id);
			await Promise.resolve();
		});
		expect(result.current.isLoading).toBe(true);

		await act(async () => {
			resolveDeleteList(true);
			await deleteLPromise;
		});

		expect(result.current.isLoading).toBe(false);
		expect(result.current.error).toBeNull();
	});

	it("deve retornar false quando a lista não for encontrada", async () => {
		(deleteList as jest.Mock).mockResolvedValue(false);

		let success = true;
		const { result } = await renderHook(() => useDeleteList());

		await act(async () => {
			success = await result.current.deleteL(mockData.id);
		});

		expect(success).toBe(false);
		expect(result.current.error).toBeNull();
		expect(result.current.isLoading).toBe(false);
		expect(deleteList).toHaveBeenCalledTimes(1);
		expect(deleteList).toHaveBeenCalledWith(mockData.id);
	});
});