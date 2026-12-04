export type Space = {
	id: string;
	name: string;
	created_at: string;
};

export type CreateSpaceDTO = Omit<Space, "id" | "created_at">;

export type SpaceMember = {
	space_id: string;
	user_id: string;
	joined_at: string;
};