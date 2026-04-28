
-- Fix search_path on set_updated_at
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

-- Tighten job_applications INSERT policy
DROP POLICY IF EXISTS "Anyone submit applications" ON public.job_applications;
CREATE POLICY "Anyone submit applications" ON public.job_applications
  FOR INSERT TO anon, authenticated
  WITH CHECK (
    length(full_name) BETWEEN 1 AND 200
    AND length(email) BETWEEN 3 AND 320
    AND email LIKE '%_@_%.__%'
    AND length(phone) BETWEEN 3 AND 50
    AND length(job_title) BETWEEN 1 AND 300
    AND (cover_letter IS NULL OR length(cover_letter) <= 5000)
  );

-- Make blog-images bucket non-listable but keep individual files publicly readable via signed/public URLs.
-- Replace SELECT policy with one that still allows public read of objects (Supabase serves via /object/public/<bucket>/<path>).
-- The public read by URL uses bucket public flag, not RLS LIST. Restrict LIST by limiting SELECT to admins.
DROP POLICY IF EXISTS "Public read blog images" ON storage.objects;
CREATE POLICY "Admins list blog images" ON storage.objects FOR SELECT TO authenticated
  USING (bucket_id = 'blog-images' AND public.has_role(auth.uid(), 'admin'));
