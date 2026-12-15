export type Space = {
	id: string;
	name: string;
	created_by: string;
	invite_code: string;
	created_at: string;
};

export type CreateSpaceDTO = Omit<Space, "id" | "created_by" | "invite_code" | "created_at">;