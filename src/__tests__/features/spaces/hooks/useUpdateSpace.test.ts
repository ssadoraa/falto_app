import { useUpdateSpace } from '@/features/spaces/hooks/useUpdateSpace';
import { updateSpace } from '@/features/spaces/services/spacesService';
import { act, renderHook } from '@testing-library/react-native';
import { spaceFixture } from '../../../fixtures/spacesFixture';

jest.mock('@/features/spaces/services/spacesService', () => ({
    updateSpace: jest.fn(),
}));

beforeEach(() => {
    jest.clearAllMocks();
});

describe("useUpdateSpace", () => {

	const mockData = spaceFixture();

	it("deve inicializar com sucesso", async () => {
		const { result } = await renderHook(() => useUpdateSpace());

		expect(result.current.isLoading).toEqual(false);
		expect(result.current.error).toBeNull();
		expect(typeof result.current.update).toBe("function");
	});
	
	it("deve atualizar o espaço com sucesso", async () => {
		(updateSpace as jest.Mock).mockResolvedValue(undefined);
		
		let success = false;
		const { result } = await renderHook(() => useUpdateSpace());

		await act(async () => {
			success = await result.current.update(mockData.id, "Novo nome")	
		})

		expect(success).toBe(true);
		expect(result.current.error).toBeNull();
		expect(result.current.isLoading).toBe(false);
		expect(updateSpace).toHaveBeenCalledTimes(1);
		expect(updateSpace).toHaveBeenCalledWith(mockData.id, "Novo nome");
	});
	
	it("deve retornar a mensagem genérica quando ocorrer um erro ao atualizar o espaço", async () => {
		(updateSpace as jest.Mock).mockRejectedValue(undefined);
		
		let success = false;
		const { result } = await renderHook(() => useUpdateSpace());

		await act(async () => {
			success = await result.current.update(mockData.id, "Novo nome")	
		})

		expect(success).toBe(false);
		expect(result.current.error).toEqual("Não foi possível atualizar o espaço.");
		expect(result.current.isLoading).toBe(false);
		expect(updateSpace).toHaveBeenCalledTimes(1);
		expect(updateSpace).toHaveBeenCalledWith(mockData.id, "Novo nome");
	});
	
	it("deve retornar a mensagem do erro quando a atualização falhar", async () => {
		(updateSpace as jest.Mock).mockRejectedValue(
			new Error("Erro ao atualizar o espaço.")
		);
		
		let success = false;
		const { result } = await renderHook(() => useUpdateSpace());

		await act(async () => {
			success = await result.current.update(mockData.id, "Novo nome")	
		})

		expect(success).toBe(false);
		expect(result.current.error).toBe("Erro ao atualizar o espaço.");
		expect(result.current.isLoading).toBe(false);
		expect(updateSpace).toHaveBeenCalledTimes(1);
		expect(updateSpace).toHaveBeenCalledWith(mockData.id, "Novo nome");
	});
	
	it("deve manter isLoading ativo enquanto a atualização está em andamento", async () => {
		let resolveupdateSpace!: () => void;

		(updateSpace as jest.Mock).mockImplementation(
			() => new Promise<void>((resolve) => {
				resolveupdateSpace = resolve;
			})
		);
		
		const { result } = await renderHook(() => useUpdateSpace());
		let updatePromise!: Promise<boolean>;

		await act(async () => {
			updatePromise = result.current.update(mockData.id, "Novo nome");
			await Promise.resolve();
		});
		expect(result.current.isLoading).toBe(true);

		await act(async () => {
			resolveupdateSpace();
			await updatePromise;
		});

		expect(result.current.isLoading).toBe(false);
		expect(result.current.error).toBeNull();
	});
});