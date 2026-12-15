import { act, fireEvent, render, waitFor } from "@testing-library/react-native";
import { Text } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { ActiveSpaceProvider } from "@/providers/ActiveSpaceProvider";
import { useAuth } from "@/shared/hooks/useAuth";
import { useActiveSpace } from "@/shared/hooks/useActiveSpace";
import { useState } from "react";
import { isSpaceMember } from "@/features/spaces/services/spaceMembersService";

jest.mock("@react-native-async-storage/async-storage", () =>
	require("@react-native-async-storage/async-storage/jest/async-storage-mock")
);

const mockUseAuth = jest.mocked(useAuth);
const mockIsSpaceMember = jest.mocked(isSpaceMember);

jest.mock("@/shared/hooks/useAuth", () => ({
	useAuth: jest.fn(),
}));

jest.mock("@/features/spaces/services/spaceMembersService", () => ({
	isSpaceMember: jest.fn(),
}));

const userId = "user-teste-123";
const spaceId = "space-teste-123";
const storageKey = `active_space_id_${userId}`;

function TestConsumer() {
	const {
		activeSpaceId,
		isLoading,
		error,
		setActiveSpace,
		clearActiveSpace,
	} = useActiveSpace();

	const [actionError, setActionError] = useState<string | null>(null);

	return (
		<>
			<Text testID="activeSpaceId">
				{activeSpaceId ?? "nenhum"}
			</Text>

			<Text testID="isLoading">
				{String(isLoading)}
			</Text>

			<Text testID="error">
				{error ?? "sem erro"}
			</Text>

			<Text
				testID="setActiveSpace"
				onPress={async () => {
					try {
						await setActiveSpace(spaceId);
					} catch (err) {
						setActionError(
							err instanceof Error ? err.message : "Erro inesperado."
						);
					}
				}}
			>
				Selecionar espaço
			</Text>

			<Text
				testID="clearActiveSpace"
				onPress={async () => {
					try {
						await clearActiveSpace();
					} catch (err) {
						setActionError(
							err instanceof Error ? err.message : "Erro inesperado."
						);
					}
				}}
			>
				Limpar espaço
			</Text>

			<Text testID="actionError">
				{actionError ?? "sem erro"}
			</Text>
		</>
	);
}

export const renderWithActiveSpace = async (ui: React.ReactElement) => {
	return await render(
		<ActiveSpaceProvider>
			{ui}
		</ActiveSpaceProvider>
	);
};

describe("ActiveSpaceProvider", () => {
	beforeEach(async () => {
		jest.clearAllMocks();
		await AsyncStorage.clear();

		mockUseAuth.mockReturnValue({
			user: { id: userId },
			isLoading: false,
		} as ReturnType<typeof useAuth>);
	});

	it("deve remover o espaço salvo quando o usuário não for mais membro", async () => {
		await AsyncStorage.setItem(storageKey, spaceId);

		mockIsSpaceMember.mockResolvedValue(false);
		const { getByTestId } = await renderWithActiveSpace(<TestConsumer /> );

		await waitFor(() => {
			expect(mockIsSpaceMember).toHaveBeenCalledWith(spaceId, userId);
			expect(AsyncStorage.removeItem).toHaveBeenCalledWith(storageKey);
			expect(getByTestId("activeSpaceId").props.children).toBe("nenhum");
			expect(getByTestId("isLoading").props.children).toBe("false");
		});
	});

	it("deve recuperar o espaço salvo quando o usuário ainda for membro", async () => {
		await AsyncStorage.setItem(storageKey, spaceId);

		mockIsSpaceMember.mockResolvedValue(true);
		const { getByTestId } = await renderWithActiveSpace(<TestConsumer /> );

		await waitFor(() => {
			expect(mockIsSpaceMember).toHaveBeenCalledWith(spaceId, userId);
			expect(getByTestId("activeSpaceId").props.children).toBe(spaceId);
			expect(getByTestId("isLoading").props.children).toBe("false");
		});

		expect(AsyncStorage.removeItem).not.toHaveBeenCalled();
	});


	it("deve manter o espaço ativo vazio quando não existir espaço salvo", async () => {
		mockIsSpaceMember.mockResolvedValue(true);
		const { getByTestId } = await renderWithActiveSpace(<TestConsumer /> );

		await waitFor(() => {
			expect(getByTestId("activeSpaceId").props.children).toBe("nenhum");
			expect(getByTestId("isLoading").props.children).toBe("false");
		});

		expect(mockIsSpaceMember).not.toHaveBeenCalled();
		expect(AsyncStorage.removeItem).not.toHaveBeenCalled();
	});


	it("deve exibir erro quando não conseguir validar o espaço salvo", async () => {
		await AsyncStorage.setItem(storageKey, spaceId);

		mockIsSpaceMember.mockRejectedValue(
			new Error("Erro ao consultar membros.")
		);
		const { getByTestId } = await renderWithActiveSpace(<TestConsumer /> );

		await waitFor(() => {
			expect(getByTestId("activeSpaceId").props.children).toBe("nenhum");
			expect(getByTestId("isLoading").props.children).toBe("false");
			expect(getByTestId("error").props.children).toBe("Erro ao consultar membros.");
		});
		expect(AsyncStorage.removeItem).not.toHaveBeenCalled();
		expect(mockIsSpaceMember).toHaveBeenCalledWith(spaceId, userId);
	});

	it("deve salvar e definir o espaço ativo quando selecionado", async () => {
		const { getByTestId } = await renderWithActiveSpace(<TestConsumer /> );

		await waitFor(() => {
			expect(getByTestId("isLoading").props.children).toBe("false");
		});

		await act(async () => {
			await fireEvent.press(getByTestId("setActiveSpace"));
		});

		await waitFor(() => {
			expect(AsyncStorage.setItem).toHaveBeenCalledWith(storageKey, spaceId);
			expect(getByTestId("activeSpaceId").props.children).toBe(spaceId);
		});
	});

	it("deve exibir erro quando não conseguir salvar o espaço ativo", async () => {
		jest.spyOn(AsyncStorage, "setItem")
			.mockRejectedValueOnce(new Error("Falha ao salvar espaço."));

		const { getByTestId } = await renderWithActiveSpace(<TestConsumer /> );

		await waitFor(() => {
			expect(getByTestId("isLoading").props.children).toBe("false");
		});

		await act(async () => {
			await fireEvent.press(getByTestId("setActiveSpace"));
		});

		await waitFor(() => {
			expect(getByTestId("error").props.children).toBe("Falha ao salvar espaço.");
			expect(getByTestId("activeSpaceId").props.children).toBe("nenhum");
		});
	});

	it("deve remover o espaço salvo e limpar o espaço ativo", async () => {
		await AsyncStorage.setItem(storageKey, spaceId);

		mockIsSpaceMember.mockResolvedValue(true);
		const { getByTestId } = await renderWithActiveSpace(<TestConsumer /> );

		await waitFor(() => {
			expect(getByTestId("activeSpaceId").props.children).toBe(spaceId);
		});

		await act(async () => {
			await fireEvent.press(getByTestId("clearActiveSpace"));
		});

		await waitFor(() => {
			expect(AsyncStorage.removeItem).toHaveBeenCalledWith(storageKey);
			expect(getByTestId("activeSpaceId").props.children).toBe("nenhum");
		});
	});

	it("deve exibir erro quando não conseguir limpar o espaço ativo", async () => {
		await AsyncStorage.setItem(storageKey, spaceId);

		mockIsSpaceMember.mockResolvedValue(true);

		jest.spyOn(AsyncStorage, "removeItem")
			.mockRejectedValueOnce(new Error("Falha ao limpar espaço."));

		const { getByTestId } = await renderWithActiveSpace(<TestConsumer />);

		await waitFor(() => {
			expect(getByTestId("activeSpaceId").props.children).toBe(spaceId);
		});

		await act(async () => {
			await fireEvent.press(getByTestId("clearActiveSpace"));
		});

		await waitFor(() => {
			expect(getByTestId("error").props.children).toBe("Falha ao limpar espaço.");
			expect(getByTestId("activeSpaceId").props.children).toBe(spaceId);
		});
	});

	it("deve manter o espaço vazio quando não houver usuário autenticado", async () => {
		mockUseAuth.mockReturnValue({
			user: null,
			isLoading: false,
		} as ReturnType<typeof useAuth>);

		const { getByTestId } = await renderWithActiveSpace(<TestConsumer />);

		await waitFor(() => {
			expect(getByTestId("activeSpaceId").props.children).toBe("nenhum");
			expect(getByTestId("isLoading").props.children).toBe("false");
		});

		expect(mockIsSpaceMember).not.toHaveBeenCalled();
		expect(AsyncStorage.getItem).not.toHaveBeenCalled();
	});

	it("deve aguardar a autenticação antes de recuperar o espaço", async () => {
		mockUseAuth.mockReturnValue({
			user: null,
			isLoading: true,
		} as ReturnType<typeof useAuth>);

		const { getByTestId } = await renderWithActiveSpace(<TestConsumer />);

		expect(getByTestId("isLoading").props.children).toBe("true");

		expect(AsyncStorage.getItem).not.toHaveBeenCalled();
		expect(mockIsSpaceMember).not.toHaveBeenCalled();
	});

	it("deve lançar erro ao tentar selecionar um espaço sem usuário autenticado", async () => {
		mockUseAuth.mockReturnValue({
			user: null,
			isLoading: false,
		} as ReturnType<typeof useAuth>);

		const { getByTestId } = await renderWithActiveSpace(<TestConsumer />);

		await waitFor(() => {
			expect(getByTestId("isLoading").props.children).toBe("false");
		});

		await act(async () => {
			await fireEvent.press(getByTestId("setActiveSpace"));
		});

		await waitFor(() => {
			expect(getByTestId("actionError").props.children).toBe("Usuário não autenticado.");
		});

		expect(AsyncStorage.setItem).not.toHaveBeenCalled();
	});

	it("deve lançar erro ao tentar limpar o espaço sem usuário autenticado", async () => {
		mockUseAuth.mockReturnValue({
			user: null,
			isLoading: false,
		} as ReturnType<typeof useAuth>);

		const { getByTestId } = await renderWithActiveSpace(<TestConsumer />);

		await waitFor(() => {
			expect(getByTestId("isLoading").props.children).toBe("false");
		});

		await act(async () => {
			await fireEvent.press(getByTestId("clearActiveSpace"));
		});

		await waitFor(() => {
			expect(getByTestId("actionError").props.children).toBe("Usuário não autenticado.");
		});

		expect(AsyncStorage.removeItem).not.toHaveBeenCalled();
	});

	it("deve apresentar mensagem genérica quando ocorrer um erro desconhecido ao salvar", async () => {
		jest.spyOn(AsyncStorage, "setItem")
			.mockRejectedValueOnce("erro desconhecido");

		const { getByTestId } = await renderWithActiveSpace(<TestConsumer />);

		await waitFor(() => {
			expect(getByTestId("isLoading").props.children).toBe("false");
		});

		await act(async () => {
			await fireEvent.press(getByTestId("setActiveSpace"));
		});

		await waitFor(() => {
			expect(getByTestId("error").props.children).toBe("Não foi possível alterar o espaço ativo.");
			expect(getByTestId("activeSpaceId").props.children).toBe("nenhum");
		});
	});

	it("deve apresentar mensagem genérica quando ocorrer um erro desconhecido ao limpar", async () => {
		await AsyncStorage.setItem(storageKey, spaceId);

		mockIsSpaceMember.mockResolvedValue(true);

		jest.spyOn(AsyncStorage, "removeItem")
			.mockRejectedValueOnce("erro desconhecido");

		const { getByTestId } = await renderWithActiveSpace(<TestConsumer />);

		await waitFor(() => {
			expect(getByTestId("activeSpaceId").props.children).toBe(spaceId);
		});

		await act(async () => {
			await fireEvent.press(getByTestId("clearActiveSpace"));
		});

		await waitFor(() => {
			expect(getByTestId("error").props.children).toBe("Não foi possível limpar o espaço ativo.");
			expect(getByTestId("activeSpaceId").props.children).toBe(spaceId);
		});
	});

	it("deve apresentar mensagem genérica quando ocorrer erro desconhecido ao recuperar o espaço", async () => {
		await AsyncStorage.setItem(storageKey, spaceId);

		mockIsSpaceMember.mockRejectedValue("erro desconhecido");

		const { getByTestId } = await renderWithActiveSpace(<TestConsumer />);

		await waitFor(() => {
			expect(getByTestId("error").props.children).toBe("Não foi possível recuperar o espaço ativo.");
			expect(getByTestId("activeSpaceId").props.children).toBe("nenhum");
			expect(getByTestId("isLoading").props.children).toBe("false");
		});

		expect(AsyncStorage.removeItem).not.toHaveBeenCalled();
	});
});