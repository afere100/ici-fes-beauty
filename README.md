# Intake Form Template — Arabic RTL Beauty Salon

A reusable Arabic RTL intake form (استمارة نقاط الانطلاق) built with Next.js, Supabase, and Vercel.

---

## How to use for a new client

### Step 1 — Create a new repo from this template
1. Go to https://github.com/afere100/giulia-beauty-salon
2. Click **"Use this template"** → **"Create a new repository"**
3. Name it after the new client (e.g. `sara-beauty-salon`)

### Step 2 — Edit `config.ts`
Open the file `config.ts` in the root and change:
```ts
salonName: "New Salon Name",
formTitle: "استمارة نقاط الانطلاق",   // change if needed
colors: {
  background: "#f5f4f0",
  header: "#1a1a2e",    // change to client's brand color
  accent: "#C9A84C",    // change to client's accent color
},
successMessage: "توصلنا باستمارتك — غادي نتواصلو معاك خلال 24 ساعة",
```

### Step 3 — Create a new Supabase project
1. Go to https://supabase.com → New project
2. In the SQL Editor, run the migration in `supabase/migration.sql`
3. Copy the **Project URL** and **Anon Key** from Project Settings → API

### Step 4 — Deploy to Vercel
1. Go to https://vercel.com/new → Import the new GitHub repo
2. Add these environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL` = your new project URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = your new anon key
3. Click Deploy

That's it — the form is live for the new client.

---

## Supabase table

All submissions are stored in the `submissions` table with these columns:

| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Auto-generated unique ID |
| created_at | timestamp | Submission time |
| full_name | text | الاسم الكامل |
| phone | text | الهاتف / واتساب |
| email | text | البريد الإلكتروني |
| salon_address | text | عنوان الصالون |
| current_situation | text | الوضعية الحالية |
| weekly_clients | text | عدد الزبائن أسبوعياً |
| most_requested_service | text | الخدمة الأكثر طلباً |
| how_get_clients | text | كيف تجلبين الزبائن |
| goal_6_months | text | الهدف خلال 6 أشهر |
| most_want_to_improve | text | ما تريدين تحسينه |
| ideal_outcome | text | النتيجة المثالية |
| has_facebook_page | text | صفحة فيسبوك |
| instagram_link | text | رابط إنستغرام |
| has_business_manager | text | Business Manager |
| bank_card_linked | text | بطاقة بنكية |
| daily_ads_budget | text | ميزانية الإعلانات |
| additional_notes | text | ملاحظات إضافية |
