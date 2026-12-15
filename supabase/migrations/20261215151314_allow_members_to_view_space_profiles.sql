CREATE POLICY "Members can view profiles in the same space"
ON public.profiles
FOR SELECT
TO authenticated
USING (
	EXISTS (
		SELECT 1
		FROM public.space_members sm
		WHERE sm.user_id = profiles.id
		AND check_permission(sm.space_id)
	)
);