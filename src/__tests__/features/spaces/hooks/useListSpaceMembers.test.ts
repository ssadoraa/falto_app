import { act, renderHook } from '@testing-library/react-native';
import { spaceMembersListFixture } from '../../../fixtures/spacesFixture';
import { useListSpaceMembers } from '@/features/spaces/hooks/useListSpaceMembers';
import { listSpaceMembers } from '@/features/spaces/services/spaceMembersService';

jest.mock('@/features/spaces/services/spaceMembersService', () => ({
    listSpaceMembers: jest.fn(),
}));

beforeEach(() => {
    jest.clearAllMocks();
});

describe("useListSpaceMembers", () => {

	const mockData = spaceMembersListFixture();

	it("deve inicializar com sucesso", async () => {
		const { result } = await renderHook(() => useListSpaceMembers());

		expect(result.current.isLoading).toEqual(false);
		expect(result.current.error).toBeNull();
		expect(typeof result.current.listMembers).toBe("function");
		expect(result.current.spaceMembers).toEqual([]);
	});
	
	it("deve listar os membros do espaço com sucesso", async () => {
		(listSpaceMembers as jest.Mock).mockResolvedValue(mockData);
		
		let success = false;
		const { result } = await renderHook(() => useListSpaceMembers());

		await act(async () => {
			success = await result.current.listMembers(mockData[0].space_id)	
		})

		expect(success).toBe(true);
		expect(result.current.error).toBeNull();
		expect(result.current.isLoading).toBe(false);
		expect(listSpaceMembers).toHaveBeenCalledTimes(1);
		expect(result.current.spaceMembers).toEqual(mockData);
		expect(listSpaceMembers).toHaveBeenCalledWith(mockData[0].space_id);
	});
	
	it("deve retornar a mensagem genérica quando ocorrer um erro ao listar os membros", async () => {
		(listSpaceMembers as jest.Mock).mockRejectedValue(undefined);
		
		let success = false;
		const { result } = await renderHook(() => useListSpaceMembers());

		await act(async () => {
			success = await result.current.listMembers(mockData[0].space_id)	
		})

		expect(success).toBe(false);
		expect(result.current.error).toEqual("Não foi possível carregar os membros do espaço.");
		expect(result.current.isLoading).toBe(false);
		expect(listSpaceMembers).toHaveBeenCalledTimes(1);
		expect(listSpaceMembers).toHaveBeenCalledWith(mockData[0].space_id);
	});
	
	it("deve retornar a mensagem do erro quando a listagem falhar", async () => {
		(listSpaceMembers as jest.Mock).mockRejectedValue(
			new Error("Erro ao carregar os membros do espaço.")
		);
		
		let success = false;
		const { result } = await renderHook(() => useListSpaceMembers());

		await act(async () => {
			success = await result.current.listMembers(mockData[0].space_id)	
		})

		expect(success).toBe(false);
		expect(result.current.error).toBe("Erro ao carregar os membros do espaço.");
		expect(result.current.isLoading).toBe(false);
		expect(listSpaceMembers).toHaveBeenCalledTimes(1);
		expect(listSpaceMembers).toHaveBeenCalledWith(mockData[0].space_id);
	});
	
	it("deve manter isLoading ativo enquanto a listagem está em andamento", async () => {
		let resolvelistSpaceMembers!: () => void;

		(listSpaceMembers as jest.Mock).mockImplementation(
			() => new Promise<typeof mockData>((resolve) => {
				resolvelistSpaceMembers = () => resolve(mockData);
			})
		);
		
		const { result } = await renderHook(() => useListSpaceMembers());
		let listPromise!: Promise<boolean>;

		await act(async () => {
			listPromise = result.current.listMembers(mockData[0].space_id);
			await Promise.resolve();
		});
		expect(result.current.isLoading).toBe(true);

		await act(async () => {
			resolvelistSpaceMembers();
			await listPromise;
		});

		expect(result.current.isLoading).toBe(false);
		expect(result.current.error).toBeNull();
	});
});