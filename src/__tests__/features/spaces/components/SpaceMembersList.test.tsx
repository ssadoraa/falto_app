
import { useListSpaceMembers } from "@/features/spaces/hooks/useListSpaceMembers";
import { render, screen, waitFor } from "@testing-library/react-native";
import { SpaceMembersList } from "@/features/spaces/components/SpaceMembersList";
import { useLocalSearchParams } from "expo-router";
import { spaceFixture, spaceMembersListFixture } from "@/__tests__/fixtures/spacesFixture";

jest.mock("expo-router", () => ({
	useLocalSearchParams: jest.fn(),
}));

jest.mock("@/features/spaces/hooks/useListSpaceMembers", () => ({
	useListSpaceMembers: jest.fn(),
}));

const mockUseLocalSearchParams = jest.mocked(useLocalSearchParams);
const mockUseListSpaceMembers = jest.mocked(useListSpaceMembers);

const mockSpaceId = spaceFixture().id;
const mockListMembers = jest.fn().mockResolvedValue(true);
const mockSpaceMembers = spaceMembersListFixture();

beforeEach(() => {
	jest.clearAllMocks();

	mockUseLocalSearchParams.mockReturnValue({
		spaceId: mockSpaceId,
	});

	mockUseListSpaceMembers.mockReturnValue({
		spaceMembers: [],
		listMembers: mockListMembers,
		isLoading: false,
		error: null,
	});
});

describe("SpaceMembersList", () => {
	it("deve renderizar o título da lista de membros", async () => {
		await render(<SpaceMembersList />);

		expect(screen.getByText("Membros")).toBeTruthy();
	});

	it("deve buscar os membros utilizando o ID do espaço da rota", async () => {
		await render(<SpaceMembersList />);

		await waitFor(() => {
			expect(mockListMembers).toHaveBeenCalledWith(mockSpaceId);
		});
	});

	it("deve exibir mensagem quando ocorrer erro ao listar os membros", async () => {
		mockUseListSpaceMembers.mockReturnValue({
			spaceMembers: [],
			listMembers: mockListMembers,
			isLoading: false,
			error: "Erro ao listar membros do espaço.",
		});

		await render(<SpaceMembersList />);

		expect(
			screen.getByText("Erro ao listar membros do espaço.")
		).toBeTruthy();
	});

	it("deve apresentar estado de carregamento durante a busca dos membros", async () => {
		mockUseListSpaceMembers.mockReturnValue({
			spaceMembers: [],
			listMembers: mockListMembers,
			isLoading: true,
			error: null,
		});

		await render(<SpaceMembersList />);

		expect(
			screen.getByTestId("space-members-loading-spinner")
		).toBeOnTheScreen();

		expect(mockListMembers).toHaveBeenCalledWith(mockSpaceId);
	});

	it("deve renderizar os nomes dos membros do espaço", async () => {
		mockUseListSpaceMembers.mockReturnValue({
			spaceMembers: mockSpaceMembers,
			listMembers: mockListMembers,
			isLoading: false,
			error: null,
		});

		await render(<SpaceMembersList />);

		expect(screen.getByText("João Silva")).toBeTruthy();
		expect(screen.getByText("Ana Clara Souza")).toBeTruthy();
		expect(screen.getByText("Madonna")).toBeTruthy();
	});

	it("deve apresentar as iniciais corretas nos avatares dos membros", async () => {
		mockUseListSpaceMembers.mockReturnValue({
			spaceMembers: mockSpaceMembers,
			listMembers: mockListMembers,
			isLoading: false,
			error: null,
		});

		await render(<SpaceMembersList />);

		expect(screen.getByText("JS")).toBeTruthy();
		expect(screen.getByText("AS")).toBeTruthy();
		expect(screen.getByText("MA")).toBeTruthy();
	});
});
