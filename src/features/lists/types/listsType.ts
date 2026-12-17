export type List = {
	id: string;
	space_id: string;
	list_name: string;
	created_by: string;
	created_at: string;
	updated_at: string;
};

export type CreateListDTO = Omit<List, "id" | "space_id" | "created_by" | "created_at" | "updated_at">;