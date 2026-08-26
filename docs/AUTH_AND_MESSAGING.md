# Auth and listing messages

## Supabase Auth

1. In [Supabase Dashboard](https://supabase.com/dashboard) → **Authentication** → **Providers**:
   - Enable **Email** (password sign-up).
   - Keep **Confirm email** enabled (users must click the link before password sign-in works).
   - Enable **Google** and add your Google OAuth client ID/secret.

### Signup confirmation email (Resend SMTP)

Signup / password-reset / magic-link emails are sent by **Supabase Auth**, not by the Next.js app. The built-in Supabase mailer only delivers to project team members and is rate-limited — for production you must use **custom SMTP**.

This project uses the same [Resend](https://resend.com) account as listing messages. Domain `berlinbandhub.de` must be verified in Resend (DKIM + SPF) so Auth can send as `notifications@berlinbandhub.de`.

1. Supabase → **Authentication** → **SMTP Settings**  
   (or [project SMTP page](https://supabase.com/dashboard/project/aobxhqhgsahmcssledmq/auth/smtp)).
2. Enable **Custom SMTP** and set:

   | Field | Value |
   |-------|--------|
   | Sender email | `notifications@berlinbandhub.de` |
   | Sender name | `Berlin Bandhub` |
   | Host | `smtp.resend.com` |
   | Port | `465` |
   | Username | `resend` |
   | Password | your Resend API key (`RESEND_API_KEY` from `.env.local` / Vercel) |

3. Save. Test with a fresh email on `/login` → **Registrieren**. The UI shows “Bitte bestätige dein Konto per E-Mail…”.
4. Confirmation links use `emailRedirectTo` → `/auth/callback` (see `AuthForm`). Redirect URLs above must include every environment.

If confirmations stop arriving: check Resend domain status, SMTP still enabled, and Auth logs for mailer errors. Listing contact email (`src/lib/email.ts`) is separate — it uses the Resend HTTP API and does **not** replace Auth SMTP.

### Google sign-in branding (“Berlin Musicians”)

Google’s **“Choose an account → continue to …”** line shows your **OAuth app identity**, not your Next.js site. With Supabase, the redirect URI is always `https://<project-ref>.supabase.co/auth/v1/callback`, so Google often displays `aobxhqhgsahmcssledmq.supabase.co` until branding is configured (or until you use a Supabase auth custom domain).

**Goal:** show **Berlin Band Hub** / **berlinbandhub.de** instead of the Supabase hostname.

#### Option A — Google OAuth consent screen (free, recommended first)

Do this in the **Google Cloud project** that owns the OAuth client ID/secret entered in Supabase → Authentication → Google.

1. [Google Cloud Console](https://console.cloud.google.com/) → **APIs & Services** → **OAuth consent screen**.
2. Set **App name** to `Berlin Band Hub` (or `Berlin Musicians`).
3. **User support email** — your contact address.
4. **App logo** (optional, square PNG) — improves trust.
5. **App domain** (must use your real site — production is `https://berlinbandhub.de`):
   - Application home page: `https://berlinbandhub.de`
   - Privacy policy: `https://berlinbandhub.de/datenschutz`
   - Terms of service: `https://berlinbandhub.de/nutzungsbedingungen`
6. **Authorized domains** — add:
   - `berlinbandhub.de` (verify in [Google Search Console](https://search.google.com/search-console) first — see `docs/GOOGLE_SEARCH_CONSOLE.md`)
   - `supabase.co` (required because the OAuth redirect URI is on Supabase)
7. **APIs & Services** → **Credentials** → your **Web client**:
   - **Authorized redirect URIs** (keep exactly):  
     `https://aobxhqhgsahmcssledmq.supabase.co/auth/v1/callback`
   - Do **not** put localhost here.
8. **Publishing status:** move the app from **Testing** to **In production**, or add every tester email under **Test users** while in Testing.
9. **Submit for verification** if Google prompts you (required for public users once you use production). After approval, the account picker should show your **app name** instead of the raw Supabase subdomain.

The redirect URI stays on `*.supabase.co` — that is normal. Users should see your app name on the Google screen, not the project ref.

#### Option B — Supabase auth custom domain (shows your domain literally)

If you want Google to say **continue to berlinbandhub.de** (your domain, not Supabase):

1. Supabase Dashboard → **Project Settings** → **Custom Domains** → add e.g. `auth.berlinbandhub.de`.
2. Add the DNS records Supabase provides.
3. Update Google **Authorized redirect URIs** to:  
   `https://auth.berlinbandhub.de/auth/v1/callback`
4. Update the Google client ID/secret in Supabase if needed after the domain is active.

This is a paid Supabase add-on (~$10/month). Option A is enough for most apps.

#### Checklist if it still shows `supabase.co`

- [ ] Supabase → Google provider uses **your** GCP client ID/secret (not a placeholder).
- [ ] OAuth consent screen **App name** is set and app is **In production** (or you are a listed test user).
- [ ] `berlinbandhub.de` is in **Authorized domains** and verified in Search Console.
- [ ] Privacy + terms URLs load on berlinbandhub.de (required for verification).
- [ ] Supabase → **URL configuration** → **Site URL** = `https://berlinbandhub.de`

The name on Google’s consent screen comes from your **Google Cloud OAuth consent screen**, not from this repo.

2. Under **Authentication** → **URL configuration**:
   - **Site URL:** `https://berlinbandhub.de`
   - **Redirect URLs** (add every environment you use — required for Google to return to the right app):
     - `http://localhost:3000/**`
     - `http://127.0.0.1:3000/**`
     - `https://berlinbandhub.de/**`
     - `https://www.berlinbandhub.de/**` (if you use www)

   If the custom domain is missing here, Supabase ignores the app’s redirect and sends you to **Site URL** with `?code=` on `/` (often the old `*.vercel.app` URL).

### Custom domain (Vercel)

1. Vercel → project → **Settings** → **Domains** → add `berlinbandhub.de` (and `www` if needed). Set one as **Primary**.
2. Vercel → **Settings** → **Environment Variables** → Production:
   - `NEXT_PUBLIC_SITE_URL` = `https://berlinbandhub.de`
3. Redeploy after changing env vars.

The app redirects other production hosts (including `*.vercel.app`) to `NEXT_PUBLIC_SITE_URL` and recovers OAuth codes sent to `/` by forwarding them to `/auth/callback`.

### Local development checklist

1. Run the app at `http://localhost:3000` (not the Vercel URL).
2. Open **Sign in** on localhost (`/login`).
3. Confirm Supabase **Redirect URLs** include `http://localhost:3000/**`.
4. Google Cloud **Authorized redirect URIs** stay as  
   `https://aobxhqhgsahmcssledmq.supabase.co/auth/v1/callback` only (do not put localhost in Google).

3. Run the migration `20260602120000_user_profiles_and_messages.sql` (or apply via Supabase CLI).

## Email (Resend) — community listings

Contact messages on **community** listings are emailed via [Resend](https://resend.com) **HTTP API** in the app (`src/lib/email.ts`). This is separate from **Auth SMTP** (signup confirmation) above — both need the same Resend API key and verified domain.

Add to `.env.local` and Vercel (required for listing email to work):

- `RESEND_API_KEY` — from Resend dashboard (same key as Auth SMTP password)
- `RESEND_FROM_EMAIL` — verified sender, e.g. `Berlin Musician Listings <notifications@berlinbandhub.de>`
- `NEXT_PUBLIC_SITE_URL` — production URL for links in emails (e.g. `https://berlinbandhub.de`)

Listing messages read the owner’s **contact email** from their public profile (backfilled from sign-in email). `SUPABASE_SERVICE_ROLE_KEY` is only required for **delete account**, not for messaging.

Without `RESEND_API_KEY`, the **Email author** button still appears but sending fails with a clear error.

Apply migration `20260603120000_community_listing_email.sql` for optional `profiles.contact_email`.

## Behaviour

- **Submit listing** requires sign-in (email or Google).
- Community listings store `created_by` = your user id.
- **Email author** appears only on community listings posted on this site.
- Signed-in users send a message; the owner receives HTML email with **Reply-To** set to the sender's account email.
- The sender gets a confirmation copy. Messages also appear under **Profile → Messages**.
- Owners can set **Contact email** on `/profile` (defaults to sign-in email).
- Email links open the listing via `/?listing=<entry-id>`.

## Profile (`/profile`)

- Upload a **profile image** (drag and drop, max 2 MB).
- Add **SoundCloud, YouTube, Bandcamp, Spotify** links.
- Photo and platform icons appear on all listings you post.
- Avatars are stored in the Supabase `avatars` storage bucket (public read).
- **Your listings** on `/profile`: edit or delete community posts you created.
- **Delete account** at the bottom of `/profile`: removes profile, avatar, listings, and auth user (type `DELETE` to confirm). Requires `SUPABASE_SERVICE_ROLE_KEY` on the server.
