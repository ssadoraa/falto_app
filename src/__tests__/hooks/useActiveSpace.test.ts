import React from "react";
import { useActiveSpace } from "@/shared/hooks/useActiveSpace";
import { renderHook } from "@testing-library/react-native";
import { ActiveSpaceContext, type ActiveSpaceContextData } from "@/providers/ActiveSpaceProvider";

jest.mock("@/services/supabase", () => ({
    supabase: {
        auth: {
            onAuthStateChange: jest.fn(),
        },
    },
}));

describe("useActiveSpace", () => {
	it("deve lançar erro quando utilizado fora do ActiveSpaceProvider", async () => {
		await expect(
			renderHook(() => useActiveSpace())
		).rejects.toThrow(
			"useActiveSpace deve ser utilizado dentro de ActiveSpaceProvider"
		);
	});

	it("deve retornar o contexto quando utilizado dentro do ActiveSpaceProvider", async () => {
		const mockContext: ActiveSpaceContextData = {
			activeSpaceId: null,
			isLoading: false,
			error: null,
			setActiveSpace: jest.fn(),
			clearActiveSpace: jest.fn(),
		};

		const wrapper = ({ children }: { children: React.ReactNode }) =>
			React.createElement(
				ActiveSpaceContext.Provider,
				{ value: mockContext },
				children
			);

		const { result } = await renderHook(() => useActiveSpace(), { wrapper });

		expect(result.current).toEqual(mockContext);
	});
});