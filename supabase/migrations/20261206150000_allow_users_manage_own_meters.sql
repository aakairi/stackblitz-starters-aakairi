-- AAKAIRI: allow authenticated users to insert and update only their own meter rows.
-- Apply this migration in the Supabase SQL Editor for project fjgxwxlifrafqvcxeneh.
ALTER TABLE public.meters ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can insert own meters" ON public.meters;
CREATE POLICY "Users can insert own meters"
ON public.meters
FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update own meters" ON public.meters;
CREATE POLICY "Users can update own meters"
ON public.meters
FOR UPDATE
TO authenticated
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);
