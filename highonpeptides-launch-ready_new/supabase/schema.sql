-- HighOnPeptides directory schema. Run in the Supabase SQL editor before launch.
create extension if not exists pgcrypto;

create table if not exists public.businesses (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text not null,
  public_description text,
  country text not null,
  region text not null,
  category text not null,
  website text not null,
  logo_url text,
  status text not null default 'draft' check (status in ('draft','published','suspended','rejected')),
  verification_status text not null default 'listed' check (verification_status in ('listed','business_verified','documentation_reviewed')),
  sponsored boolean not null default false,
  sponsor_placement text check (sponsor_placement in ('homepage','regional','category')),
  sponsor_starts_at timestamptz,
  sponsor_ends_at timestamptz,
  regions_served text[] not null default '{}',
  last_reviewed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.listing_submissions (
  id uuid primary key default gen_random_uuid(),
  business_name text not null,
  website text not null,
  contact_email text not null,
  contact_name text,
  country text not null,
  category text not null,
  description text not null,
  regions_served text[] not null default '{}',
  source text not null default 'website',
  status text not null default 'pending' check (status in ('pending','in_review','approved','rejected')),
  admin_notes text,
  created_at timestamptz not null default now()
);

create table if not exists public.listing_claims (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses(id) on delete cascade,
  claimant_name text not null,
  claimant_email text not null,
  evidence_url text,
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  admin_notes text,
  created_at timestamptz not null default now()
);

create table if not exists public.listing_reports (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses(id) on delete cascade,
  reporter_email text,
  reason text not null,
  details text,
  status text not null default 'open' check (status in ('open','reviewing','resolved','dismissed')),
  created_at timestamptz not null default now()
);

create table if not exists public.sponsorship_enquiries (
  id uuid primary key default gen_random_uuid(),
  business_name text not null,
  contact_name text,
  contact_email text not null,
  placement text not null,
  region text,
  category text,
  message text,
  status text not null default 'new',
  created_at timestamptz not null default now()
);

create index if not exists businesses_public_directory_idx on public.businesses(status, sponsored desc, name);
create index if not exists businesses_region_idx on public.businesses(region);
create index if not exists businesses_category_idx on public.businesses(category);
create index if not exists submissions_status_idx on public.listing_submissions(status, created_at desc);

alter table public.businesses enable row level security;
alter table public.listing_submissions enable row level security;
alter table public.listing_claims enable row level security;
alter table public.listing_reports enable row level security;
alter table public.sponsorship_enquiries enable row level security;

-- Public read access is restricted to published directory entries. Writes are server-side only.
drop policy if exists "Public can read published businesses" on public.businesses;
create policy "Public can read published businesses" on public.businesses for select using (status = 'published');
-- No public insert/select policies on submissions, claims, reports or sponsorship enquiries.
-- Use the service-role key only in server-side route handlers; never expose it to the browser.


create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  topic text not null default 'General enquiry',
  message text not null,
  status text not null default 'new',
  created_at timestamptz not null default now()
);
alter table public.contact_messages enable row level security;
-- Contact messages are inserted only by the server-side service role.
