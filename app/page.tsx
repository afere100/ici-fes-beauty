'use client'

import { useState, FormEvent } from 'react'
import config from '@/config'

interface FormData {
  full_name: string
  phone: string
  email: string
  salon_address: string
  current_situation: string
  weekly_clients: string
  most_requested_service: string
  how_get_clients: string
  goal_6_months: string
  most_want_to_improve: string
  ideal_outcome: string
  has_facebook_page: string
  instagram_link: string
  has_business_manager: string
  bank_card_linked: string
  daily_ads_budget: string
  additional_notes: string
}

interface Errors {
  full_name?: string
  phone?: string
  email?: string
  salon_address?: string
}

const initialData: FormData = {
  full_name: '',
  phone: '',
  email: '',
  salon_address: '',
  current_situation: '',
  weekly_clients: '',
  most_requested_service: '',
  how_get_clients: '',
  goal_6_months: '',
  most_want_to_improve: '',
  ideal_outcome: '',
  has_facebook_page: '',
  instagram_link: '',
  has_business_manager: '',
  bank_card_linked: '',
  daily_ads_budget: '',
  additional_notes: '',
}

export default function Home() {
  const [form, setForm] = useState<FormData>(initialData)
  const [errors, setErrors] = useState<Errors>({})
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [serverError, setServerError] = useState('')

  function set(field: keyof FormData, value: string) {
    setForm(prev => ({ ...prev, [field]: value }))
    if (errors[field as keyof Errors]) {
      setErrors(prev => ({ ...prev, [field]: undefined }))
    }
  }

  function validate(): boolean {
    const newErrors: Errors = {}
    if (!form.full_name.trim()) newErrors.full_name = config.requiredFields.full_name
    if (!form.phone.trim()) newErrors.phone = config.requiredFields.phone
    if (!form.email.trim()) newErrors.email = config.requiredFields.email
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = 'البريد الإلكتروني غير صحيح'
    if (!form.salon_address.trim()) newErrors.salon_address = config.requiredFields.salon_address
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!validate()) return
    setSubmitting(true)
    setServerError('')
    try {
      const res = await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) {
        const data = await res.json()
        setServerError(data.error || 'حدث خطأ، يرجى المحاولة مجدداً')
      } else {
        setSubmitted(true)
      }
    } catch {
      setServerError('حدث خطأ في الاتصال، يرجى المحاولة مجدداً')
    } finally {
      setSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <main className="min-h-screen flex items-center justify-center p-6" style={{ backgroundColor: config.colors.background }}>
        <div className="bg-white rounded-2xl shadow-lg p-10 max-w-md w-full text-center">
          <div className="text-6xl mb-4">🙏</div>
          <h2 className="text-2xl font-bold mb-3" style={{ color: config.colors.header }}>
            شكراً
          </h2>
          <p className="text-lg leading-relaxed" style={{ color: '#444' }}>
            {config.successMessage}
          </p>
          <div className="mt-6 h-1 rounded-full mx-auto w-20" style={{ backgroundColor: config.colors.accent }} />
        </div>
      </main>
    )
  }

  const inputClass = (error?: string) =>
    `w-full rounded-lg border px-4 py-3 text-right bg-white focus:outline-none focus:ring-2 transition-colors ${
      error
        ? 'border-red-400 focus:ring-red-200'
        : 'border-gray-200 focus:ring-yellow-200 focus:border-yellow-400'
    }`

  const selectClass =
    'w-full rounded-lg border border-gray-200 px-4 py-3 text-right bg-white focus:outline-none focus:ring-2 focus:ring-yellow-200 focus:border-yellow-400 transition-colors cursor-pointer'

  const textareaClass =
    'w-full rounded-lg border border-gray-200 px-4 py-3 text-right bg-white focus:outline-none focus:ring-2 focus:ring-yellow-200 focus:border-yellow-400 transition-colors resize-y min-h-[100px]'

  const labelClass = 'block text-sm font-semibold mb-1.5'

  const sectionStyle = {
    backgroundColor: 'white',
    borderRadius: '1rem',
    padding: '1.75rem',
    boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
    marginBottom: '1.5rem',
  }

  const sectionTitleStyle = {
    color: config.colors.header,
    fontSize: '1.125rem',
    fontWeight: 700,
    marginBottom: '1.25rem',
    paddingBottom: '0.75rem',
    borderBottom: `2px solid ${config.colors.accent}`,
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  }

  return (
    <main dir="rtl" style={{ backgroundColor: config.colors.background, minHeight: '100vh', paddingBottom: '3rem' }}>
      {/* Header */}
      <header style={{ backgroundColor: config.colors.header, padding: '2rem 1.5rem', textAlign: 'center', marginBottom: '2rem' }}>
        <p style={{ color: config.colors.accent, fontSize: '0.85rem', letterSpacing: '0.1em', marginBottom: '0.5rem', textTransform: 'uppercase' }}>
          {config.salonName}
        </p>
        <h1 style={{ color: 'white', fontSize: 'clamp(1.5rem, 4vw, 2rem)', fontWeight: 800, margin: 0 }}>
          {config.formTitle}
        </h1>
        <div style={{ width: '60px', height: '3px', backgroundColor: config.colors.accent, margin: '1rem auto 0' }} />
      </header>

      <form onSubmit={handleSubmit} className="max-w-2xl mx-auto px-4" noValidate>

        {/* Section 1 */}
        <div style={sectionStyle}>
          <h2 style={sectionTitleStyle}>
            <span style={{ backgroundColor: config.colors.accent, color: 'white', borderRadius: '50%', width: '28px', height: '28px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', flexShrink: 0 }}>١</span>
            المعلومات الأساسية
          </h2>

          <div className="space-y-4">
            <div>
              <label className={labelClass} style={{ color: config.colors.header }}>
                الاسم الكامل <span style={{ color: config.colors.accent }}>*</span>
              </label>
              <input
                type="text"
                value={form.full_name}
                onChange={e => set('full_name', e.target.value)}
                className={inputClass(errors.full_name)}
                placeholder="أدخل اسمك الكامل"
              />
              {errors.full_name && <p className="text-red-500 text-sm mt-1">{errors.full_name}</p>}
            </div>

            <div>
              <label className={labelClass} style={{ color: config.colors.header }}>
                الهاتف / واتساب <span style={{ color: config.colors.accent }}>*</span>
              </label>
              <input
                type="tel"
                value={form.phone}
                onChange={e => set('phone', e.target.value)}
                className={inputClass(errors.phone)}
                placeholder="06XXXXXXXX"
              />
              {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
            </div>

            <div>
              <label className={labelClass} style={{ color: config.colors.header }}>
                البريد الإلكتروني <span style={{ color: config.colors.accent }}>*</span>
              </label>
              <input
                type="email"
                value={form.email}
                onChange={e => set('email', e.target.value)}
                className={inputClass(errors.email)}
                placeholder="example@email.com"
                dir="ltr"
              />
              {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
            </div>

            <div>
              <label className={labelClass} style={{ color: config.colors.header }}>
                عنوان الصالون <span style={{ color: config.colors.accent }}>*</span>
              </label>
              <input
                type="text"
                value={form.salon_address}
                onChange={e => set('salon_address', e.target.value)}
                className={inputClass(errors.salon_address)}
                placeholder="المدينة، الحي، الشارع..."
              />
              {errors.salon_address && <p className="text-red-500 text-sm mt-1">{errors.salon_address}</p>}
            </div>
          </div>
        </div>

        {/* Section 2 */}
        <div style={sectionStyle}>
          <h2 style={sectionTitleStyle}>
            <span style={{ backgroundColor: config.colors.accent, color: 'white', borderRadius: '50%', width: '28px', height: '28px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', flexShrink: 0 }}>٢</span>
            الوضعية الحالية
          </h2>

          <div className="space-y-4">
            <div>
              <label className={labelClass} style={{ color: config.colors.header }}>وصف الوضع الحالي</label>
              <textarea
                value={form.current_situation}
                onChange={e => set('current_situation', e.target.value)}
                className={textareaClass}
                placeholder="صفي وضع صالونك الحالي..."
              />
            </div>

            <div>
              <label className={labelClass} style={{ color: config.colors.header }}>عدد الزبائن في الأسبوع</label>
              <select
                value={form.weekly_clients}
                onChange={e => set('weekly_clients', e.target.value)}
                className={selectClass}
              >
                <option value="">— اختاري —</option>
                <option value="أقل من 10">أقل من 10</option>
                <option value="10-20">10-20</option>
                <option value="20-40">20-40</option>
                <option value="أكثر من 40">أكثر من 40</option>
              </select>
            </div>

            <div>
              <label className={labelClass} style={{ color: config.colors.header }}>الخدمة الأكثر طلباً</label>
              <select
                value={form.most_requested_service}
                onChange={e => set('most_requested_service', e.target.value)}
                className={selectClass}
              >
                <option value="">— اختاري —</option>
                <option value="كوافير">كوافير</option>
                <option value="ميكياج">ميكياج</option>
                <option value="عروس">عروس</option>
                <option value="مانيكير">مانيكير</option>
                <option value="عناية بالبشرة">عناية بالبشرة</option>
                <option value="كل الخدمات">كل الخدمات</option>
              </select>
            </div>

            <div>
              <label className={labelClass} style={{ color: config.colors.header }}>كيف تجلبين الزبائن حالياً؟</label>
              <textarea
                value={form.how_get_clients}
                onChange={e => set('how_get_clients', e.target.value)}
                className={textareaClass}
                placeholder="مثلاً: التوصية، السوشيال ميديا، الإعلانات..."
              />
            </div>
          </div>
        </div>

        {/* Section 3 */}
        <div style={sectionStyle}>
          <h2 style={sectionTitleStyle}>
            <span style={{ backgroundColor: config.colors.accent, color: 'white', borderRadius: '50%', width: '28px', height: '28px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', flexShrink: 0 }}>٣</span>
            الهدف والتوقعات
          </h2>

          <div className="space-y-4">
            <div>
              <label className={labelClass} style={{ color: config.colors.header }}>هدفك خلال 6 أشهر</label>
              <textarea
                value={form.goal_6_months}
                onChange={e => set('goal_6_months', e.target.value)}
                className={textareaClass}
                placeholder="ما الذي تريدين تحقيقه..."
              />
            </div>

            <div>
              <label className={labelClass} style={{ color: config.colors.header }}>ما الذي تريدين تحسينه أكثر؟</label>
              <select
                value={form.most_want_to_improve}
                onChange={e => set('most_want_to_improve', e.target.value)}
                className={selectClass}
              >
                <option value="">— اختاري —</option>
                <option value="عدد الزبناء الجدد">عدد الزبناء الجدد</option>
                <option value="الحجوزات المسبقة">الحجوزات المسبقة</option>
                <option value="الظهور أونلاين">الظهور أونلاين</option>
                <option value="كل هذا">كل هذا</option>
              </select>
            </div>

            <div>
              <label className={labelClass} style={{ color: config.colors.header }}>النتيجة المثالية التي تحلمين بها</label>
              <textarea
                value={form.ideal_outcome}
                onChange={e => set('ideal_outcome', e.target.value)}
                className={textareaClass}
                placeholder="صفي النتيجة التي تريدين الوصول إليها..."
              />
            </div>
          </div>
        </div>

        {/* Section 4 */}
        <div style={sectionStyle}>
          <h2 style={sectionTitleStyle}>
            <span style={{ backgroundColor: config.colors.accent, color: 'white', borderRadius: '50%', width: '28px', height: '28px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', flexShrink: 0 }}>٤</span>
            المعلومات التقنية
          </h2>

          <div className="space-y-4">
            <div>
              <label className={labelClass} style={{ color: config.colors.header }}>هل عندك صفحة فيسبوك؟</label>
              <select
                value={form.has_facebook_page}
                onChange={e => set('has_facebook_page', e.target.value)}
                className={selectClass}
              >
                <option value="">— اختاري —</option>
                <option value="أه">أه</option>
                <option value="لا">لا</option>
              </select>
            </div>

            <div>
              <label className={labelClass} style={{ color: config.colors.header }}>رابط إنستغرام</label>
              <input
                type="text"
                value={form.instagram_link}
                onChange={e => set('instagram_link', e.target.value)}
                className={inputClass()}
                placeholder="instagram.com/..."
                dir="ltr"
              />
            </div>

            <div>
              <label className={labelClass} style={{ color: config.colors.header }}>هل عندك Facebook Business Manager؟</label>
              <select
                value={form.has_business_manager}
                onChange={e => set('has_business_manager', e.target.value)}
                className={selectClass}
              >
                <option value="">— اختاري —</option>
                <option value="أه">أه</option>
                <option value="لا">لا</option>
                <option value="ماعرفتش">ماعرفتش</option>
              </select>
            </div>

            <div>
              <label className={labelClass} style={{ color: config.colors.header }}>هل ربطتي بطاقة بنكية بفيسبوك؟</label>
              <select
                value={form.bank_card_linked}
                onChange={e => set('bank_card_linked', e.target.value)}
                className={selectClass}
              >
                <option value="">— اختاري —</option>
                <option value="أه">أه</option>
                <option value="لا">لا</option>
                <option value="ماعرفتش">ماعرفتش</option>
              </select>
            </div>

            <div>
              <label className={labelClass} style={{ color: config.colors.header }}>ميزانية الإعلانات اليومية</label>
              <select
                value={form.daily_ads_budget}
                onChange={e => set('daily_ads_budget', e.target.value)}
                className={selectClass}
              >
                <option value="">— اختاري —</option>
                <option value="20-30 درهم/يوم">20-30 درهم/يوم</option>
                <option value="30-50 درهم/يوم">30-50 درهم/يوم</option>
                <option value="50-100 درهم/يوم">50-100 درهم/يوم</option>
                <option value="أكثر من 100 درهم/يوم">أكثر من 100 درهم/يوم</option>
              </select>
            </div>
          </div>
        </div>

        {/* Section 5 */}
        <div style={sectionStyle}>
          <h2 style={sectionTitleStyle}>
            <span style={{ backgroundColor: config.colors.accent, color: 'white', borderRadius: '50%', width: '28px', height: '28px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', flexShrink: 0 }}>٥</span>
            ملاحظات إضافية
          </h2>

          <div>
            <label className={labelClass} style={{ color: config.colors.header }}>أي شيء آخر تريدين إضافته؟</label>
            <textarea
              value={form.additional_notes}
              onChange={e => set('additional_notes', e.target.value)}
              className={textareaClass}
              style={{ minHeight: '120px' }}
              placeholder="ملاحظات، أسئلة، أو أي معلومة إضافية..."
            />
          </div>
        </div>

        {serverError && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4 text-red-600 text-sm text-center">
            {serverError}
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          style={{
            width: '100%',
            backgroundColor: submitting ? '#a88b3a' : config.colors.accent,
            color: 'white',
            border: 'none',
            borderRadius: '0.75rem',
            padding: '1rem 2rem',
            fontSize: '1.1rem',
            fontWeight: 700,
            cursor: submitting ? 'not-allowed' : 'pointer',
            transition: 'all 0.2s',
            boxShadow: '0 4px 15px rgba(201,168,76,0.35)',
            marginBottom: '2rem',
          }}
        >
          {submitting ? 'جاري الإرسال...' : 'إرسال الاستمارة ✓'}
        </button>
      </form>
    </main>
  )
}
