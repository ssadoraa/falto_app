import { supabase } from "@/services/supabase";
import type { CreateSpaceDTO } from "../types/spacesType";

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

export async function listSpaces() {
	const { data, error } = await supabase
		.from('spaces')
		.select();

	if (error) throw error
	return data;
};

export async function listSpaceMembers(spaceId: string) {
	const { data, error } = await supabase
		.from('space_members')
		.select()
		.eq('space_id', spaceId);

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

export async function isSpaceMember(spaceId: string, userId: string) {
	const { data, error } = await supabase
		.from('space_members')
		.select('space_id')
		.eq('space_id', spaceId)
		.eq('user_id', userId)
		.maybeSingle();

	if (error) throw error
	return data !== null;
};

export async function joinSpace(inviteCode: string) {
	const { data, error } = await supabase
		.rpc('join_space_by_invite_code', {
			p_invite_code: inviteCode
		});

	if (error) throw error
	return data;
}