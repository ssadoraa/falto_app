import { registerFixture } from "@/__tests__/fixtures/authFixtures";
import { RegisterForm } from "@/features/auth/components/RegisterForm";
import { useRegister } from "@/features/auth/hooks/useRegister";
import { fireEvent, render, screen } from "@testing-library/react-native";

const mockRegister = jest.fn();
const mockPush = jest.fn();

jest.mock('@/features/auth/hooks/useRegister', () => ({
	useRegister: jest.fn()
}));

jest.mock('expo-router', () => ({
	useRouter: () => ({
		push: mockPush,
	}),
}));


beforeEach(() => {
	jest.clearAllMocks();
	jest.mocked(useRegister).mockReturnValue({
		register: mockRegister,
		isLoading: false,
		error: null,
	});
});


describe('RegisterForm', () => {
	it('deve renderizar os campos vazios e o botão', async () => {
		await render(<RegisterForm />);

		expect(screen.getByLabelText('Nome Completo').props.value).toBe('');
		expect(screen.getByLabelText('E-mail').props.value).toBe('');
		expect(screen.getByLabelText('Senha').props.value).toBe('');
		expect(screen.getByLabelText('Confirmar Senha').props.value).toBe('');
		expect(screen.getByText('Criar conta')).toBeTruthy();
	});
	
	it('deve exibir erro quando o nome for inválido', async () => {
		await render(<RegisterForm />);

		await fireEvent.changeText(screen.getByLabelText('Nome Completo'), 'No');
		await fireEvent.press(screen.getByText('Criar conta'));

		expect(await screen.findByText('O nome deve ter ao menos 3 caracteres.')).toBeTruthy();
		expect(mockRegister).not.toHaveBeenCalled();
	});

	it('deve exibir erro quando o email for inválido', async () => {
		await render(<RegisterForm />);

		await fireEvent.changeText(screen.getByLabelText('E-mail'), 'email-invalido');
		await fireEvent.press(screen.getByText('Criar conta'));

		expect(await screen.findByText('E-mail inválido.')).toBeTruthy();
		expect(mockRegister).not.toHaveBeenCalled();
	});
	
	it('deve exibir erro quando a senha for inválida', async () => {
		await render(<RegisterForm />);
	
		await fireEvent.changeText(screen.getByLabelText('Senha'), '123');
		await fireEvent.press(screen.getByText('Criar conta'));
	
		expect(await screen.findByText('A senha deve ter ao menos 6 caracteres.')).toBeTruthy();
		expect(mockRegister).not.toHaveBeenCalled();
	});

	it('deve exibir erro quando a confirmação de senha for diferente da senha', async () => {
		await render(<RegisterForm />);
	
		await fireEvent.changeText(screen.getByLabelText('Senha'), '123456');
		await fireEvent.changeText(screen.getByLabelText('Confirmar Senha'), '1234567');
		await fireEvent.press(screen.getByText('Criar conta'));
	
		expect(await screen.findByText('As senhas precisam ser iguais.')).toBeTruthy();
		expect(mockRegister).not.toHaveBeenCalled();
	});

	it('deve chamar register com os dados preenchidos', async () => {
		await render(<RegisterForm />);

		const mockData = registerFixture();
	
		await fireEvent.changeText(screen.getByLabelText('Nome Completo'), mockData.full_name);
		await fireEvent.changeText(screen.getByLabelText('E-mail'), mockData.email);
		await fireEvent.changeText(screen.getByLabelText('Senha'), mockData.password);
		await fireEvent.changeText(screen.getByLabelText('Confirmar Senha'), mockData.confirmPassword);
		await fireEvent.press(screen.getByText('Criar conta'));
	
		expect(mockRegister).toHaveBeenLastCalledWith({
			full_name: mockData.full_name,
			email: mockData.email,
			password: mockData.password,
			confirmPassword: mockData.confirmPassword
		});
	});

	it('deve redirecionar para login ao clicar em "Entrar', async () => {
			await render(<RegisterForm />);
	
			await fireEvent.press(screen.getByText('Entrar'));
	
			expect(mockPush).toHaveBeenCalledTimes(1);
			expect(mockPush).toHaveBeenCalledWith('/login');
		});

	it ('deve exibir mensagem quando ocorrer erro no cadastro', async () => {
		jest.mocked(useRegister).mockReturnValue({
			register: mockRegister,
			isLoading: false,
			error: 'Este e-mail já está em uso.'
		});
		
		await render(<RegisterForm />);
		
		expect(screen.getByText('Este e-mail já está em uso.')).toBeTruthy();
	})

	it ('deve apresentar estado de carregamento durante o cadastro', async () => {
		jest.mocked(useRegister).mockReturnValue({
			register: mockRegister,
			isLoading: true,
			error: null
		});
		
		await render(<RegisterForm />);
		
		expect(screen.getByRole('button')).toBeBusy();
		expect(screen.getByRole('button')).toBeDisabled();
	});
});