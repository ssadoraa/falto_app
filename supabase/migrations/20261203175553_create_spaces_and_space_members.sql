-- Create tables
CREATE TABLE public.spaces (
	id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
	name TEXT NOT NULL,
	created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE TABLE public.space_members (
	space_id UUID,
	user_id UUID,
	joined_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,

	PRIMARY KEY (space_id, user_id),
	FOREIGN KEY (space_id) REFERENCES public.spaces(id) ON DELETE CASCADE,
	FOREIGN KEY (user_id) REFERENCES public.profiles(id)
);

-- Enable RLS
ALTER TABLE public.spaces ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.space_members ENABLE ROW LEVEL SECURITY;

-- Function
CREATE OR REPLACE FUNCTION public.check_permission(p_space_id uuid)
RETURNS boolean
LANGUAGE sql
SECURITY DEFINER
SET search_path = ''
STABLE
AS $$
	SELECT EXISTS (
		SELECT 1
		FROM public.space_members
		WHERE space_members.space_id = p_space_id
		AND space_members.user_id = auth.uid()
	);
$$;

REVOKE EXECUTE ON FUNCTION public.check_permission(uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.check_permission(uuid) TO authenticated;

-- RLS spaces
CREATE POLICY "Members can view their spaces"
ON public.spaces
FOR SELECT
TO authenticated
USING (public.check_permission(id));

CREATE POLICY "Members can create their spaces"
ON public.spaces
FOR INSERT
TO authenticated
WITH CHECK (true);

CREATE POLICY "Members can update their spaces"
ON public.spaces
FOR UPDATE
TO authenticated
USING (public.check_permission(id))
WITH CHECK (public.check_permission(id));

-- RLS space_members
CREATE POLICY "Member can view all members who belong to the same space as them"
ON public.space_members
FOR SELECT
TO authenticated
USING (public.check_permission(space_id));

-- Function and trigger for insertion member on thei new space
CREATE OR REPLACE FUNCTION public.add_member_their_space()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
	BEGIN
		IF auth.uid() IS NULL THEN
			RAISE EXCEPTION 'User must be authenticated to create a space';
		END IF;
		
		INSERT INTO public.space_members (space_id, user_id)
		VALUES (
			NEW.id,
			auth.uid()
		);
		RETURN NEW;
	END;
$$;

REVOKE EXECUTE ON FUNCTION public.add_member_their_space() FROM PUBLIC, anon, authenticated;

CREATE TRIGGER on_space_created
	AFTER INSERT ON public.spaces
	FOR EACH ROW
	EXECUTE FUNCTION public.add_member_their_space();