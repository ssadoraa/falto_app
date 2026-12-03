import { loginFixture } from "@/__tests__/fixtures/authFixtures";
import { LoginForm } from "@/features/auth/components/LoginForm";
import { useLogin } from "@/features/auth/hooks/useLogin";
import { fireEvent, render, screen } from "@testing-library/react-native";

const mockLogin = jest.fn();

jest.mock('@/features/auth/hooks/useLogin', () => ({
	useLogin: jest.fn()
}));

beforeEach(() => {
	jest.clearAllMocks();
	jest.mocked(useLogin).mockReturnValue({
		login: mockLogin,
		isLoading: false,
		error: null,
	});
});


describe('LoginForm', () => {
	it('deve renderizar os campos vazios e o botão', async () => {
		await render(<LoginForm />);

		expect(screen.getByLabelText('Email').props.value).toBe('');
		expect(screen.getByLabelText('Senha').props.value).toBe('');
		expect(screen.getByText('Entrar')).toBeTruthy();
	});
	
	it('deve exibir erro quando o email for inválido', async () => {
		await render(<LoginForm />);

		await fireEvent.changeText(screen.getByLabelText('Email'), 'email-invalido');
		await fireEvent.press(screen.getByText('Entrar'));

		expect(await screen.findByText('E-mail inválido.')).toBeTruthy();
		expect(mockLogin).not.toHaveBeenCalled();
	});
	
	it('deve exibir erro quando a senha for inválida', async () => {
		await render(<LoginForm />);
	
		await fireEvent.changeText(screen.getByLabelText('Senha'), '');
		await fireEvent.press(screen.getByText('Entrar'));
	
		expect(await screen.findByText('A senha é obrigatória.')).toBeTruthy();
		expect(mockLogin).not.toHaveBeenCalled();
	});

	it('deve chamar login com os dados preenchidos', async () => {
		await render(<LoginForm />);

		const mockData = loginFixture();
	
		await fireEvent.changeText(screen.getByLabelText('Email'), mockData.email);
		await fireEvent.changeText(screen.getByLabelText('Senha'), mockData.password);
		await fireEvent.press(screen.getByText('Entrar'));
	
		expect(mockLogin).toHaveBeenLastCalledWith({
			email: mockData.email,
			password: mockData.password
		});
	});

	it ('deve exibir mensagem quando ocorrer erro na autenticação', async () => {
		jest.mocked(useLogin).mockReturnValue({
			login: mockLogin,
			isLoading: false,
			error: 'Email ou senha inválidos.'
		});
		
		await render(<LoginForm />);
		
		expect(screen.getByText('Email ou senha inválidos.')).toBeTruthy();
	})

	it ('deve apresentar estado de carregamento durante o login', async () => {
		jest.mocked(useLogin).mockReturnValue({
			login: mockLogin,
			isLoading: true,
			error: null
		});
		
		await render(<LoginForm />);
		
		expect(screen.getByRole('button')).toBeBusy();
		expect(screen.getByRole('button')).toBeDisabled();
	});
});