import { loginFixture } from "@/__tests__/fixtures/authFixtures";
import { ForgotPasswordForm } from "@/features/auth/components/ForgotPasswordForm";
import { useForgotPassword } from "@/features/auth/hooks/useForgotPassword";
import { fireEvent, render, screen } from "@testing-library/react-native";

const mockForgotPassword = jest.fn();
const mockBack = jest.fn();
const mockCanGoBack = jest.fn();

jest.mock('@/features/auth/hooks/useForgotPassword', () => ({
	useForgotPassword: jest.fn()
}));

jest.mock('expo-router', () => ({
    useRouter: () => ({
        canGoBack: mockCanGoBack,
        back: mockBack,
    }),
}));


beforeEach(() => {
	jest.clearAllMocks();
	jest.mocked(useForgotPassword).mockReturnValue({
		forgotPassword: mockForgotPassword,
		isLoading: false,
		error: null,
	});
});

describe('ForgotPasswordForm', () => {
	it('deve renderizar o campo de email vazio e o botão', async () => {
		await render(<ForgotPasswordForm />);

		expect(screen.getByLabelText('E-mail').props.value).toBe('');
		expect(screen.getByText('Enviar link')).toBeTruthy();
	});
	
	it('deve exibir erro quando o email for inválido', async () => {
		await render(<ForgotPasswordForm />);

		await fireEvent.changeText(screen.getByLabelText('E-mail'), 'email-invalido');
		await fireEvent.press(screen.getByText('Enviar link'));

		expect(await screen.findByText('Informe um e-mail válido.')).toBeTruthy();
		expect(mockForgotPassword).not.toHaveBeenCalled();
	});

	it('deve chamar forgotPassword com o email preenchido', async () => {
		await render(<ForgotPasswordForm />);

		const mockData = loginFixture().email;
	
		await fireEvent.changeText(screen.getByLabelText('E-mail'), mockData);
		await fireEvent.press(screen.getByText('Enviar link'));
	
		expect(mockForgotPassword).toHaveBeenLastCalledWith(mockData);
	});

	it ('deve exibir mensagem de sucesso quando o envio do link for realizado', async () => {
		jest.mocked(mockForgotPassword).mockResolvedValueOnce(true);
		await render(<ForgotPasswordForm />);

		const mockData = loginFixture().email;

		await fireEvent.changeText(screen.getByLabelText('E-mail'), mockData);
		await fireEvent.press(screen.getByText('Enviar link'));

		expect(await screen.findByText('Link de recuperação enviado!')).toBeTruthy();
		expect(await screen.findByText('Verifique sua caixa de entrada e a pasta de spam para continuar.')).toBeTruthy();
	})

	it('deve voltar para a tela anterior ao clicar no ícone de seta', async () => {
		mockCanGoBack.mockReturnValue(true);

		await render(<ForgotPasswordForm />);

		await fireEvent.press(screen.getByLabelText('Voltar'));

		expect(mockCanGoBack).toHaveBeenCalled();
		expect(mockBack).toHaveBeenCalledTimes(1);
	});

	it('não deve voltar quando não existir tela anterior', async () => {
		mockCanGoBack.mockReturnValue(false);

		await render(<ForgotPasswordForm />);

		await fireEvent.press(screen.getByLabelText('Voltar'));

		expect(mockBack).not.toHaveBeenCalled();
	});

	it ('deve exibir mensagem quando ocorrer erro no envio do link', async () => {
		jest.mocked(useForgotPassword).mockReturnValue({
			forgotPassword: mockForgotPassword,
			isLoading: false,
			error: 'Email inválido.'
		});
		
		await render(<ForgotPasswordForm />);
		
		expect(screen.getByText('Email inválido.')).toBeTruthy();
	})

	it ('deve apresentar estado de carregamento durante o envio do link', async () => {
		jest.mocked(useForgotPassword).mockReturnValue({
			forgotPassword: mockForgotPassword,
			isLoading: true,
			error: null
		});
		
		await render(<ForgotPasswordForm />);
		
		expect(screen.getByRole('button', { name: "Enviar link"})).toBeBusy();
		expect(screen.getByRole('button', { name: "Enviar link"})).toBeDisabled();
	});
});