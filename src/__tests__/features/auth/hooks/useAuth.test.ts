import React from "react";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { renderHook } from "@testing-library/react-native";
import { AuthContext } from "@/providers/AuthProvider";
import type { AuthContextData } from "@/features/auth/types/authTypes";

jest.mock("@/services/supabase", () => ({
    supabase: {
        auth: {
            onAuthStateChange: jest.fn(),
        },
    },
}));

describe("useAuth", () => {
	it("deve lançar erro quando utilizado fora do AuthProvider", async () => {
		await expect(
			renderHook(() => useAuth())
		).rejects.toThrow(
			"useAuth deve ser utilizado dentro de AuthProvider"
		);
	});

	it("deve retornar o contexto quando utilizado dentro do AuthProvider", async () => {
		const mockContext: AuthContextData = {
			user: null,
			session: null,
			isLoading: false,
			isAuthenticated: false,
			signOut: jest.fn(),
		};

		const wrapper = ({ children }: { children: React.ReactNode }) =>
			React.createElement(
				AuthContext.Provider,
				{ value: mockContext },
				children
			);

		const { result } = await renderHook(() => useAuth(), { wrapper });

		expect(result.current).toEqual(mockContext);
	});
});