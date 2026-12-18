import { ListStatus } from "./listStatusType";

export type List = {
	id: string;
	space_id: string;
	list_name: string;
	status: ListStatus;
	created_by: string;
	created_at: string;
	updated_at: string;
	finished_by: string | null;
	finished_at: string | null;
};

export type CreateListDTO = Pick<List, "list_name">;