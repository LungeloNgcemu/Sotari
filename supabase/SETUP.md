# Events feature — Supabase setup (one-time)

The Events tab, image galleries, comments, and the `/admin` page are powered by
Supabase. Until the steps below are done, the site shows a friendly "Events are being
set up" message (nothing breaks).

## 1. Create a Supabase project
- Go to https://supabase.com → **New project** (free tier is fine).
- Pick a name + a strong database password, choose a region near South Africa.

## 2. Create the tables & security
- In the project: **SQL Editor → New query**.
- Open [`schema.sql`](./schema.sql), copy everything, paste it in, click **Run**.
- This creates the `events`, `event_media`, `comments` tables, the security rules,
  and the `event-images` storage bucket.

## 3. Create the owner's admin login
- **Authentication → Users → Add user**.
- Enter the owner's email + a password, and tick **Auto Confirm User**.
- This is the login used at `/admin`.

## 4. Get the API keys
- **Project Settings → API**. Copy:
  - **Project URL** (e.g. `https://abcd1234.supabase.co`)
  - **anon public** key (the long one labelled `anon` / `public`)
- Both are safe in the browser — they're protected by the security rules.

## 5. Add the keys to the site
**Local development** — create a file named `.env` in the project root:
```
VITE_SUPABASE_URL=https://YOUR-PROJECT.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR-ANON-KEY
```
**Render (production)** — Dashboard → your static site → **Environment** → add the same
two variables → **Save**, then **Manual Deploy → Clear build cache & deploy**
(Vite bakes env vars in at build time, so a fresh build is required).

## 6. Add your first event
- Visit `/admin` on the site, log in with the owner account.
- Create an event (title, optional date, description), then upload its photos.
- It appears under the **Events** tab. Visitors can browse photos and leave comments.

---
**Recap of who can do what** (enforced by Supabase, not just the UI):
- Visitors: view published events + photos, post comments.
- Owner (logged in): create/delete events, upload/delete photos, delete comments.
