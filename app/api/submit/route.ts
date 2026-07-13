import { createClient } from '@supabase/supabase-js'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (!supabaseUrl || !supabaseKey) {
    return NextResponse.json({ error: 'Configuration serveur manquante.' }, { status: 500 })
  }

  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Requête invalide.' }, { status: 400 })
  }

  const {
    company_name,
    contact_name,
    contact_email,
    contact_phone,
    has_website,
    website_url,
    website_host_provider,
    website_admin_email,
    has_meta_business_manager,
    meta_team_email,
    has_developer,
    developer_name,
    developer_contact,
    has_client_database,
    client_database_type,
    client_database_drive_link,
    has_media_library,
    media_library_drive_link,
    additional_notes,
    ideal_client_description,
    service_description_benefit,
    service_price,
    service_delivery_method,
    competitive_advantages,
    competitive_disadvantage,
    daily_ad_budget,
  } = body

  const hasCoreFields =
    company_name &&
    contact_name &&
    contact_email &&
    contact_phone &&
    typeof has_website === 'boolean' &&
    typeof has_meta_business_manager === 'boolean' &&
    typeof has_developer === 'boolean' &&
    typeof has_client_database === 'boolean' &&
    typeof has_media_library === 'boolean' &&
    ideal_client_description &&
    service_description_benefit &&
    service_price &&
    service_delivery_method &&
    Array.isArray(competitive_advantages) &&
    competitive_advantages.length === 5 &&
    competitive_advantages.every(a => typeof a === 'string' && a.trim()) &&
    competitive_disadvantage &&
    daily_ad_budget !== undefined &&
    daily_ad_budget !== null &&
    !isNaN(Number(daily_ad_budget))

  if (!hasCoreFields) {
    return NextResponse.json(
      { error: 'Certains champs obligatoires sont manquants ou invalides.' },
      { status: 400 }
    )
  }

  const supabase = createClient(supabaseUrl, supabaseKey)

  const { error } = await supabase.from('intake_submissions').insert([
    {
      company_name,
      contact_name,
      contact_email,
      contact_phone,
      has_website,
      website_url: website_url || null,
      website_host_provider: website_host_provider || null,
      website_admin_email: website_admin_email || null,
      has_meta_business_manager,
      meta_team_email: meta_team_email || null,
      has_developer,
      developer_name: developer_name || null,
      developer_contact: developer_contact || null,
      has_client_database,
      client_database_type: client_database_type || null,
      client_database_drive_link: client_database_drive_link || null,
      has_media_library,
      media_library_drive_link: media_library_drive_link || null,
      additional_notes: additional_notes || null,
      ideal_client_description,
      service_description_benefit,
      service_price,
      service_delivery_method,
      competitive_advantages,
      competitive_disadvantage,
      daily_ad_budget: Number(daily_ad_budget),
    },
  ])

  if (error) {
    console.error('Supabase insert error:', error)
    return NextResponse.json({ error: "Erreur lors de l'enregistrement des données." }, { status: 500 })
  }

  return NextResponse.json({ success: true }, { status: 200 })
}
