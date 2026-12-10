-- ============================================================================
-- Sahacarah Interior
-- Migration 002: Triggers, Admin Verification Function, RLS & Storage Policies
-- ============================================================================

-- Helper: Server-side DB check for Admin privileges (never trust client state)
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = auth.uid()
      AND role = 'admin'
  );
$$;

-- Trigger: Updated timestamp
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

DO $$
DECLARE
  t TEXT;
BEGIN
  FOREACH t IN ARRAY ARRAY[
    'profiles', 'user_roles', 'services', 'projects', 'products',
    'pricing_configs', 'calculator_options', 'consultation_requests',
    'customer_inquiries', 'community_posts', 'website_settings'
  ] LOOP
    EXECUTE format('DROP TRIGGER IF EXISTS trg_%I_updated_at ON public.%I;', t, t);
    EXECUTE format('CREATE TRIGGER trg_%I_updated_at BEFORE UPDATE ON public.%I FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();', t, t);
  END LOOP;
END $$;

-- Trigger: Automatically provision profile & 'customer' role on new auth.users signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, avatar_url)
  VALUES (
    NEW.id,
    COALESCE(NEW.email, ''),
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name', split_part(COALESCE(NEW.email, 'Client'), '@', 1)),
    COALESCE(NEW.raw_user_meta_data->>'avatar_url', NEW.raw_user_meta_data->>'picture', '')
  )
  ON CONFLICT (id) DO NOTHING;

  INSERT INTO public.user_roles (user_id, role)
  VALUES (NEW.id, 'customer')
  ON CONFLICT (user_id) DO NOTHING;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Enable RLS across all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gallery_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pricing_configs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.calculator_options ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.consultation_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.customer_inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.saved_projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.community_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.community_comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.website_settings ENABLE ROW LEVEL SECURITY;

-- PROFILES POLICIES
DROP POLICY IF EXISTS "Users view own profile" ON public.profiles;
CREATE POLICY "Users view own profile" ON public.profiles
  FOR SELECT TO authenticated USING (auth.uid() = id OR public.is_admin());

DROP POLICY IF EXISTS "Users update own profile" ON public.profiles;
CREATE POLICY "Users update own profile" ON public.profiles
  FOR UPDATE TO authenticated USING (auth.uid() = id) WITH CHECK (auth.uid() = id);

DROP POLICY IF EXISTS "Users insert own profile" ON public.profiles;
CREATE POLICY "Users insert own profile" ON public.profiles
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = id);

-- USER ROLES POLICIES (Customers can ONLY read their own role; never insert/update/delete)
DROP POLICY IF EXISTS "Users read own role" ON public.user_roles;
CREATE POLICY "Users read own role" ON public.user_roles
  FOR SELECT TO authenticated USING (auth.uid() = user_id OR public.is_admin());

DROP POLICY IF EXISTS "Only admins manage roles" ON public.user_roles;
CREATE POLICY "Only admins manage roles" ON public.user_roles
  FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

-- PUBLIC/CATALOG CONTENT POLICIES (Authenticated read, Admin write)
DROP POLICY IF EXISTS "Authenticated read services" ON public.services;
CREATE POLICY "Authenticated read services" ON public.services
  FOR SELECT TO authenticated USING (is_active = TRUE OR public.is_admin());
DROP POLICY IF EXISTS "Admins manage services" ON public.services;
CREATE POLICY "Admins manage services" ON public.services
  FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Authenticated read projects" ON public.projects;
CREATE POLICY "Authenticated read projects" ON public.projects
  FOR SELECT TO authenticated USING (TRUE);
DROP POLICY IF EXISTS "Admins manage projects" ON public.projects;
CREATE POLICY "Admins manage projects" ON public.projects
  FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Authenticated read gallery_images" ON public.gallery_images;
CREATE POLICY "Authenticated read gallery_images" ON public.gallery_images
  FOR SELECT TO authenticated USING (TRUE);
DROP POLICY IF EXISTS "Admins manage gallery_images" ON public.gallery_images;
CREATE POLICY "Admins manage gallery_images" ON public.gallery_images
  FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Authenticated read products" ON public.products;
CREATE POLICY "Authenticated read products" ON public.products
  FOR SELECT TO authenticated USING (is_active = TRUE OR public.is_admin());
DROP POLICY IF EXISTS "Admins manage products" ON public.products;
CREATE POLICY "Admins manage products" ON public.products
  FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Authenticated read pricing_configs" ON public.pricing_configs;
CREATE POLICY "Authenticated read pricing_configs" ON public.pricing_configs
  FOR SELECT TO authenticated USING (is_active = TRUE OR public.is_admin());
DROP POLICY IF EXISTS "Admins manage pricing_configs" ON public.pricing_configs;
CREATE POLICY "Admins manage pricing_configs" ON public.pricing_configs
  FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Authenticated read calculator_options" ON public.calculator_options;
CREATE POLICY "Authenticated read calculator_options" ON public.calculator_options
  FOR SELECT TO authenticated USING (is_active = TRUE OR public.is_admin());
DROP POLICY IF EXISTS "Admins manage calculator_options" ON public.calculator_options;
CREATE POLICY "Admins manage calculator_options" ON public.calculator_options
  FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Authenticated read website_settings" ON public.website_settings;
CREATE POLICY "Authenticated read website_settings" ON public.website_settings
  FOR SELECT TO authenticated USING (TRUE);
DROP POLICY IF EXISTS "Admins manage website_settings" ON public.website_settings;
CREATE POLICY "Admins manage website_settings" ON public.website_settings
  FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

-- CONSULTATION REQUESTS POLICIES (Private to owner + Admins)
DROP POLICY IF EXISTS "Users create own consultations" ON public.consultation_requests;
CREATE POLICY "Users create own consultations" ON public.consultation_requests
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users view own consultations" ON public.consultation_requests;
CREATE POLICY "Users view own consultations" ON public.consultation_requests
  FOR SELECT TO authenticated USING (auth.uid() = user_id OR public.is_admin());

DROP POLICY IF EXISTS "Admins update consultations" ON public.consultation_requests;
CREATE POLICY "Admins update consultations" ON public.consultation_requests
  FOR UPDATE TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

-- CUSTOMER INQUIRIES POLICIES (Private to owner + Admins)
DROP POLICY IF EXISTS "Users create own inquiries" ON public.customer_inquiries;
CREATE POLICY "Users create own inquiries" ON public.customer_inquiries
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users view own inquiries" ON public.customer_inquiries;
CREATE POLICY "Users view own inquiries" ON public.customer_inquiries
  FOR SELECT TO authenticated USING (auth.uid() = user_id OR public.is_admin());

DROP POLICY IF EXISTS "Admins update inquiries" ON public.customer_inquiries;
CREATE POLICY "Admins update inquiries" ON public.customer_inquiries
  FOR UPDATE TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

-- SAVED PROJECTS POLICIES
DROP POLICY IF EXISTS "Users manage own saved projects" ON public.saved_projects;
CREATE POLICY "Users manage own saved projects" ON public.saved_projects
  FOR ALL TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

-- COMMUNITY POLICIES
DROP POLICY IF EXISTS "Authenticated read published posts" ON public.community_posts;
CREATE POLICY "Authenticated read published posts" ON public.community_posts
  FOR SELECT TO authenticated USING (is_published = TRUE OR auth.uid() = user_id OR public.is_admin());

DROP POLICY IF EXISTS "Authenticated create community posts" ON public.community_posts;
CREATE POLICY "Authenticated create community posts" ON public.community_posts
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Authors or admins delete posts" ON public.community_posts;
CREATE POLICY "Authors or admins delete posts" ON public.community_posts
  FOR DELETE TO authenticated USING (auth.uid() = user_id OR public.is_admin());

DROP POLICY IF EXISTS "Authenticated read comments" ON public.community_comments;
CREATE POLICY "Authenticated read comments" ON public.community_comments
  FOR SELECT TO authenticated USING (TRUE);

DROP POLICY IF EXISTS "Authenticated create comments" ON public.community_comments;
CREATE POLICY "Authenticated create comments" ON public.community_comments
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Authors or admins delete comments" ON public.community_comments;
CREATE POLICY "Authors or admins delete comments" ON public.community_comments
  FOR DELETE TO authenticated USING (auth.uid() = user_id OR public.is_admin());

-- SUPABASE STORAGE BUCKET & POLICIES
INSERT INTO storage.buckets (id, name, public)
VALUES ('sahacarah-media', 'sahacarah-media', TRUE)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "Authenticated read sahacarah media" ON storage.objects;
CREATE POLICY "Authenticated read sahacarah media" ON storage.objects
  FOR SELECT TO authenticated USING (bucket_id = 'sahacarah-media');

DROP POLICY IF EXISTS "Admins upload sahacarah media" ON storage.objects;
CREATE POLICY "Admins upload sahacarah media" ON storage.objects
  FOR INSERT TO authenticated WITH CHECK (
    bucket_id = 'sahacarah-media' AND public.is_admin()
  );

DROP POLICY IF EXISTS "Admins update or delete sahacarah media" ON storage.objects;
CREATE POLICY "Admins update or delete sahacarah media" ON storage.objects
  FOR DELETE TO authenticated USING (
    bucket_id = 'sahacarah-media' AND public.is_admin()
  );
