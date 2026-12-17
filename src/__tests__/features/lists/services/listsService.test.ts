import { supabase } from "@/services/supabase";
import { createList, deleteList, listSpaceLists, updateList } from "@/features/lists/services/listsService";
import { listFixture, listSpaceListsFixture } from "@/__tests__/fixtures/listsFixture";

jest.mock("@/services/supabase", () => ({
	supabase: {
		from: jest.fn()
	}
}));

const mockListData = listFixture();

beforeEach(() => {
	jest.clearAllMocks();
});

describe("createList", () => {
	const mockCreateList = (error?: Error) => {
		const mockSingle = jest.fn().mockResolvedValue({
			data: error ? null : mockListData,
			error: error ?? null
		});

		const mockSelect = jest.fn().mockReturnValue({
			single: mockSingle
		});

		const mockInsert = jest.fn().mockReturnValue({
			select: mockSelect
		});

		return { mockSingle, mockInsert, mockSelect }
	}

	it("deve criar uma lista com sucesso", async () => {
		const mock = mockCreateList();

		jest.mocked(supabase.from).mockReturnValue({
			insert: mock.mockInsert
		} as any);

		const result = await createList(mockListData.space_id, { list_name: mockListData.list_name });

		expect(supabase.from).toHaveBeenCalledWith("lists");
		expect(mock.mockInsert).toHaveBeenCalledWith({ space_id: mockListData.space_id, list_name: mockListData.list_name	});
		expect(mock.mockSelect).toHaveBeenCalled();
		expect(mock.mockSingle).toHaveBeenCalled();
		expect(result).toEqual(mockListData);
	});

	it("deve lançar um erro quando não conseguir criar uma lista", async () => {
		const mockError = new Error("Erro ao cadastrar lista.");
		const mock = mockCreateList(mockError);

		jest.mocked(supabase.from).mockReturnValue({
			insert: mock.mockInsert
		} as any);

		await expect(createList(mockListData.space_id, { list_name: mockListData.list_name })).rejects.toThrow("Erro ao cadastrar lista.");
	});
});

describe("listSpaceLists", () => {
	const mockListsData = listSpaceListsFixture();

	const mockListSpaceLists = (error?: Error) => {
		const mockEq = jest.fn().mockResolvedValue({
			data: error ? null : mockListsData,
			error: error ?? null
		});

		const mockSelect = jest.fn().mockReturnValue({
			eq: mockEq
		});

		return { mockSelect, mockEq }
	}
	
	it("deve retornar a lista de listas do usuário", async () => {
		const mock = mockListSpaceLists();
		jest.mocked(supabase.from).mockReturnValue({
			select: mock.mockSelect 
		} as any);

		const result = await listSpaceLists(mockListData.space_id);

		expect(supabase.from).toHaveBeenCalledWith("lists");
		expect(mock.mockSelect).toHaveBeenCalled();
		expect(mock.mockEq).toHaveBeenCalledWith("space_id", mockListData.space_id);
		expect(result).toEqual(mockListsData);
	});

	it("deve lançar um erro quando não conseguir listar os listas", async () => {
		const mockError = new Error("Erro ao listar listas do usuário.");
		const mock = mockListSpaceLists(mockError);

		jest.mocked(supabase.from).mockReturnValue({
			select: mock.mockSelect
		} as any);

		await expect(listSpaceLists(mockListData.space_id)).rejects.toThrow("Erro ao listar listas do usuário.");
	});
});

describe("updateList", () => {
	const mockUpdateList = (error?: Error, data = mockListData) => {
		const mockSingle = jest.fn().mockResolvedValue({
			data: error ? null : data,
			error: error ?? null
		});

		const mockSelect = jest.fn().mockReturnValue({
			single: mockSingle
		});

		const mockEq = jest.fn().mockReturnValue({
			select: mockSelect
		});

		const mockUpdate = jest.fn().mockReturnValue({
			eq: mockEq
		});

		return { mockSingle, mockSelect, mockEq, mockUpdate }
	}

	it("deve atualizar o nome de uma lista com sucesso", async () => {
		const updatedList = {
			...mockListData,
			list_name: "Novo nome"
		};

		const mock = mockUpdateList(undefined, updatedList);

		jest.mocked(supabase.from).mockReturnValue({
			update: mock.mockUpdate
		} as any);

		const result = await updateList(mockListData.id, "Novo nome");

		expect(supabase.from).toHaveBeenCalledWith("lists");
		expect(mock.mockUpdate).toHaveBeenCalledWith({ list_name: "Novo nome" });
		expect(mock.mockEq).toHaveBeenCalledWith("id", mockListData.id);
		expect(mock.mockSelect).toHaveBeenCalled();
		expect(mock.mockSingle).toHaveBeenCalled();
		expect(result).toEqual(updatedList);
	});

	it("deve lançar um erro quando não conseguir atualizar uma lista", async () => {
		const mockError = new Error("Erro ao atualizar lista.");
		const mock = mockUpdateList(mockError);

		jest.mocked(supabase.from).mockReturnValue({
			update: mock.mockUpdate
		} as any);

		await expect(updateList(mockListData.id, "Novo nome")).rejects.toThrow("Erro ao atualizar lista.");
		expect(mock.mockEq).toHaveBeenCalledWith("id", mockListData.id);
	});
});

describe("deleteList", () => {
	const mockDeleteList = (error?: Error, data: typeof mockListData | null = mockListData) => {
		const mockMaybeSingle = jest.fn().mockResolvedValue({
			data: error ? null : data,
			error: error ?? null
		});

		const mockSelect = jest.fn().mockReturnValue({
			maybeSingle: mockMaybeSingle
		});

		const mockEq = jest.fn().mockReturnValue({
			select: mockSelect
		});

		const mockDelete = jest.fn().mockReturnValue({
			eq: mockEq
		});

		return { mockMaybeSingle, mockSelect, mockEq, mockDelete }
	}

	it("deve deletar uma lista com sucesso", async () => {
		const mock = mockDeleteList();

		jest.mocked(supabase.from).mockReturnValue({
			delete: mock.mockDelete
		} as any);

		const result = await deleteList(mockListData.id);

		expect(supabase.from).toHaveBeenCalledWith("lists");
		expect(mock.mockDelete).toHaveBeenCalled();
		expect(mock.mockEq).toHaveBeenCalledWith("id", mockListData.id);
		expect(mock.mockSelect).toHaveBeenCalled();
		expect(mock.mockMaybeSingle).toHaveBeenCalled();
		expect(result).toBe(true);
	});

	it("deve lançar um erro quando não conseguir deletar uma lista", async () => {
		const mockError = new Error("Erro ao deletar lista.");
		const mock = mockDeleteList(mockError);

		jest.mocked(supabase.from).mockReturnValue({
			delete: mock.mockDelete
		} as any);

		await expect(deleteList(mockListData.id)).rejects.toThrow("Erro ao deletar lista.");
		expect(mock.mockEq).toHaveBeenCalledWith("id", mockListData.id);
	});

	it("deve retornar false quando a lista não for encontrada", async () => {
		const mock = mockDeleteList(undefined, null);

		jest.mocked(supabase.from).mockReturnValue({
			delete: mock.mockDelete
		} as any);

		const result = await deleteList(mockListData.id);

		expect(supabase.from).toHaveBeenCalledWith("lists");
		expect(mock.mockDelete).toHaveBeenCalled();
		expect(mock.mockEq).toHaveBeenCalledWith("id", mockListData.id);
		expect(mock.mockSelect).toHaveBeenCalled();
		expect(mock.mockMaybeSingle).toHaveBeenCalled();
		expect(result).toBe(false);
	});
});