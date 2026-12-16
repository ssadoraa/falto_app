CREATE TABLE public.lists (
	id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
	space_id UUID NOT NULL,
	list_name TEXT NOT NULL CHECK (length(trim(list_name)) > 0),
	created_by UUID NOT NULL DEFAULT auth.uid(),
	created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
	updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,

	FOREIGN KEY (space_id) REFERENCES public.spaces(id) ON DELETE CASCADE
);

CREATE INDEX idx_lists_space_id ON public.lists (space_id);

ALTER TABLE public.lists ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Members can view their lists"
ON public.lists
FOR SELECT
TO authenticated
USING (public.check_permission(space_id));

CREATE POLICY "Members can create lists in their spaces"
ON public.lists
FOR INSERT
TO authenticated
WITH CHECK (public.check_permission(space_id) and created_by = auth.uid());

CREATE POLICY "Members can update lists in their spaces"
ON public.lists
FOR UPDATE
TO authenticated
USING (public.check_permission(space_id))
WITH CHECK (public.check_permission(space_id));

CREATE POLICY "Members can delete lists in their spaces"
ON public.lists
FOR DELETE
TO authenticated
USING (public.check_permission(space_id));

CREATE OR REPLACE FUNCTION public.handle_list_update()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY INVOKER
AS $$
	BEGIN
		IF NEW.id IS DISTINCT FROM OLD.id THEN
			RAISE EXCEPTION 'Modifying the id column is not permitted.';
		END IF;
		
		IF NEW.created_by IS DISTINCT FROM OLD.created_by THEN
			RAISE EXCEPTION 'Modifying the created_by column is not permitted.';
		END IF;
		
		IF NEW.created_at IS DISTINCT FROM OLD.created_at THEN
			RAISE EXCEPTION 'Modifying the created_at column is not permitted.';
		END IF;
		
		IF NEW.space_id IS DISTINCT FROM OLD.space_id THEN
			RAISE EXCEPTION 'Modifying the space_id column is not permitted.';
		END IF;

		NEW.updated_at := NOW();

		RETURN NEW;

	END;
$$;

CREATE TRIGGER on_list_updated
	BEFORE UPDATE ON public.lists
	FOR EACH ROW
	EXECUTE FUNCTION public.handle_list_update();