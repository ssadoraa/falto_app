import { LoginFormData } from "@/features/auth/schemas/loginSchema";
import type { RegisterFormData } from "@/features/auth/schemas/registerSchema";
import { Session, User } from "@supabase/supabase-js";

export function registerFixture(overrides: Partial<RegisterFormData> = {}): RegisterFormData {
	return {
		full_name: "Nome de Teste",
		email: "emailteste@mail.com",
		password: "senhatest12",
		confirmPassword: "senhatest12",
		...overrides,
	};
}

export function loginFixture(overrides: Partial<LoginFormData> = {}): LoginFormData {
	return {
		email: "emailteste@mail.com",
		password: "senhatest12",
		...overrides,
	};
}

export function userFixture(): User {
    return {
        id: "user-test-123",
        email: "emailteste@mail.com",
    } as User;
}

export function sessionFixture(user: User = userFixture()): Session {
    return {
        access_token: "token-teste",
        token_type: "bearer",
        user
    } as Session;
}