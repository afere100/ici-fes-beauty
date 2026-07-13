-- Run this in your Supabase project's SQL Editor
-- (Project → SQL Editor → New query → paste → Run)
--
-- This table stores both in-progress drafts (status = 'draft', saved
-- automatically as the client moves between wizard steps) and final
-- answers (status = 'completed'). Columns are nullable because a partial
-- draft may not have every field filled in yet — required-field
-- validation happens in the app, not the database.

create table intake_submissions (
  id uuid primary key default gen_random_uuid(),
  session_id text unique not null,
  status text not null default 'draft',
  current_step integer not null default 1,
  language text not null default 'fr',
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  company_name text,
  contact_name text,
  contact_email text,
  contact_phone text,
  has_website boolean,
  website_url text,
  website_host_provider text,
  website_admin_email text,
  has_meta_business_manager boolean,
  meta_team_email text,
  has_developer boolean,
  developer_name text,
  developer_contact text,
  has_client_database boolean,
  client_database_type text,
  client_database_drive_link text,
  has_media_library boolean,
  media_library_drive_link text,
  additional_notes text,
  ideal_client_description text,
  service_description_benefit text,
  service_price text,
  service_delivery_method text,
  competitive_advantages jsonb,
  competitive_disadvantage text,
  daily_ad_budget numeric
);

create index intake_submissions_email_idx on intake_submissions (lower(contact_email));

alter table intake_submissions enable row level security;

-- No policy grants direct table access to the public "anon" role. The anon
-- key is meant to be embeddable client-side (Supabase's own design), so
-- direct select/update/insert access would let anyone holding it read or
-- modify every client's data. Instead, the app talks to this table only
-- through the two narrowly-scoped functions below.
revoke all on intake_submissions from anon, authenticated;

-- Fetch exactly one draft, scoped to the caller's own (unguessable) session_id.
create or replace function public.get_intake_draft(p_session_id text)
returns setof intake_submissions
language sql
security definer
set search_path = public
as $$
  select * from intake_submissions where session_id = p_session_id limit 1;
$$;

grant execute on function public.get_intake_draft(text) to anon;

-- Upsert a draft or final submission by session_id. When finalizing
-- (p_status = 'completed') and another session already has a completed
-- submission for the same email, returns 'duplicate' instead of writing,
-- unless p_confirm_replace is true (in which case the old row is removed
-- and replaced by this one).
create or replace function public.upsert_intake(
  p_session_id text,
  p_status text,
  p_current_step integer,
  p_language text,
  p_confirm_replace boolean,
  p_company_name text,
  p_contact_name text,
  p_contact_email text,
  p_contact_phone text,
  p_has_website boolean,
  p_website_url text,
  p_website_host_provider text,
  p_website_admin_email text,
  p_has_meta_business_manager boolean,
  p_meta_team_email text,
  p_has_developer boolean,
  p_developer_name text,
  p_developer_contact text,
  p_has_client_database boolean,
  p_client_database_type text,
  p_client_database_drive_link text,
  p_has_media_library boolean,
  p_media_library_drive_link text,
  p_additional_notes text,
  p_ideal_client_description text,
  p_service_description_benefit text,
  p_service_price text,
  p_service_delivery_method text,
  p_competitive_advantages jsonb,
  p_competitive_disadvantage text,
  p_daily_ad_budget numeric
) returns text
language plpgsql
security definer
set search_path = public
as $$
declare
  existing_id uuid;
begin
  if p_status = 'completed' and p_contact_email is not null then
    select id into existing_id
      from intake_submissions
     where lower(contact_email) = lower(p_contact_email)
       and status = 'completed'
       and session_id <> p_session_id
     limit 1;

    if existing_id is not null and not p_confirm_replace then
      return 'duplicate';
    end if;
  end if;

  insert into intake_submissions (
    session_id, status, current_step, language, updated_at,
    company_name, contact_name, contact_email, contact_phone,
    has_website, website_url, website_host_provider, website_admin_email,
    has_meta_business_manager, meta_team_email,
    has_developer, developer_name, developer_contact,
    has_client_database, client_database_type, client_database_drive_link,
    has_media_library, media_library_drive_link,
    additional_notes,
    ideal_client_description, service_description_benefit, service_price, service_delivery_method,
    competitive_advantages, competitive_disadvantage, daily_ad_budget
  ) values (
    p_session_id, p_status, p_current_step, p_language, now(),
    p_company_name, p_contact_name, p_contact_email, p_contact_phone,
    p_has_website, p_website_url, p_website_host_provider, p_website_admin_email,
    p_has_meta_business_manager, p_meta_team_email,
    p_has_developer, p_developer_name, p_developer_contact,
    p_has_client_database, p_client_database_type, p_client_database_drive_link,
    p_has_media_library, p_media_library_drive_link,
    p_additional_notes,
    p_ideal_client_description, p_service_description_benefit, p_service_price, p_service_delivery_method,
    p_competitive_advantages, p_competitive_disadvantage, p_daily_ad_budget
  )
  on conflict (session_id) do update set
    status = excluded.status,
    current_step = excluded.current_step,
    language = excluded.language,
    updated_at = now(),
    company_name = excluded.company_name,
    contact_name = excluded.contact_name,
    contact_email = excluded.contact_email,
    contact_phone = excluded.contact_phone,
    has_website = excluded.has_website,
    website_url = excluded.website_url,
    website_host_provider = excluded.website_host_provider,
    website_admin_email = excluded.website_admin_email,
    has_meta_business_manager = excluded.has_meta_business_manager,
    meta_team_email = excluded.meta_team_email,
    has_developer = excluded.has_developer,
    developer_name = excluded.developer_name,
    developer_contact = excluded.developer_contact,
    has_client_database = excluded.has_client_database,
    client_database_type = excluded.client_database_type,
    client_database_drive_link = excluded.client_database_drive_link,
    has_media_library = excluded.has_media_library,
    media_library_drive_link = excluded.media_library_drive_link,
    additional_notes = excluded.additional_notes,
    ideal_client_description = excluded.ideal_client_description,
    service_description_benefit = excluded.service_description_benefit,
    service_price = excluded.service_price,
    service_delivery_method = excluded.service_delivery_method,
    competitive_advantages = excluded.competitive_advantages,
    competitive_disadvantage = excluded.competitive_disadvantage,
    daily_ad_budget = excluded.daily_ad_budget;

  if existing_id is not null and p_confirm_replace then
    delete from intake_submissions where id = existing_id;
  end if;

  return 'ok';
end;
$$;

grant execute on function public.upsert_intake(
  text, text, integer, text, boolean,
  text, text, text, text,
  boolean, text, text, text,
  boolean, text,
  boolean, text, text,
  boolean, text, text,
  boolean, text,
  text,
  text, text, text, text,
  jsonb, text, numeric
) to anon;
