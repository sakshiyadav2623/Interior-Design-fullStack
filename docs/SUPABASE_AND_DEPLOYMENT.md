# Sahacarah Interior — Supabase, Google OAuth & Deployment Guide

This application connects to **your existing Supabase project** (`Authentication`, `PostgreSQL`, and `Storage`). No Supabase credentials or service-role secrets are hardcoded in the repository.

---

## 1. Required Environment Variables

Configure these two variables in **Google AI Studio Environment Variables** (or in `.env` for local runs):

```env
VITE_SUPABASE_URL="https://<your-project-ref>.supabase.co"
VITE_SUPABASE_PUBLISHABLE_KEY="<your-supabase-anon-or-publishable-key>"
```

- **Important:** Never put `SUPABASE_SERVICE_ROLE_KEY` or secret keys into `VITE_*` variables or frontend code.
- Restart the dev server or trigger a rebuild after updating environment variables so Vite picks up `import.meta.env.VITE_SUPABASE_*`.

---

## 2. Database, RLS & Storage Setup (Non-Destructive Migrations)

Open **Supabase Dashboard → SQL Editor** and execute the three migration files in order:

1. `supabase/migrations/001_initial_schema.sql` — Creates all tables (`profiles`, `user_roles`, `services`, `projects`, `gallery_images`, `products`, `pricing_configs`, `calculator_options`, `consultation_requests`, `customer_inquiries`, `saved_projects`, `community_posts`, `community_comments`, `website_settings`) and indexes using `CREATE TABLE IF NOT EXISTS`.
2. `supabase/migrations/002_rls_and_triggers.sql` — Creates `public.is_admin()`, `handle_new_user()` trigger (automatically assigns `'customer'` role on signup), Row Level Security policies across every table, and the `sahacarah-media` Storage bucket + policies.
3. `supabase/migrations/003_seed_verified_data.sql` — Safely seeds Sahacarah Interior's verified services, 5 before/after projects, 14 product pricing rows, calculator rules/rates, and company metadata using `ON CONFLICT DO NOTHING`.

### Assigning Your First Admin User

Users cannot self-promote to admin from the browser (`user_roles` allows read-own-role only for customers). After registering/signing in with your admin email, run this in **Supabase SQL Editor**:

```sql
UPDATE public.user_roles
SET role = 'admin'
WHERE user_id = (
  SELECT id FROM auth.users WHERE email = 'your-admin-email@example.com' LIMIT 1
);
```

Sign out and sign back in (or refresh) to access `/admin`.

---

## 3. Authentication & Google OAuth Setup

### A. Supabase URL Configuration
In **Supabase Dashboard → Authentication → URL Configuration**:
- **Site URL:** `https://<your-deployed-or-preview-domain>`
- **Additional Redirect URLs:**
  - `https://<your-deployed-or-preview-domain>/auth/callback`
  - `https://<your-deployed-or-preview-domain>/reset-password`
  - `http://localhost:3000/auth/callback`
  - `http://localhost:3000/reset-password`

### B. Email & Password Verification
In **Supabase Dashboard → Authentication → Providers → Email**:
- Ensure **Confirm email** is enabled if you want strict verification links routed to `/auth/callback`.

### C. Google Sign-In (`signInWithOAuth({ provider: 'google' })`)
1. Open **Google Cloud Console → APIs & Services → Credentials**.
2. Configure the **OAuth Consent Screen** (External/Internal, App Name: `Sahacarah Interior`).
3. Create **OAuth 2.0 Client ID → Web application**:
   - **Authorized JavaScript origins:**
     - `https://<your-deployed-or-preview-domain>`
     - `http://localhost:3000`
   - **Authorized redirect URIs:**
     - `https://<your-project-ref>.supabase.co/auth/v1/callback`
4. Copy the **Client ID** and **Client Secret**.
5. Open **Supabase Dashboard → Authentication → Sign In / Providers → Google**:
   - Toggle **Enable Sign in with Google** ON.
   - Paste the **Client ID** and **Client Secret** and save.

If Google Sign-In is not enabled in Supabase, clicking **Continue with Google** will surface the exact provider error from Supabase without faking login.

---

## 4. Production Build & Hosting Notes

- **Build command:** `npm run build` (outputs static Vite + PWA bundle to `dist/`).
- **SPA Routing Fallback:** Configure your host to rewrite unknown paths (such as `/login`, `/dashboard`, `/admin`, `/auth/callback`) to `/index.html` with status `200`.
- **PWA / Offline Support:** Configured via `vite-plugin-pwa` with manifest icons in `public/` (`192x192`, `512x512`, `maskable`, and `apple-touch-icon.png`).
