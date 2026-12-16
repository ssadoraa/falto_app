import { supabase } from "@/services/supabase";
import type { CreateSpaceDTO, SpaceWithMembersCount } from "../types/spacesType";

export async function createSpace(space: CreateSpaceDTO) {
	const { data, error } = await supabase
		.from('spaces')
		.insert({
			name: space.name
		})
		.select()
		.single();

	if (error) throw error
	return data;
};

export async function listSpaces(): Promise<SpaceWithMembersCount[]> {
	const { data, error } = await supabase
		.from('spaces')
		.select(`
			*,
			space_members(count)
		`);

	if (error) throw error
	return data;
};

export async function updateSpace(spaceId: string, newName: string) {
	const { data, error } = await supabase
		.from('spaces')
		.update({
			name: newName
		})
		.eq('id', spaceId)
		.select()
		.single();

	if (error) throw error
	return data;
};

export async function joinSpace(inviteCode: string) {
	const { data, error } = await supabase
		.rpc('join_space_by_invite_code', {
			p_invite_code: inviteCode
		});

	if (error) throw error
	return data;
}