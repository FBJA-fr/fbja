-- Run once in the Supabase dashboard: SQL Editor > New query.

create table public.content (
  id uuid primary key default gen_random_uuid(),
  type text not null check (type in ('homepage', 'news', 'statement', 'event', 'pressItem', 'galleryImage', 'resource')),
  slug text,
  date date,
  data jsonb not null default '{}',
  published boolean not null default false,
  draft jsonb, -- unpublished {slug, date, data}; the columns above stay as the site shows them
  created_at timestamptz not null default now(),
  unique (type, slug)
);

-- No policies on purpose: only the site's server, with the secret key, reads or writes.
alter table public.content enable row level security;
grant select, insert, update, delete on public.content to service_role;

-- Files are public to anyone who has the link; uploads need a link signed by the server.
insert into storage.buckets (id, name, public, file_size_limit)
values ('media', 'media', true, 20971520);
