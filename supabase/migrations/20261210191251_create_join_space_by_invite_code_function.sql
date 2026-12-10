CREATE OR REPLACE FUNCTION public.join_space_by_invite_code(p_invite_code text)
RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
	DECLARE
		v_space_id uuid;
	BEGIN
		IF auth.uid() IS NULL THEN
			RAISE EXCEPTION 'User must be authenticated to join a space';
		END IF;

		SELECT id
		INTO v_space_id
		FROM public.spaces
		WHERE invite_code = upper(trim(p_invite_code));

		IF v_space_id IS NULL THEN
			RAISE EXCEPTION 'The invitation code is invalid';
		END IF;

		INSERT INTO public.space_members (space_id, user_id)
		VALUES (v_space_id, auth.uid())
		ON CONFLICT (space_id, user_id) DO NOTHING;		

		RETURN v_space_id;
	END
$$;

REVOKE EXECUTE ON FUNCTION public.join_space_by_invite_code(text)
FROM PUBLIC, anon;

GRANT EXECUTE ON FUNCTION public.join_space_by_invite_code(text)
TO authenticated;