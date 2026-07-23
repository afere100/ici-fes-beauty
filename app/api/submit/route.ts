import { NextRequest, NextResponse } from 'next/server'
import { getSupabase } from '../../lib/supabaseServer'

export async function POST(req: NextRequest) {
  const supabase = getSupabase()
  if (!supabase) {
    return NextResponse.json({ error: 'Configuration serveur manquante.' }, { status: 500 })
  }

  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Requête invalide.' }, { status: 400 })
  }

  const { session_id, language, confirmReplace, hp_field } = body

  if (!session_id || typeof session_id !== 'string') {
    return NextResponse.json({ error: 'session_id manquant.' }, { status: 400 })
  }

  if (typeof hp_field === 'string' && hp_field.trim()) {
    return NextResponse.json({ success: true }, { status: 200 })
  }

  const {
    company_name,
    contact_name,
    contact_email,
    contact_phone,
    has_website,
    has_meta_business_manager,
    has_developer,
    has_client_database,
    has_media_library,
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

  const { data, error } = await supabase.rpc('upsert_intake', {
    p_session_id: session_id,
    p_status: 'completed',
    p_current_step: 4,
    p_language: language === 'ar' ? 'ar' : 'fr',
    p_confirm_replace: confirmReplace === true,
    p_company_name: str(body.company_name),
    p_contact_name: str(body.contact_name),
    p_contact_email: str(body.contact_email),
    p_contact_phone: str(body.contact_phone),
    p_has_website: body.has_website,
    p_website_url: str(body.website_url),
    p_website_host_provider: str(body.website_host_provider),
    p_website_admin_email: str(body.website_admin_email),
    p_has_meta_business_manager: body.has_meta_business_manager,
    p_meta_team_email: str(body.meta_team_email),
    p_has_developer: body.has_developer,
    p_developer_name: str(body.developer_name),
    p_developer_contact: str(body.developer_contact),
    p_has_client_database: body.has_client_database,
    p_client_database_type: str(body.client_database_type),
    p_client_database_drive_link: str(body.client_database_drive_link),
    p_has_media_library: body.has_media_library,
    p_media_library_drive_link: str(body.media_library_drive_link),
    p_additional_notes: str(body.additional_notes),
    p_ideal_client_description: body.ideal_client_description,
    p_service_description_benefit: body.service_description_benefit,
    p_service_price: body.service_price,
    p_service_delivery_method: body.service_delivery_method,
    p_competitive_advantages: competitive_advantages,
    p_competitive_disadvantage: body.competitive_disadvantage,
    p_daily_ad_budget: Number(daily_ad_budget),
  })

  if (error) {
    console.error('upsert_intake (submit) error:', error)
    return NextResponse.json({ error: "Erreur lors de l'enregistrement des données." }, { status: 500 })
  }

  if (data === 'duplicate') {
    return NextResponse.json({ duplicate: true }, { status: 409 })
  }

  try {
    await fetch('https://script.google.com/macros/s/AKfycbzhUpsquT1F7gq7Go4l-9-sPEFmTBrIrjiU7z42v4nz2Q6vEdprBmxKY4H3G6_vTkqpAg/exec', {
      method: 'POST',
      body: JSON.stringify({
        company_name,
        contact_name,
        contact_email,
        contact_phone,
        has_website,
        website_url: body.website_url,
        has_meta_business_manager,
        has_developer,
        has_client_database,
        has_media_library,
        ideal_client_description,
        service_description_benefit,
        service_price,
        service_delivery_method,
        competitive_advantages,
        competitive_disadvantage,
        daily_ad_budget,
      }),
      headers: { 'Content-Type': 'text/plain' },
    })
  } catch (err) {
    console.error('Google Sheets sync failed:', err)
  }

  return NextResponse.json({ success: true }, { status: 200 })
}

function str(v: unknown): string | null {
  if (typeof v !== 'string') return null
  return v.trim() ? v : null
}
