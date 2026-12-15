-- DIGITEE WORLD Supabase Database Schema
-- Run this in your Supabase SQL Editor when connecting a live Supabase project.

create extension if not exists "pgcrypto";

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  phone text not null,
  business_name text,
  city text default 'Kota, Rajasthan',
  service_interest text not null,
  budget_range text,
  project_requirements text,
  source_page text default '/',
  status text not null default 'new' check (status in ('new', 'contacted', 'qualified', 'proposal_sent', 'won', 'archived'))
);

create index if not exists leads_created_at_idx on public.leads (created_at desc);
create index if not exists leads_service_idx on public.leads (service_interest);

create table if not exists public.portfolio_projects (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  slug text unique not null,
  title text not null,
  industry text not null,
  category text not null,
  summary text not null,
  challenge text,
  strategy text,
  deliverables jsonb default '[]'::jsonb,
  cover_image_url text,
  is_featured boolean default false,
  is_published boolean default true
);

-- Enable Row Level Security
alter table public.leads enable row level security;
alter table public.portfolio_projects enable row level security;

-- Public can submit leads only through server API or insert policy if desired;
-- keeping leads private to authenticated/service role by default.
create policy "Service role manages leads"
  on public.leads
  for all
  using (auth.role() = 'service_role')
  with check (auth.role() = 'service_role');

create policy "Public can read published portfolio projects"
  on public.portfolio_projects
  for select
  using (is_published = true);
