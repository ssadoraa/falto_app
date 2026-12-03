import { loginFixture } from "@/__tests__/fixtures/authFixtures";
import { ForgotPasswordForm } from "@/features/auth/components/ForgotPasswordForm";
import { useForgotPassword } from "@/features/auth/hooks/useForgotPassword";
import { fireEvent, render, screen } from "@testing-library/react-native";

const mockForgotPassword = jest.fn();

jest.mock('@/features/auth/hooks/useForgotPassword', () => ({
	useForgotPassword: jest.fn()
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

		expect(screen.getByLabelText('Email').props.value).toBe('');
		expect(screen.getByText('Enviar link')).toBeTruthy();
	});
	
	it('deve exibir erro quando o email for inválido', async () => {
		await render(<ForgotPasswordForm />);

		await fireEvent.changeText(screen.getByLabelText('Email'), 'email-invalido');
		await fireEvent.press(screen.getByText('Enviar link'));

		expect(await screen.findByText('Informe um e-mail válido.')).toBeTruthy();
		expect(mockForgotPassword).not.toHaveBeenCalled();
	});

	it('deve chamar forgotPassword com o email preenchido', async () => {
		await render(<ForgotPasswordForm />);

		const mockData = loginFixture().email;
	
		await fireEvent.changeText(screen.getByLabelText('Email'), mockData);
		await fireEvent.press(screen.getByText('Enviar link'));
	
		expect(mockForgotPassword).toHaveBeenLastCalledWith(mockData);
	});

	it ('deve exibir mensagem de sucesso quando o envio do link for realizado', async () => {
		jest.mocked(mockForgotPassword).mockResolvedValueOnce(true);
		await render(<ForgotPasswordForm />);

		const mockData = loginFixture().email;

		await fireEvent.changeText(screen.getByLabelText('Email'), mockData);
		await fireEvent.press(screen.getByText('Enviar link'));

		expect(await screen.findByText('Link de recuperação enviado! Verifique seu e-mail.')).toBeTruthy();
	})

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
		
		expect(screen.getByRole('button')).toBeBusy();
		expect(screen.getByRole('button')).toBeDisabled();
	});
});