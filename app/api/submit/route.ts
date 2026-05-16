import { createClient } from '@supabase/supabase-js'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (!supabaseUrl || !supabaseKey) {
    return NextResponse.json({ error: 'Server configuration error' }, { status: 500 })
  }

  const supabase = createClient(supabaseUrl, supabaseKey)

  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
  }

  const {
    full_name,
    phone,
    email,
    salon_address,
    current_situation,
    weekly_clients,
    most_requested_service,
    how_get_clients,
    goal_6_months,
    most_want_to_improve,
    ideal_outcome,
    has_facebook_page,
    instagram_link,
    has_business_manager,
    bank_card_linked,
    daily_ads_budget,
    additional_notes,
  } = body

  if (!full_name || !phone || !email || !salon_address) {
    return NextResponse.json({ error: 'الحقول الإلزامية مطلوبة' }, { status: 400 })
  }

  const { error } = await supabase.from('submissions').insert([
    {
      full_name,
      phone,
      email,
      salon_address,
      current_situation: current_situation || null,
      weekly_clients: weekly_clients || null,
      most_requested_service: most_requested_service || null,
      how_get_clients: how_get_clients || null,
      goal_6_months: goal_6_months || null,
      most_want_to_improve: most_want_to_improve || null,
      ideal_outcome: ideal_outcome || null,
      has_facebook_page: has_facebook_page || null,
      instagram_link: instagram_link || null,
      has_business_manager: has_business_manager || null,
      bank_card_linked: bank_card_linked || null,
      daily_ads_budget: daily_ads_budget || null,
      additional_notes: additional_notes || null,
    },
  ])

  if (error) {
    console.error('Supabase error:', error)
    return NextResponse.json({ error: 'حدث خطأ في حفظ البيانات' }, { status: 500 })
  }

  return NextResponse.json({ success: true }, { status: 200 })
}
