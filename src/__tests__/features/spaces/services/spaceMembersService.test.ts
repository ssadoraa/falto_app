import { spaceFixture, spaceMembersListFixture } from "@/__tests__/fixtures/spacesFixture";
import { isSpaceMember, listSpaceMembers } from "@/features/spaces/services/spaceMembersService";
import { supabase } from "@/services/supabase";

jest.mock("@/services/supabase", () => ({
	supabase: {
		from: jest.fn()
	}
}));

const mockSpaceData = spaceFixture();

beforeEach(() => {
	jest.clearAllMocks();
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
		expect(mock.mockSelect).toHaveBeenCalledWith(expect.stringContaining("profiles!inner"));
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
