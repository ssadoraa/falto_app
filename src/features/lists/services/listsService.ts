import { supabase } from "@/services/supabase";
import { CreateListDTO, List } from "../types/listsType";

export async function createList(spaceId: string, list: CreateListDTO): Promise<List> {
	const { data, error } = await supabase
		.from('lists')
		.insert({
			space_id: spaceId,
			list_name: list.list_name
		})
		.select()
		.single();

	if (error) throw error;
	return data;
};

export async function listSpaceLists(spaceId: string): Promise<List[]> {
	const { data, error } = await supabase
		.from('lists')
		.select()
		.eq('space_id', spaceId);

	if (error) throw error;
	return data;
};

export async function updateList(listId: string, newName: string): Promise<List> {
	const { data, error } = await supabase
		.from('lists')
		.update({
			list_name: newName.trim()
		})
		.eq('id', listId)
		.select()
		.single();

	if (error) throw error;
	return data;
};

export async function deleteList(listId: string): Promise<boolean> {
	const { data, error } = await supabase
		.from('lists')
		.delete()
		.eq('id', listId)
		.select()
		.maybeSingle();
	
	if (error) throw error;
	return data !== null;
}