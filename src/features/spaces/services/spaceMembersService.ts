import { supabase } from "@/services/supabase";

export async function listSpaceMembers(spaceId: string) {
	const { data, error } = await supabase
		.from('space_members')
		.select(`
			space_id,
			user_id,
			joined_at,
			profiles!inner (
				full_name
			)
		`)
		.eq('space_id', spaceId);

	if (error) throw error;
	return (data ?? []).map((item: any) => ({
		space_id: item.space_id,
		user_id: item.user_id,
		joined_at: item.joined_at,
		profiles: Array.isArray(item.profiles) ? item.profiles[0] : item.profiles,
	}));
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
