import { useCreateSpace } from "@/features/spaces/hooks/useCreateSpace";
import { fireEvent, render, screen, waitFor } from "@testing-library/react-native";
import { SpaceForm } from "@/features/spaces/components/SpaceForm";
import { spaceFixture } from "@/__tests__/fixtures/spacesFixture";

const mockCreateSpace = jest.fn();
const mockPush = jest.fn();

jest.mock('@/features/spaces/hooks/useCreateSpace', () => ({
	useCreateSpace: jest.fn()
}));

jest.mock('expo-router', () => ({
	useRouter: () => ({
		push: mockPush,
	}),
}));

beforeEach(() => {
	jest.clearAllMocks();
	jest.mocked(useCreateSpace).mockReturnValue({
		create: mockCreateSpace,
		isLoading: false,
		error: null,
	});
});


describe('SpaceForm', () => {
	it('deve renderizar os campos vazios e o botão', async () => {
		await render(<SpaceForm />);

		expect(screen.getByLabelText('Nome do Espaço').props.value).toBe('');
		expect(screen.getByText('Criar espaço')).toBeTruthy();
		expect(screen.getByText('Crie seu espaço')).toBeTruthy();
	});
	
	it('deve exibir erro quando o nome for inválido', async () => {
		await render(<SpaceForm />);

		await fireEvent.changeText(screen.getByLabelText('Nome do Espaço'), 'No');
		await fireEvent.press(screen.getByText('Criar espaço'));

		expect(await screen.findByText('O nome deve ter ao menos 3 caracteres.')).toBeTruthy();
		expect(mockCreateSpace).not.toHaveBeenCalled();
	});

	it('deve criar o espaço e retornar com sucesso e limpar o campo', async () => {
		await render(<SpaceForm />);
		
		const mockData = spaceFixture();
		mockCreateSpace.mockResolvedValue(mockData);

		await fireEvent.changeText(screen.getByLabelText('Nome do Espaço'), mockData.name);
		await fireEvent.press(screen.getByText('Criar espaço'));

		expect(mockCreateSpace).toHaveBeenLastCalledWith({ name: mockData.name });
		expect(mockPush).toHaveBeenCalledWith({
			pathname: '/spaces/[spaceId]',
			params: { spaceId: mockData.id },
		});
		await waitFor(() => {
			expect(screen.getByLabelText('Nome do Espaço').props.value).toBe('');
		});
	});

	it('não deve redirecionar nem limpar o campo quando a criação não retornar um espaço', async () => {
		mockCreateSpace.mockResolvedValue(null);

		await render(<SpaceForm />);

		const mockData = spaceFixture();

		await fireEvent.changeText(screen.getByLabelText('Nome do Espaço'), mockData.name);
		await fireEvent.press(screen.getByText('Criar espaço'));

		await waitFor(() => {
			expect(mockCreateSpace).toHaveBeenCalledWith({
				name: mockData.name,
			});
			expect(mockPush).not.toHaveBeenCalled();
			expect(screen.getByLabelText('Nome do Espaço').props.value).toBe(mockData.name);
		});
	});

	it ('deve exibir mensagem quando ocorrer erro na criação', async () => {
		jest.mocked(useCreateSpace).mockReturnValue({
			create: mockCreateSpace,
			isLoading: false,
			error: 'Erro ao criar um novo espaço.'
		});
		
		await render(<SpaceForm />);
		
		expect(screen.getByText('Erro ao criar um novo espaço.')).toBeTruthy();
	})

	it ('deve apresentar estado de carregamento durante o cadastro', async () => {
		jest.mocked(useCreateSpace).mockReturnValue({
			create: mockCreateSpace,
			isLoading: true,
			error: null
		});
		
		await render(<SpaceForm />);
		
		expect(screen.getByRole('button')).toBeBusy();
		expect(screen.getByRole('button')).toBeDisabled();
	});
});