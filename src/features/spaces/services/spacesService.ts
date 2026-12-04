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

	if (error)
		throw error

	return data;
};

export async function listSpaces() {

	const { data, error } = await supabase
		.from('spaces')
		.select();

	if (error)
		throw error

	return data;
};

export async function listSpaceMembers(spaceId: string) {

	const { data, error } = await supabase
		.from('space_members')
		.select()
		.eq('space_id', spaceId);

	if (error)
		throw error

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

	if (error)
		throw error

	return data;
};