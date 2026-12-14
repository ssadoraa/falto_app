import { supabase } from "@/services/supabase";
import { createSpace, isSpaceMember, joinSpace, listSpaceMembers, listSpaces, updateSpace } from "@/features/spaces/services/spacesService";
import { spaceFixture, spaceMembersListFixture, spacesListFixture } from "@/__tests__/fixtures/spacesFixture";

jest.mock("@/services/supabase", () => ({
	supabase: {
		from: jest.fn(),
		rpc: jest.fn()
	}
}));

const mockSpaceData = spaceFixture();

beforeEach(() => {
	jest.clearAllMocks();
});

describe("createSpace", () => {
	const mockCreateSpace = (error?: Error) => {
		const mockSingle = jest.fn().mockResolvedValue({
			data: error ? null : mockSpaceData,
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

	it("deve criar um espaço com sucesso", async () => {
		const mock = mockCreateSpace();

		jest.mocked(supabase.from).mockReturnValue({
			insert: mock.mockInsert
		} as any);

		const result = await createSpace({ name: mockSpaceData.name });

		expect(supabase.from).toHaveBeenCalledWith("spaces");
		expect(mock.mockInsert).toHaveBeenCalledWith({ name: mockSpaceData.name	});
		expect(mock.mockSelect).toHaveBeenCalled();
		expect(mock.mockSingle).toHaveBeenCalled();
		expect(result).toEqual(mockSpaceData);
	});

	it("deve lançar um erro quando não conseguir criar um espaço", async () => {
		const mockError = new Error("Erro ao cadastrar espaço.");
		const mock = mockCreateSpace(mockError);

		jest.mocked(supabase.from).mockReturnValue({
			insert: mock.mockInsert
		} as any);

		await expect(createSpace({ name: mockSpaceData.name })).rejects.toThrow("Erro ao cadastrar espaço.");
	});
});

describe("listSpaces", () => {
	const mockSpacesData = spacesListFixture();
	const mockListSpaces = (error?: Error) => {
		return {
			select: jest.fn().mockResolvedValue({
				data: mockSpacesData,
				error: error ?? null
			})
		}
	};
	
	it("deve retornar a lista de espaços do usuário", async () => {
		const mock = mockListSpaces();
		jest.mocked(supabase.from).mockReturnValue({
			select: mock.select 
		} as any);

		const result = await listSpaces();

		expect(supabase.from).toHaveBeenCalledWith("spaces");
		expect(mock.select).toHaveBeenCalled();
		expect(result).toEqual(mockSpacesData);
	});

	it("deve lançar um erro quando não conseguir listar os espaços", async () => {
		const mockError = new Error("Erro ao listar espaços do usuário.");
		const mock = mockListSpaces(mockError);

		jest.mocked(supabase.from).mockReturnValue({
			select: mock.select
		} as any);

		await expect(listSpaces()).rejects.toThrow("Erro ao listar espaços do usuário.");
	});
});

describe("listSpaceMembers", () => {
	const mockSpaceMembersData = spaceMembersListFixture();
	const mockListSpaceMembers = (error?: Error) => {
		const mockEq = jest.fn().mockResolvedValue({
			data: mockSpaceMembersData,
			error: error ?? null
		});

		const mockSelect = jest.fn().mockReturnValue({
			eq: mockEq
		});

		return { mockEq, mockSelect };
	};
	
	it("deve retornar os membros de um espaço específico", async () => {
		const mock = mockListSpaceMembers();
		jest.mocked(supabase.from).mockReturnValue({
			select: mock.mockSelect 
		} as any);

		const result = await listSpaceMembers(mockSpaceData.id);

		expect(supabase.from).toHaveBeenCalledWith("space_members");
		expect(mock.mockSelect).toHaveBeenCalled();
		expect(result).toEqual(mockSpaceMembersData);
		expect(mock.mockEq).toHaveBeenCalledWith("space_id", mockSpaceData.id);
	});

	it("deve lançar um erro quando não conseguir listar os membros", async () => {
		const mockError = new Error("Erro ao listar membros do espaço.");
		const mock = mockListSpaceMembers(mockError);

		jest.mocked(supabase.from).mockReturnValue({
			select: mock.mockSelect
		} as any);

		await expect(listSpaceMembers(mockSpaceData.id)).rejects.toThrow("Erro ao listar membros do espaço.");
		expect(mock.mockEq).toHaveBeenCalledWith("space_id", mockSpaceData.id);
	});
});

describe("updateSpace", () => {
	const mockUpdateSpace = (error?: Error) => {
		const mockSingle = jest.fn().mockResolvedValue({
			data: error ? null : mockSpaceData,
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

	it("deve atualizar o nome de um espaço com sucesso", async () => {
		const mock = mockUpdateSpace();

		jest.mocked(supabase.from).mockReturnValue({
			update: mock.mockUpdate
		} as any);

		const result = await updateSpace(mockSpaceData.id, "Novo nome");

		expect(supabase.from).toHaveBeenCalledWith("spaces");
		expect(mock.mockUpdate).toHaveBeenCalledWith({ name: "Novo nome" });
		expect(mock.mockEq).toHaveBeenCalledWith("id", mockSpaceData.id);
		expect(mock.mockSelect).toHaveBeenCalled();
		expect(mock.mockSingle).toHaveBeenCalled();
		expect(result).toEqual(mockSpaceData);
	});

	it("deve lançar um erro quando não conseguir atualizar um espaço", async () => {
		const mockError = new Error("Erro ao atualizar espaço.");
		const mock = mockUpdateSpace(mockError);

		jest.mocked(supabase.from).mockReturnValue({
			update: mock.mockUpdate
		} as any);

		await expect(updateSpace(mockSpaceData.id, "Novo nome")).rejects.toThrow("Erro ao atualizar espaço.");
		expect(mock.mockEq).toHaveBeenCalledWith("id", mockSpaceData.id);
	});
});

describe("isSpaceMember", () => {
	const createQueryMock = (data: typeof mockSpaceData | null, error: Error | null = null) => {
		const mockMaybeSingle = jest.fn().mockResolvedValue({
			data,
			error,
		});

		const mockEqUserId = jest.fn().mockReturnValue({
			maybeSingle: mockMaybeSingle,
		});

		const mockEqSpaceId = jest.fn().mockReturnValue({
			eq: mockEqUserId,
		});

		const mockSelect = jest.fn().mockReturnValue({
			eq: mockEqSpaceId,
		});

		return { mockMaybeSingle, mockEqUserId, mockEqSpaceId, mockSelect };
	};

	it("deve retornar true quando o usuário pertence ao espaço", async () => {
		const mock = createQueryMock(mockSpaceData);

		jest.mocked(supabase.from).mockReturnValue({
			select: mock.mockSelect,
		} as any);

		const result = await isSpaceMember(mockSpaceData.id,mockSpaceData.created_by);

		expect(supabase.from).toHaveBeenCalledWith("space_members");
		expect(mock.mockSelect).toHaveBeenCalled();
		expect(mock.mockEqSpaceId).toHaveBeenCalledWith(
			"space_id",
			mockSpaceData.id
		);
		expect(mock.mockEqUserId).toHaveBeenCalledWith(
			"user_id",
			mockSpaceData.created_by
		);
		expect(result).toBe(true);
	});

	it("deve retornar false quando o usuário não pertence ao espaço", async () => {
		const mock = createQueryMock(null);

		jest.mocked(supabase.from).mockReturnValue({
			select: mock.mockSelect,
		} as any);

		const result = await isSpaceMember(mockSpaceData.id, "44");

		expect(result).toBe(false);
	});

	it("deve lançar um erro quando a consulta falhar", async () => {
		const mockError = new Error("Erro ao verificar membro do espaço.");
		const mock = createQueryMock(null, mockError);

		jest.mocked(supabase.from).mockReturnValue({
			select: mock.mockSelect,
		} as any);

		await expect(
			isSpaceMember(mockSpaceData.id, mockSpaceData.created_by)
		).rejects.toThrow("Erro ao verificar membro do espaço.");
	});
});

describe("joinSpace", () => {
	it("deve retornar o ID do espaço quando o código for válido", async () => {
		const code = "ABC-1234";

		jest.mocked(supabase.rpc).mockResolvedValue({
			data: mockSpaceData.id,
			error: null
		} as any);

		const result = await joinSpace(code);

		expect(supabase.rpc).toHaveBeenCalledWith(
			"join_space_by_invite_code",
			{ p_invite_code: code }
		);
		expect(result).toEqual(mockSpaceData.id);
	});

	it("deve lançar erro quando o código de convite for inválido.", async () => {
		const code = "ABC-134";
		const error = new Error("O código é inválido.");

		jest.mocked(supabase.rpc).mockResolvedValue({
			data: null,
			error: error
		} as any);

		await expect(joinSpace(code)).rejects.toThrow("O código é inválido.");
	});
});