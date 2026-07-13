-- Run this in your Supabase project's SQL Editor
-- (Project → SQL Editor → New query → paste → Run)

create table intake_submissions (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now(),
  company_name text not null,
  contact_name text not null,
  contact_email text not null,
  contact_phone text not null,
  has_website boolean not null,
  website_url text,
  website_host_provider text,
  website_admin_email text,
  has_meta_business_manager boolean not null,
  meta_team_email text,
  has_developer boolean not null,
  developer_name text,
  developer_contact text,
  has_client_database boolean not null,
  client_database_type text,
  client_database_drive_link text,
  has_media_library boolean not null,
  media_library_drive_link text,
  additional_notes text,
  ideal_client_description text not null,
  service_description_benefit text not null,
  service_price text not null,
  service_delivery_method text not null,
  competitive_advantages jsonb not null,
  competitive_disadvantage text not null,
  daily_ad_budget numeric not null
);

alter table intake_submissions enable row level security;

-- Anyone with the public "anon" key can insert a submission (the form does this),
-- but nobody can read, update, or delete rows through the public key.
-- You can browse and export all submissions from the Supabase Table Editor,
-- which uses your own account's privileges, not the anon key.
create policy "Allow public insert" on intake_submissions
  for insert to anon with check (true);
