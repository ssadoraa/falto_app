import { useJoinSpace } from "@/features/spaces/hooks/useJoinSpace";
import { fireEvent, render, screen } from "@testing-library/react-native";
import { InviteCodeForm } from "@/features/spaces/components/InviteCodeForm";
import { spaceFixture } from "@/__tests__/fixtures/spacesFixture";

const mockJoinSpace = jest.fn();
const mockOnSuccess = jest.fn();

jest.mock('@/features/spaces/hooks/useJoinSpace', () => ({
	useJoinSpace: jest.fn(),
}));

beforeEach(() => {
	jest.clearAllMocks();
	mockJoinSpace.mockReset();

	jest.mocked(useJoinSpace).mockReturnValue({
		join: mockJoinSpace,
		isLoading: false,
		error: null,
	});
});

describe('InviteCodeForm', () => {
	const mockData = spaceFixture();

	it('deve renderizar o formulário corretamente', async () => {
		await render(<InviteCodeForm onSuccess={mockJoinSpace} />);

		expect(screen.getByText('Entre em um espaço')).toBeTruthy();
		expect(screen.getByLabelText('Já tem um convite?').props.value).toBe('');
		expect(screen.getByText('Entrar')).toBeTruthy();
	});
	
	it('deve apresentar erro quando o código informado for inválido na validação', async () => {
		await render(<InviteCodeForm onSuccess={mockJoinSpace} />);

		await fireEvent.changeText(screen.getByLabelText('Já tem um convite?'), '');
		await fireEvent.press(screen.getByText('Entrar'));

		expect(await screen.findByText('O convite deve ter 8 caracteres, incluindo o -')).toBeTruthy();
		expect(mockJoinSpace).not.toHaveBeenCalled();
	});

	it('deve chamar join com o código informado', async () => {
		await render(<InviteCodeForm onSuccess={mockJoinSpace} />);
	
		await fireEvent.changeText(screen.getByLabelText('Já tem um convite?'), mockData.invite_code);
		await fireEvent.press(screen.getByText('Entrar'));
		
		expect(mockJoinSpace).toHaveBeenCalledTimes(1);
		expect(mockJoinSpace).toHaveBeenLastCalledWith(mockData.invite_code);
	});

	it('deve chamar onSuccess com o ID retornado quando a entrada for bem-sucedida', async () => {
		mockJoinSpace.mockResolvedValue(mockData.id);

		jest.mocked(useJoinSpace).mockReturnValue({
			join: mockJoinSpace,
			isLoading: false,
			error: null
		});

		await render(<InviteCodeForm onSuccess={mockOnSuccess} />);
	
		await fireEvent.changeText(screen.getByLabelText('Já tem um convite?'), mockData.invite_code);
		await fireEvent.press(screen.getByText('Entrar'));
		
		expect(mockJoinSpace).toHaveBeenCalledTimes(1);
		expect(mockJoinSpace).toHaveBeenLastCalledWith(mockData.invite_code);
		expect(mockOnSuccess).toHaveBeenCalledTimes(1);
		expect(mockOnSuccess).toHaveBeenLastCalledWith(mockData.id);
	});

	it('não deve chamar onSuccess quando a entrada falhar', async () => {
		mockJoinSpace.mockResolvedValue(null);
		
		jest.mocked(useJoinSpace).mockReturnValue({
			join: mockJoinSpace,
			isLoading: false,
			error: null
		});

		await render(<InviteCodeForm onSuccess={mockOnSuccess} />);
	
		await fireEvent.changeText(screen.getByLabelText('Já tem um convite?'), mockData.invite_code);
		await fireEvent.press(screen.getByText('Entrar'));
		
		expect(mockJoinSpace).toHaveBeenCalledTimes(1);
		expect(mockJoinSpace).toHaveBeenLastCalledWith(mockData.invite_code);
		expect(mockOnSuccess).not.toHaveBeenCalled();
	})

	it('deve apresentar o erro retornado pelo hook', async () => {
		jest.mocked(useJoinSpace).mockReturnValue({
			join: mockJoinSpace,
			isLoading: false,
			error: 'Erro ao entrar em um novo espaço.'
		});
		
		await render(<InviteCodeForm onSuccess={mockJoinSpace} />);
		
		expect(screen.getByText('Erro ao entrar em um novo espaço.')).toBeTruthy();
	});

	it ('deve apresentar estado de carregamento durante a entrada', async () => {
		jest.mocked(useJoinSpace).mockReturnValue({
			join: mockJoinSpace,
			isLoading: true,
			error: null
		});
		
		await render(<InviteCodeForm onSuccess={mockJoinSpace} />);
		
		expect(screen.getByRole('button')).toBeBusy();
		expect(screen.getByRole('button')).toBeDisabled();
	});
});