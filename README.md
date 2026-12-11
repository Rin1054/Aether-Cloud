# Aether Cloud v0.2 — Account module

This folder adds a separate account page at `auth.html`. It uses Supabase Auth for email/password registration, sign-in, sign-out, and password reset.

## 1. Create a Supabase project
1. Open https://supabase.com/ and create a free project.
2. In the Supabase dashboard, open **Project Settings → API**.
3. Copy the **Project URL** and the **anon/public key**.

## 2. Configure the account module
Open `supabase-config.js` and replace the two placeholder strings:
- `PASTE_SUPABASE_PROJECT_URL_HERE`
- `PASTE_SUPABASE_ANON_PUBLIC_KEY_HERE`

Use only the anon/public key in browser code. Never use a `service_role` or secret key in GitHub Pages or any public file.

## 3. Configure allowed URLs
In Supabase, open **Authentication → URL Configuration**:
- Site URL: `https://rin1054.github.io/Aether-Cloud/`
- Add Redirect URL: `https://rin1054.github.io/Aether-Cloud/auth.html`

If you later use a different domain, update these URLs.

## 4. Upload to GitHub
Upload these four files to the same repository root as `index.html`:
- `auth.html`
- `auth.css`
- `auth.js`
- `supabase-config.js`

The page will be available at:
`https://rin1054.github.io/Aether-Cloud/auth.html`

## Notes
- Email confirmation may be enabled by default. New users may need to verify their email before signing in.
- This module does not store passwords in browser storage.
- Keep Supabase security settings enabled. Do not create public tables for private profile data without Row Level Security (RLS) policies.
- GitHub Pages is static hosting; Supabase handles authentication.
