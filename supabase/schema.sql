-- ============================================================
--  Sotari Foundation — Events feature schema
--  Run this in the Supabase dashboard:  SQL Editor → New query → paste → Run
-- ============================================================

create extension if not exists pgcrypto;

-- ---------- Tables ----------
create table if not exists public.events (
  id          uuid primary key default gen_random_uuid(),
  title       text not null,
  slug        text not null unique,
  description text,
  event_date  date,                         -- nullable: past OR future event
  cover_url   text,
  published   boolean not null default true,
  created_at  timestamptz not null default now()
);

create table if not exists public.event_media (
  id         uuid primary key default gen_random_uuid(),
  event_id   uuid not null references public.events(id) on delete cascade,
  url        text not null,
  caption    text,
  position   int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.comments (
  id          uuid primary key default gen_random_uuid(),
  event_id    uuid not null references public.events(id) on delete cascade,
  author_name text not null check (char_length(author_name) between 1 and 80),
  body        text not null check (char_length(body) between 1 and 2000),
  created_at  timestamptz not null default now()
);

create index if not exists event_media_event_id_idx on public.event_media(event_id);
create index if not exists comments_event_id_idx     on public.comments(event_id);

-- ---------- Row Level Security ----------
alter table public.events       enable row level security;
alter table public.event_media  enable row level security;
alter table public.comments     enable row level security;

-- Events: anyone can read published; signed-in admin can do anything
drop policy if exists "events_read_published" on public.events;
create policy "events_read_published" on public.events
  for select using (published = true);

drop policy if exists "events_admin_all" on public.events;
create policy "events_admin_all" on public.events
  for all to authenticated using (true) with check (true);

-- Media: anyone can read; admin can manage
drop policy if exists "media_read" on public.event_media;
create policy "media_read" on public.event_media
  for select using (true);

drop policy if exists "media_admin_all" on public.event_media;
create policy "media_admin_all" on public.event_media
  for all to authenticated using (true) with check (true);

-- Comments: anyone can read + post; admin can delete (moderate)
drop policy if exists "comments_read" on public.comments;
create policy "comments_read" on public.comments
  for select using (true);

drop policy if exists "comments_insert" on public.comments;
create policy "comments_insert" on public.comments
  for insert to anon, authenticated with check (
    char_length(body) between 1 and 2000
    and char_length(author_name) between 1 and 80
  );

drop policy if exists "comments_admin_delete" on public.comments;
create policy "comments_admin_delete" on public.comments
  for delete to authenticated using (true);

-- ---------- Storage bucket for event images ----------
insert into storage.buckets (id, name, public)
values ('event-images', 'event-images', true)
on conflict (id) do nothing;

drop policy if exists "event_images_read" on storage.objects;
create policy "event_images_read" on storage.objects
  for select using (bucket_id = 'event-images');

drop policy if exists "event_images_upload" on storage.objects;
create policy "event_images_upload" on storage.objects
  for insert to authenticated with check (bucket_id = 'event-images');

drop policy if exists "event_images_delete" on storage.objects;
create policy "event_images_delete" on storage.objects
  for delete to authenticated using (bucket_id = 'event-images');
