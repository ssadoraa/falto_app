import { AuthContext } from "@/providers/AuthProvider";
import { useContext } from "react";

export function useAuth() {
    
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth deve ser utilizado dentro de AuthProvider");
    }

    return context;
}