ALTER TABLE public.spaces
ADD COLUMN created_by UUID DEFAULT auth.uid();

DROP POLICY "Members can view their spaces"
ON public.spaces;

CREATE POLICY "Members can view their spaces"
ON public.spaces
FOR SELECT
USING (
    created_by = auth.uid()
    OR public.check_permission(id)
);

DROP POLICY "Members can create their spaces"
ON public.spaces;

CREATE POLICY "Members can create their spaces"
ON public.spaces
FOR INSERT
WITH CHECK (created_by = auth.uid());