import { ListStatus } from "@/features/lists/types/listStatusType";
import { List } from "@/features/lists/types/listsType";

export function listFixture(overrides: Partial<List> = {}): List {
	return {
		id: "idteste123",
		space_id: "codigospace",
		list_name: "Lista de Compras de Teste",
		status: ListStatus.active,
		created_by: "idUserTeste1234",
		created_at: "2026-12-04T12:00:00.000Z",
		updated_at: "2026-12-04T12:00:00.000Z",
		finished_by: null,
		finished_at: null,
		...overrides,
	};
}

export function listSpaceListsFixture(): List[] {
	return [
		listFixture(),

		listFixture({
			id: "idteste456",
			list_name: "Lista Concluída",
			status: ListStatus.completed,
			finished_by: "idUserTeste5678",
			finished_at: "2026-12-05T12:00:00.000Z",
		}),

		listFixture({
			id: "idteste789",
			list_name: "Lista com Itens Transferidos",
			status: ListStatus.transferred,
			finished_by: "idUserTeste9012",
			finished_at: "2026-12-06T12:00:00.000Z",
		}),

		listFixture({
			id: "idteste101",
			list_name: "Lista Encerrada com Pendências",
			status: ListStatus.closed_incomplete,
			finished_by: "idUserTeste1234",
			finished_at: "2026-12-07T12:00:00.000Z",
		}),
	];
}