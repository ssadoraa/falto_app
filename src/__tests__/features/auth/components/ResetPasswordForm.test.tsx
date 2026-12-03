import { registerFixture } from "@/__tests__/fixtures/authFixtures";
import { ResetPasswordForm } from "@/features/auth/components/ResetPasswordForm";
import { useResetPassword } from "@/features/auth/hooks/useResetPassword";
import { fireEvent, render, screen } from "@testing-library/react-native";

const mockResetPassword = jest.fn();
const mockOnSuccess = jest.fn();

jest.mock('@/features/auth/hooks/useResetPassword', () => ({
	useResetPassword: jest.fn()
}));

beforeEach(() => {
	jest.clearAllMocks();
	jest.mocked(useResetPassword).mockReturnValue({
		resetPassword: mockResetPassword,
		isLoading: false,
		error: null,
	});
});


describe('ResetPasswordForm', () => {
	it('deve renderizar os campos vazios e o botão', async () => {
		await render(<ResetPasswordForm onSuccess={mockOnSuccess} />);

		expect(screen.getByLabelText('Nova Senha').props.value).toBe('');
		expect(screen.getByLabelText('Confirme a senha').props.value).toBe('');
		expect(screen.getByText('Redefinir senha')).toBeTruthy();
	});
	
	it('deve exibir erro quando a senha for inválida', async () => {
		await render(<ResetPasswordForm onSuccess={mockOnSuccess} />);
	
		await fireEvent.changeText(screen.getByLabelText('Nova Senha'), '123');
		await fireEvent.press(screen.getByText('Redefinir senha'));
	
		expect(await screen.findByText('A senha deve ter ao menos 6 caracteres.')).toBeTruthy();
		expect(mockResetPassword).not.toHaveBeenCalled();
	});

	it('deve exibir erro quando a confirmação de senha for diferente da senha', async () => {
		await render(<ResetPasswordForm onSuccess={mockOnSuccess} />);
	
		await fireEvent.changeText(screen.getByLabelText('Nova Senha'), '123456');
		await fireEvent.changeText(screen.getByLabelText('Confirme a senha'), '1234567');
		await fireEvent.press(screen.getByText('Redefinir senha'));
	
		expect(await screen.findByText('As senhas precisam ser iguais.')).toBeTruthy();
		expect(mockResetPassword).not.toHaveBeenCalled();
	});

	it('deve chamar resetPassword com a senha preenchida', async () => {
		await render(<ResetPasswordForm onSuccess={mockOnSuccess} />);

		const mockData = registerFixture();
	
		await fireEvent.changeText(screen.getByLabelText('Nova Senha'), mockData.password);
		await fireEvent.changeText(screen.getByLabelText('Confirme a senha'), mockData.confirmPassword);
		await fireEvent.press(screen.getByText('Redefinir senha'));
	
		expect(mockResetPassword).toHaveBeenLastCalledWith(mockData.password);
	});

	it ('deve chamar onSuccess quando a redefinição for realizada com sucesso', async () => {
			jest.mocked(mockResetPassword).mockResolvedValueOnce(true);
			await render(<ResetPasswordForm onSuccess={mockOnSuccess} />);
	
			const mockData = registerFixture();
	
			await fireEvent.changeText(screen.getByLabelText('Nova Senha'), mockData.password);
			await fireEvent.changeText(screen.getByLabelText('Confirme a senha'), mockData.confirmPassword);
			await fireEvent.press(screen.getByText('Redefinir senha'));
	
			expect(mockOnSuccess).toHaveBeenCalledTimes(1);
		})

	it ('não deve chamar onSuccess quando a redefinição falhar', async () => {
		jest.mocked(mockResetPassword).mockResolvedValueOnce(false);
		jest.mocked(useResetPassword).mockReturnValue({
			resetPassword: mockResetPassword,
			isLoading: false,
			error: 'Erro ao redefinir senha.'
		});
		
		await render(<ResetPasswordForm onSuccess={mockOnSuccess} />);
		
		expect(mockOnSuccess).not.toHaveBeenCalled();
		expect(screen.getByText('Erro ao redefinir senha.')).toBeTruthy();
	})

	it ('deve apresentar estado de carregamento durante a redefinição', async () => {
		jest.mocked(useResetPassword).mockReturnValue({
			resetPassword: mockResetPassword,
			isLoading: true,
			error: null
		});
		
		await render(<ResetPasswordForm onSuccess={mockOnSuccess} />);
		
		expect(screen.getByRole('button')).toBeBusy();
		expect(screen.getByRole('button')).toBeDisabled();
	});
});