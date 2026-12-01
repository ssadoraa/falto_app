import type { Session, User } from "@supabase/supabase-js";
import type { RegisterFormData } from "@/features/auth/schemas/registerSchema";
import type { LoginFormData } from "@/features/auth/schemas/loginSchema";

export type LoginCredentials = LoginFormData;

export type RegisterCredentials = Omit<RegisterFormData, "confirmPassword">;

export type AuthContextData = {
	user: User | null;
	session: Session | null;
	isLoading: boolean;
	isAuthenticated: boolean;
	signOut: () => Promise<void>;
}