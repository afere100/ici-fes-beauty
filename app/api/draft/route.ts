import { NextRequest, NextResponse } from 'next/server'
import { getSupabase } from '../../lib/supabaseServer'

export async function GET(req: NextRequest) {
  const sessionId = req.nextUrl.searchParams.get('session_id')
  if (!sessionId) {
    return NextResponse.json({ error: 'session_id manquant.' }, { status: 400 })
  }

  const supabase = getSupabase()
  if (!supabase) {
    return NextResponse.json({ error: 'Configuration serveur manquante.' }, { status: 500 })
  }

  const { data, error } = await supabase.rpc('get_intake_draft', { p_session_id: sessionId })

  if (error) {
    console.error('get_intake_draft error:', error)
    return NextResponse.json({ error: 'Erreur lors de la récupération du brouillon.' }, { status: 500 })
  }

  const row = Array.isArray(data) ? data[0] : null
  return NextResponse.json({ draft: row || null }, { status: 200 })
}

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

  const { session_id, current_step, language, hp_field } = body

  if (!session_id || typeof session_id !== 'string') {
    return NextResponse.json({ error: 'session_id manquant.' }, { status: 400 })
  }

  // Honeypot: bots that fill this hidden field get a fake success, nothing is written.
  if (typeof hp_field === 'string' && hp_field.trim()) {
    return NextResponse.json({ success: true }, { status: 200 })
  }

  const { data, error } = await supabase.rpc('upsert_intake', {
    p_session_id: session_id,
    p_status: 'draft',
    p_current_step: Number(current_step) || 1,
    p_language: language === 'ar' ? 'ar' : 'fr',
    p_confirm_replace: false,
    p_company_name: str(body.company_name),
    p_contact_name: str(body.contact_name),
    p_contact_email: str(body.contact_email),
    p_contact_phone: str(body.contact_phone),
    p_has_website: bool(body.has_website),
    p_website_url: str(body.website_url),
    p_website_host_provider: str(body.website_host_provider),
    p_website_admin_email: str(body.website_admin_email),
    p_has_meta_business_manager: bool(body.has_meta_business_manager),
    p_meta_team_email: str(body.meta_team_email),
    p_has_developer: bool(body.has_developer),
    p_developer_name: str(body.developer_name),
    p_developer_contact: str(body.developer_contact),
    p_has_client_database: bool(body.has_client_database),
    p_client_database_type: str(body.client_database_type),
    p_client_database_drive_link: str(body.client_database_drive_link),
    p_has_media_library: bool(body.has_media_library),
    p_media_library_drive_link: str(body.media_library_drive_link),
    p_additional_notes: str(body.additional_notes),
    p_ideal_client_description: str(body.ideal_client_description),
    p_service_description_benefit: str(body.service_description_benefit),
    p_service_price: str(body.service_price),
    p_service_delivery_method: str(body.service_delivery_method),
    p_competitive_advantages: Array.isArray(body.competitive_advantages) ? body.competitive_advantages : [],
    p_competitive_disadvantage: str(body.competitive_disadvantage),
    p_daily_ad_budget: num(body.daily_ad_budget),
  })

  if (error) {
    console.error('upsert_intake (draft) error:', error)
    return NextResponse.json({ error: 'Erreur lors de la sauvegarde.' }, { status: 500 })
  }

  return NextResponse.json({ result: data }, { status: 200 })
}

function str(v: unknown): string | null {
  if (typeof v !== 'string') return null
  return v.trim() ? v : null
}

function bool(v: unknown): boolean | null {
  return typeof v === 'boolean' ? v : null
}

function num(v: unknown): number | null {
  if (v === null || v === undefined || v === '') return null
  const n = Number(v)
  return isNaN(n) ? null : n
}
