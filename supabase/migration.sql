-- Run this in your new Supabase project's SQL Editor
-- (Project → SQL Editor → New query → paste → Run)

CREATE TABLE submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz DEFAULT now(),
  full_name text NOT NULL,
  phone text NOT NULL,
  email text NOT NULL,
  salon_address text NOT NULL,
  current_situation text,
  weekly_clients text,
  most_requested_service text,
  how_get_clients text,
  goal_6_months text,
  most_want_to_improve text,
  ideal_outcome text,
  has_facebook_page text,
  instagram_link text,
  has_business_manager text,
  bank_card_linked text,
  daily_ads_budget text,
  additional_notes text
);

ALTER TABLE submissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow insert from anon" ON submissions
  FOR INSERT TO anon WITH CHECK (true);
