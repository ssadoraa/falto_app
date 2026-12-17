import { List } from "@/features/lists/types/listsType";


export function listFixture(overrides: Partial<List> = {}): List {
	return {
		id: "idteste123",
		space_id: "codigospace",
		list_name: "Nome da Lista de Teste",
		created_by: "idUserTeste1234",
		created_at: "2026-12-04T12:00:00.000Z",
		updated_at: "2026-12-04T12:00:00.000Z",
		...overrides,
	};
}

export function listSpaceListsFixture(): List[] {
	return [
		listFixture(),
		listFixture({
			id: "idteste456",
			list_name: "Outro Lista de Teste",
		}),
	];
}