-- Approved visitors and their pending requests. All access from the app
-- goes through the service-role client on the server (see
-- lib/supabase/admin.ts); RLS below denies anon/authenticated access by
-- default so a leaked anon key can't read either table.

create table approved_emails (
  email text primary key,
  name text not null,
  role text not null default 'family',
  created_at timestamptz not null default now()
);

create table access_requests (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  relationship text not null,
  status text not null default 'pending'
    check (status in ('pending', 'approved', 'declined')),
  created_at timestamptz not null default now(),
  reviewed_at timestamptz,
  reviewed_by text
);

alter table approved_emails enable row level security;
alter table access_requests enable row level security;
