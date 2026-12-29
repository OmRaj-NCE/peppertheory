-- Optional Supabase table for Pepper Theory contact enquiries
-- Run in Supabase SQL Editor when enabling SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY

create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  business_name text,
  email text not null,
  whatsapp text not null,
  industry text not null,
  services text[] not null default '{}',
  budget text,
  timeline text,
  description text not null,
  existing_presence text,
  consent boolean not null default false
);

-- Enable RLS and deny public anon access; server inserts via service_role key only.
alter table public.enquiries enable row level security;
