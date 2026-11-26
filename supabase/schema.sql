-- USIU Off-Campus Guide: initial database schema
-- Run this in Supabase SQL Editor only after creating your Supabase project.

create extension if not exists pgcrypto;

create type public.user_role as enum ('student', 'business', 'admin');
create type public.listing_status as enum ('pending', 'approved', 'rejected', 'suspended');
create type public.review_status as enum ('pending', 'approved', 'rejected');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  role public.user_role not null default 'student',
  created_at timestamptz not null default now()
);

create table public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  created_at timestamptz not null default now()
);

create table public.businesses (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references public.profiles(id) on delete set null,
  category_id uuid references public.categories(id),
  name text not null,
  description text,
  address text,
  latitude double precision,
  longitude double precision,
  phone text,
  website_url text,
  price_level smallint check (price_level between 1 and 4),
  opening_hours jsonb not null default '{}'::jsonb,
  student_offer text,
  status public.listing_status not null default 'pending',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.reviews (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  rating smallint not null check (rating between 1 and 5),
  body text not null check (char_length(body) between 10 and 2000),
  status public.review_status not null default 'pending',
  created_at timestamptz not null default now(),
  unique (business_id, user_id)
);

create table public.saved_businesses (
  user_id uuid not null references public.profiles(id) on delete cascade,
  business_id uuid not null references public.businesses(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, business_id)
);

create table public.submissions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete set null,
  submission_type text not null check (submission_type in ('student_tip', 'business_enquiry')),
  payload jsonb not null default '{}'::jsonb,
  status text not null default 'pending' check (status in ('pending', 'reviewed', 'closed')),
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.businesses enable row level security;
alter table public.reviews enable row level security;
alter table public.saved_businesses enable row level security;
alter table public.submissions enable row level security;

-- Public visitors can see approved directory listings and approved reviews.
create policy "Anyone can view approved categories" on public.categories
  for select using (true);
create policy "Anyone can view approved businesses" on public.businesses
  for select using (status = 'approved');
create policy "Anyone can view approved reviews" on public.reviews
  for select using (status = 'approved');

-- Signed-in users can manage only their own profile and saved places.
create policy "Users can view own profile" on public.profiles
  for select to authenticated using (auth.uid() = id);
create policy "Users can update own profile" on public.profiles
  for update to authenticated using (auth.uid() = id) with check (auth.uid() = id);
create policy "Users can save own businesses" on public.saved_businesses
  for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Authenticated users may submit reviews, but cannot approve them.
create policy "Users can submit reviews as themselves" on public.reviews
  for insert to authenticated with check (auth.uid() = user_id and status = 'pending');

-- Authenticated users may submit tips or business enquiries.
create policy "Users can create submissions" on public.submissions
  for insert to authenticated with check (auth.uid() = user_id);

insert into public.categories (name) values
  ('Food'), ('Shopping'), ('Essentials'), ('Transport')
on conflict (name) do nothing;
