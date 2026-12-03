import { supabase } from "@/services/supabase";
import { signUp, signIn, signOut } from "@/features/auth/services/authService";
import { AuthError } from "@supabase/supabase-js";
import { loginFixture, registerFixture, sessionFixture, userFixture } from "../../../fixtures/authFixtures";

jest.mock("@/services/supabase", () => ({
	supabase: {
		auth: {
			signUp: jest.fn(),
			signInWithPassword: jest.fn(),
			signOut: jest.fn()
		}
	}
}));

beforeEach(() => {
    jest.clearAllMocks();
});

describe("signUp", () => {
	it("deve realizar o cadastro com sucesso", async () => {
		const mockData = {
			user: null,
			session: null
		};

		jest.mocked(supabase.auth.signUp).mockResolvedValue({
			data: mockData,
			error: null
		});

		const result = await signUp(registerFixture());
		expect(result).toEqual(mockData);
		expect(supabase.auth.signUp).toHaveBeenCalledWith({
			"email": "emailteste@mail.com",
			"password": "senhatest12",
			"options": {
				"data": {
					"full_name": "Nome de Teste"
				}
			}
		});
	});
	
	it("deve lançar erro quando o cadastro falhar", async () => {
		const mockError = new AuthError("Erro ao cadastrar usuário", 400, "signup_error");

		jest.mocked(supabase.auth.signUp).mockResolvedValue({
			data: {
				user: null,
				session: null
			},
			error: mockError
		});

		await expect(signUp(registerFixture())).rejects.toThrow("Erro ao cadastrar usuário");
	});
});

describe("signIn", () => {

	const mockUser = userFixture();
	const mockSession = sessionFixture(mockUser);
	const mockData = {
		user: mockUser,
		session: mockSession
	}

	it("deve realizar o login com sucesso", async () => {
		jest.mocked(supabase.auth.signInWithPassword).mockResolvedValue({
			data: mockData,
			error: null
		});

		const result = await signIn(loginFixture());
		expect(result).toEqual(mockData);
		expect(supabase.auth.signInWithPassword).toHaveBeenCalledWith({
			"email": "emailteste@mail.com",
			"password": "senhatest12",
		});
	});
	
	it("deve lançar erro quando o login falhar", async () => {
		const mockError = new AuthError("Erro ao logar usuário", 400, "signin_error");

		jest.mocked(supabase.auth.signInWithPassword).mockResolvedValue({
			data: {
				user: null,
				session: null
			},
			error: mockError
		});

		await expect(signIn(loginFixture())).rejects.toThrow("Erro ao logar usuário");
	});
});

describe("signOut", () => {
	it("deve realizar o logout com sucesso", async () => {
		jest.mocked(supabase.auth.signOut).mockResolvedValue({
			error: null
		});

		const result = await signOut();
		expect(result).toBeUndefined();
		expect(supabase.auth.signOut).toHaveBeenCalledTimes(1);
	});
	
	it("deve lançar erro quando o logout falhar", async () => {
		const mockError = new AuthError("Erro no logout do usuário", 400, "signout_error");

		jest.mocked(supabase.auth.signOut).mockResolvedValue({
			error: mockError
		});

		await expect(signOut()).rejects.toThrow("Erro no logout do usuário");
	});
});