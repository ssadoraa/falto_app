import { ActiveSpaceContext } from "@/providers/ActiveSpaceProvider";
import { useContext } from "react";

export function useActiveSpace() {
	const context = useContext(ActiveSpaceContext);

	if (!context) throw new Error("useActiveSpace deve ser utilizado dentro de ActiveSpaceProvider");

	return context;
}