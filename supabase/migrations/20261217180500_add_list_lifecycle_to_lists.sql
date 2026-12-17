ALTER TABLE public.lists
ADD COLUMN status TEXT NOT NULL DEFAULT 'active',
ADD COLUMN finished_at TIMESTAMPTZ,
ADD COLUMN finished_by UUID;

ALTER TABLE public.lists
ADD CONSTRAINT lists_status_check
CHECK (
	status IN (
		'active',
		'completed',
		'transferred',
		'closed_incomplete'
	)
);

ALTER TABLE public.lists
ADD CONSTRAINT lists_finished_by_fkey
FOREIGN KEY (finished_by)
REFERENCES public.profiles(id);

ALTER TABLE public.lists
ADD CONSTRAINT lists_lifecycle_consistency_check
CHECK (
	(
		status = 'active'
		AND finished_at IS NULL
		AND finished_by IS NULL
	)
	OR
	(
		status IN (
			'completed',
			'transferred',
			'closed_incomplete'
		)
		AND finished_at IS NOT NULL
		AND finished_by IS NOT NULL
	)
);

CREATE UNIQUE INDEX uq_lists_one_active_per_space
ON public.lists (space_id)
WHERE status = 'active';

DROP POLICY IF EXISTS "Members can create lists in their spaces"
ON public.lists;

CREATE POLICY "Members can create lists in their spaces"
ON public.lists
FOR INSERT
TO authenticated
WITH CHECK (
	status = 'active'
	AND created_by = auth.uid()
	AND public.check_permission(space_id)
);

DROP POLICY IF EXISTS "Members can update lists in their spaces"
ON public.lists;

CREATE POLICY "Members can update lists in their spaces"
ON public.lists
FOR UPDATE
TO authenticated
USING (
	status = 'active'
	AND public.check_permission(space_id)
)
WITH CHECK (
	public.check_permission(space_id)
	AND (
		status = 'active'
		OR finished_by = auth.uid()
	)
);

DROP POLICY IF EXISTS "Members can delete lists in their spaces"
ON public.lists;

CREATE POLICY "Members can delete lists in their spaces"
ON public.lists
FOR DELETE
TO authenticated
USING (
	status = 'active'
	AND public.check_permission(space_id)
);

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

	IF OLD.status <> 'active' THEN
		RAISE EXCEPTION 'Finalized lists cannot be modified.';
	END IF;

	IF NEW.status = 'active' THEN
		NEW.finished_at := NULL;
		NEW.finished_by := NULL;
	ELSE
		NEW.finished_at := NOW();
		NEW.finished_by := auth.uid();
	END IF;

	NEW.updated_at := NOW();

	RETURN NEW;
END;
$$;

COMMIT;