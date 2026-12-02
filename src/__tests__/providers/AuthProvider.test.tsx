
import React from "react";
import { Text, Pressable } from "react-native";
import { render, waitFor, act, fireEvent } from "@testing-library/react-native";
import { AuthContext, AuthProvider } from "@/providers/AuthProvider";
import { supabase } from "@/services/supabase";
import { signOut } from "@/features/auth/services/authService";
import type { AuthChangeEvent, Session } from "@supabase/supabase-js";

jest.mock("@/services/supabase", () => ({
	supabase: {
		auth: {
			onAuthStateChange: jest.fn(),
		},
	},
}));

jest.mock("@/features/auth/services/authService", () => ({
	signOut: jest.fn(),
}));

// Componente auxiliar para acessar o contexto
function AuthConsumer() {
	const context = React.useContext(AuthContext);

	return (
		<Text testID="auth-state">
			{JSON.stringify({
				user: context?.user?.id ?? null,
				session: context?.session?.access_token ?? null,
				isLoading: context?.isLoading,
				isAuthenticated: context?.isAuthenticated,
			})}
		</Text>
	);
}

describe("AuthProvider", () => {
	let authCallback: (
		event: AuthChangeEvent,
		session: Session | null
	) => void;

	const mockUnsubscribe = jest.fn();

	beforeEach(() => {
		jest.clearAllMocks();

		(supabase.auth.onAuthStateChange as jest.Mock).mockImplementation(
			(callback) => {
				authCallback = callback;

				return {
					data: {
						subscription: {
							unsubscribe: mockUnsubscribe,
						},
					},
				};
			}
		);
	});

	it("deve iniciar com os estados padrões", async () => {
		const { getByTestId } = await render(
			<AuthProvider>
				<AuthConsumer />
			</AuthProvider>
		);

		expect(JSON.parse(getByTestId("auth-state").props.children)).toEqual({
			user: null,
			session: null,
			isLoading: true,
			isAuthenticated: false,
		});
	});

	it("deve finalizar o carregamento ao receber INITIAL_SESSION", async () => {
		const { getByTestId } = await render(
			<AuthProvider>
				<AuthConsumer />
			</AuthProvider>
		);

		await act(async () => {
			authCallback("INITIAL_SESSION", null);
		});

		await waitFor(() => {
			expect(JSON.parse(getByTestId("auth-state").props.children))
				.toEqual({
					user: null,
					session: null,
					isLoading: false,
					isAuthenticated: false,
				});
		});
	});

	it("deve atualizar usuário e sessão quando houver login", async () => {
		const mockUser = {
			id: "user-test-123",
		} as Session["user"];

		const mockSession = {
			access_token: "token-teste",
			user: mockUser,
		} as Session;

		const { getByTestId } = await render(
			<AuthProvider>
				<AuthConsumer />
			</AuthProvider>
		);

		await act(async () => {
			authCallback("SIGNED_IN", mockSession);
		});

		await waitFor(() => {
			expect(JSON.parse(getByTestId("auth-state").props.children))
				.toEqual({
					user: "user-test-123",
					session: "token-teste",
					isLoading: true,
					isAuthenticated: true,
				});
		});
	});

	it("deve limpar usuário e sessão quando houver logout", async () => {
		const { getByTestId } = await render(
			<AuthProvider>
				<AuthConsumer />
			</AuthProvider>
		);

		await act(async () => {
			authCallback("SIGNED_OUT", null);
		});

		await waitFor(() => {
			expect(JSON.parse(getByTestId("auth-state").props.children))
				.toEqual({
					user: null,
					session: null,
					isLoading: true,
					isAuthenticated: false,
				});
		});
	});

	it("deve cancelar a inscrição ao desmontar o Provider", async () => {
		const { unmount } = await render(
			<AuthProvider>
				<AuthConsumer />
			</AuthProvider>
		);

		await unmount();

		expect(mockUnsubscribe).toHaveBeenCalledTimes(1);
	});

	it("deve chamar o serviço signOut ao executar signOut do contexto", async () => {
		const { getByTestId } = await render(
			<AuthProvider>
				<AuthConsumer />
				<SignOutConsumer />
			</AuthProvider>
		);

		await fireEvent.press(getByTestId("sign-out"));

		expect(signOut).toHaveBeenCalledTimes(1);
	});
});

// Componente auxiliar para testar o signOut do contexto
function SignOutConsumer() {
	const context = React.useContext(AuthContext);

	return (
		<Pressable
			testID="sign-out"
			onPress={() => context?.signOut()}
		>
			<Text>Sair</Text>
		</Pressable>
	);
}