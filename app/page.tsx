'use client'

import { useEffect, useState } from 'react'
import { translations, Lang } from './lib/i18n'
import { useTheme } from './lib/theme'
import { getOrCreateSessionId } from './lib/session'
import { isValidEmail, isValidUrl, isValidDriveLink, isValidPhone, normalizeUrl } from './lib/validation'
import { IntakeData, initialIntakeData } from './lib/types'
import { TopBar } from './components/TopBar'
import { ProgressBar } from './components/ProgressBar'
import { Modal } from './components/Modal'
import { PhoneField } from './components/PhoneField'
import { Label, ErrorText, InfoBox, fieldClass, YesNo, StepCard } from './components/ui'

const TOTAL_STEPS = 4

function isStep1Valid(d: IntakeData) {
  if (!d.company_name.trim() || !d.contact_name.trim()) return false
  if (!isValidEmail(d.contact_email)) return false
  if (!isValidPhone(d.contact_phone)) return false
  if (d.has_website === null) return false
  if (d.has_website) {
    if (!isValidUrl(d.website_url)) return false
    if (!d.website_host_provider.trim()) return false
    if (!isValidEmail(d.website_admin_email)) return false
  }
  return true
}

function isStep2Valid(d: IntakeData) {
  if (d.has_meta_business_manager === null) return false
  if (d.has_meta_business_manager && !isValidEmail(d.meta_team_email)) return false
  if (d.has_developer === null) return false
  if (d.has_developer && (!d.developer_name.trim() || !d.developer_contact.trim())) return false
  if (d.has_client_database === null) return false
  if (
    d.has_client_database &&
    (!d.client_database_type.trim() || !isValidDriveLink(d.client_database_drive_link))
  )
    return false
  if (d.has_media_library === null) return false
  if (d.has_media_library && !isValidDriveLink(d.media_library_drive_link)) return false
  return true
}

function isStep3Valid(d: IntakeData) {
  return !!(
    d.ideal_client_description.trim() &&
    d.service_description_benefit.trim() &&
    d.service_price.trim() &&
    d.service_delivery_method.trim()
  )
}

function isStep4Valid(d: IntakeData) {
  if (d.competitive_advantages.some(a => !a.trim())) return false
  if (!d.competitive_disadvantage.trim()) return false
  if (!d.daily_ad_budget.trim() || isNaN(Number(d.daily_ad_budget)) || Number(d.daily_ad_budget) < 0)
    return false
  return true
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function draftRowToData(row: any): IntakeData {
  return {
    company_name: row.company_name || '',
    contact_name: row.contact_name || '',
    contact_email: row.contact_email || '',
    contact_phone: row.contact_phone || '+212 ',
    has_website: row.has_website ?? null,
    website_url: row.website_url || '',
    website_host_provider: row.website_host_provider || '',
    website_admin_email: row.website_admin_email || '',
    has_meta_business_manager: row.has_meta_business_manager ?? null,
    meta_team_email: row.meta_team_email || '',
    has_developer: row.has_developer ?? null,
    developer_name: row.developer_name || '',
    developer_contact: row.developer_contact || '',
    has_client_database: row.has_client_database ?? null,
    client_database_type: row.client_database_type || '',
    client_database_drive_link: row.client_database_drive_link || '',
    has_media_library: row.has_media_library ?? null,
    media_library_drive_link: row.media_library_drive_link || '',
    additional_notes: row.additional_notes || '',
    ideal_client_description: row.ideal_client_description || '',
    service_description_benefit: row.service_description_benefit || '',
    service_price: row.service_price || '',
    service_delivery_method: row.service_delivery_method || '',
    competitive_advantages:
      Array.isArray(row.competitive_advantages) && row.competitive_advantages.length === 5
        ? row.competitive_advantages
        : ['', '', '', '', ''],
    competitive_disadvantage: row.competitive_disadvantage || '',
    daily_ad_budget: row.daily_ad_budget !== null && row.daily_ad_budget !== undefined ? String(row.daily_ad_budget) : '',
  }
}

export default function Home() {
  const { theme, setTheme } = useTheme()
  const [lang, setLangState] = useState<Lang>('fr')
  const [mounted, setMounted] = useState(false)
  const [sessionId, setSessionId] = useState('')
  const [step, setStep] = useState(1)
  const [data, setData] = useState<IntakeData>(initialIntakeData)
  const [touched, setTouched] = useState<Partial<Record<keyof IntakeData, boolean>>>({})
  const [honeypot, setHoneypot] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [serverError, setServerError] = useState('')
  const [resumed, setResumed] = useState(false)
  const [urlCheck, setUrlCheck] = useState<'idle' | 'checking' | 'ok' | 'fail'>('idle')
  const [showDuplicateModal, setShowDuplicateModal] = useState(false)

  const t = translations[lang]

  useEffect(() => {
    const storedLang = localStorage.getItem('aa-lang')
    const initialLang: Lang = storedLang === 'ar' ? 'ar' : 'fr'
    const id = getOrCreateSessionId()
    setSessionId(id)

    async function loadDraft() {
      try {
        const res = await fetch(`/api/draft?session_id=${encodeURIComponent(id)}`)
        const json = await res.json()
        if (json.draft) {
          setData(draftRowToData(json.draft))
          setStep(Math.min(Math.max(json.draft.current_step || 1, 1), TOTAL_STEPS))
          if (!storedLang && (json.draft.language === 'ar' || json.draft.language === 'fr')) {
            applyLang(json.draft.language)
          } else {
            applyLang(initialLang)
          }
          setResumed(true)
        } else {
          applyLang(initialLang)
        }
      } catch {
        applyLang(initialLang)
      } finally {
        setMounted(true)
      }
    }
    loadDraft()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function applyLang(l: Lang) {
    setLangState(l)
    localStorage.setItem('aa-lang', l)
    document.documentElement.lang = l
    document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr'
  }

  function set<K extends keyof IntakeData>(field: K, value: IntakeData[K]) {
    setData(prev => ({ ...prev, [field]: value }))
  }

  function touch(field: keyof IntakeData) {
    setTouched(prev => ({ ...prev, [field]: true }))
  }

  function setAdvantage(i: number, value: string) {
    setData(prev => {
      const next = [...prev.competitive_advantages]
      next[i] = value
      return { ...prev, competitive_advantages: next }
    })
  }

  async function saveDraft(stepToSave: number) {
    if (!sessionId) return
    try {
      await fetch('/api/draft', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          session_id: sessionId,
          current_step: stepToSave,
          language: lang,
          hp_field: honeypot,
          ...data,
        }),
      })
    } catch {
      // autosave failures are non-blocking
    }
  }

  async function checkWebsiteUrl() {
    if (!data.website_url.trim()) {
      setUrlCheck('idle')
      return
    }
    const normalized = normalizeUrl(data.website_url)
    if (!isValidUrl(normalized)) {
      setUrlCheck('idle')
      return
    }
    if (normalized !== data.website_url) set('website_url', normalized)
    setUrlCheck('checking')
    try {
      const res = await fetch('/api/check-url', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: normalized }),
      })
      const json = await res.json()
      setUrlCheck(json.ok ? 'ok' : 'fail')
    } catch {
      setUrlCheck('fail')
    }
  }

  async function goNext() {
    const valid = [isStep1Valid, isStep2Valid, isStep3Valid][step - 1](data)
    if (!valid) return
    const next = Math.min(step + 1, TOTAL_STEPS)
    setResumed(false)
    await saveDraft(next)
    setStep(next)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function goPrev() {
    const prev = Math.max(step - 1, 1)
    setResumed(false)
    saveDraft(prev)
    setStep(prev)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  async function submitForm(confirmReplace: boolean) {
    setSubmitting(true)
    setServerError('')
    try {
      const res = await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          session_id: sessionId,
          language: lang,
          hp_field: honeypot,
          confirmReplace,
          ...data,
        }),
      })
      if (res.status === 409) {
        setShowDuplicateModal(true)
        setSubmitting(false)
        return
      }
      if (!res.ok) {
        const j = await res.json().catch(() => ({}))
        setServerError(j.error || t.serverError)
        setSubmitting(false)
        return
      }
      setSubmitted(true)
    } catch {
      setServerError(t.serverError)
    } finally {
      setSubmitting(false)
    }
  }

  function handleFinalSubmit() {
    if (!isStep4Valid(data)) return
    submitForm(false)
  }

  if (!mounted) {
    return <main className="min-h-screen bg-[var(--bg)]" />
  }

  if (submitted) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[var(--bg)] p-6">
        <div className="w-full max-w-md rounded-2xl border border-[var(--surface-border)] bg-[var(--surface)] p-10 text-center shadow-xl">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[var(--brand-magenta)] to-[var(--brand-gold)] text-2xl">
            ✓
          </div>
          <h2 className="mb-3 text-2xl font-bold text-[var(--text)]">{t.successTitle}</h2>
          <p className="leading-relaxed text-[var(--text-muted)]">{t.successBody}</p>
        </div>
      </main>
    )
  }

  const stepValid = [isStep1Valid, isStep2Valid, isStep3Valid, isStep4Valid][step - 1](data)

  return (
    <main className="min-h-screen bg-[var(--bg)] pb-16" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <TopBar
        brandName={t.brandName}
        lang={lang}
        onLangChange={applyLang}
        theme={theme}
        onThemeChange={setTheme}
        themeLightLabel={t.themeLight}
        themeDarkLabel={t.themeDark}
      />

      <header className="mb-6 px-6 py-8 text-center">
        <h1 className="mx-auto max-w-xl text-lg font-semibold text-[var(--text)] sm:text-xl">
          {t.formTitle}
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[var(--text-muted)]">
          {t.intro}
        </p>
      </header>

      <ProgressBar step={step} total={TOTAL_STEPS} label={`${t.stepLabel} ${step} ${t.ofLabel} ${TOTAL_STEPS}`} />

      <div className="mx-auto max-w-2xl px-4">
        {resumed && (
          <div className="mb-6 rounded-lg border border-[var(--success-border)] bg-[var(--success-bg)] px-4 py-3 text-sm text-[var(--text)]">
            {t.resumedBanner}
          </div>
        )}

        {/* Honeypot: hidden from real users, may catch simple bots */}
        <input
          type="text"
          value={honeypot}
          onChange={e => setHoneypot(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
        />

        {step === 1 && (
          <StepCard title={t.stepTitles[0]}>
            <div>
              <Label required>{t.companyNameLabel}</Label>
              <input
                type="text"
                value={data.company_name}
                onChange={e => set('company_name', e.target.value)}
                onBlur={() => touch('company_name')}
                className={fieldClass(touched.company_name && !data.company_name.trim() ? t.errRequired : undefined)}
                placeholder={t.companyNamePlaceholder}
              />
              <ErrorText>{touched.company_name && !data.company_name.trim() ? t.errRequired : undefined}</ErrorText>
            </div>

            <div>
              <Label required>{t.contactNameLabel}</Label>
              <input
                type="text"
                value={data.contact_name}
                onChange={e => set('contact_name', e.target.value)}
                onBlur={() => touch('contact_name')}
                className={fieldClass(touched.contact_name && !data.contact_name.trim() ? t.errRequired : undefined)}
                placeholder={t.contactNamePlaceholder}
              />
              <ErrorText>{touched.contact_name && !data.contact_name.trim() ? t.errRequired : undefined}</ErrorText>
            </div>

            <div>
              <Label required>{t.contactEmailLabel}</Label>
              <input
                type="email"
                dir="ltr"
                value={data.contact_email}
                onChange={e => set('contact_email', e.target.value)}
                onBlur={() => touch('contact_email')}
                className={fieldClass(touched.contact_email && !isValidEmail(data.contact_email) ? t.errEmail : undefined)}
                placeholder={t.contactEmailPlaceholder}
              />
              <ErrorText>{touched.contact_email && !isValidEmail(data.contact_email) ? (data.contact_email.trim() ? t.errEmail : t.errRequired) : undefined}</ErrorText>
            </div>

            <div>
              <Label required>{t.contactPhoneLabel}</Label>
              <PhoneField
                value={data.contact_phone}
                onChange={v => set('contact_phone', v)}
                className={fieldClass(touched.contact_phone && !isValidPhone(data.contact_phone) ? t.errPhone : undefined)}
              />
              <ErrorText>{touched.contact_phone && !isValidPhone(data.contact_phone) ? t.errPhone : undefined}</ErrorText>
            </div>

            <div>
              <Label required>{t.websiteQuestion}</Label>
              <YesNo
                value={data.has_website}
                onChange={v => set('has_website', v)}
                yesLabel={t.yes}
                noLabel={t.no}
              />
            </div>

            {data.has_website === true && (
              <>
                <div>
                  <Label required>{t.websiteUrlLabel}</Label>
                  <input
                    type="text"
                    dir="ltr"
                    value={data.website_url}
                    onChange={e => set('website_url', e.target.value)}
                    onBlur={() => {
                      touch('website_url')
                      checkWebsiteUrl()
                    }}
                    className={fieldClass(touched.website_url && !isValidUrl(data.website_url) ? t.errUrl : undefined)}
                    placeholder={t.websiteUrlPlaceholder}
                  />
                  <ErrorText>{touched.website_url && !isValidUrl(data.website_url) ? t.errUrl : undefined}</ErrorText>
                  {urlCheck === 'checking' && (
                    <p className="mt-1.5 text-sm text-[var(--text-muted)]">{t.websiteChecking}</p>
                  )}
                  {urlCheck === 'ok' && (
                    <p className="mt-1.5 text-sm text-green-500">✓ {t.websiteReachable}</p>
                  )}
                  {urlCheck === 'fail' && (
                    <p className="mt-1.5 text-sm text-[var(--danger)]">⚠ {t.websiteUnreachable}</p>
                  )}
                </div>
                <div>
                  <Label required>{t.websiteHostLabel}</Label>
                  <input
                    type="text"
                    value={data.website_host_provider}
                    onChange={e => set('website_host_provider', e.target.value)}
                    onBlur={() => touch('website_host_provider')}
                    className={fieldClass(touched.website_host_provider && !data.website_host_provider.trim() ? t.errRequired : undefined)}
                    placeholder={t.websiteHostPlaceholder}
                  />
                  <ErrorText>{touched.website_host_provider && !data.website_host_provider.trim() ? t.errRequired : undefined}</ErrorText>
                </div>
                <div>
                  <Label required>{t.websiteAdminEmailLabel}</Label>
                  <input
                    type="email"
                    dir="ltr"
                    value={data.website_admin_email}
                    onChange={e => set('website_admin_email', e.target.value)}
                    onBlur={() => touch('website_admin_email')}
                    className={fieldClass(touched.website_admin_email && !isValidEmail(data.website_admin_email) ? t.errEmail : undefined)}
                    placeholder={t.websiteAdminEmailPlaceholder}
                  />
                  <ErrorText>{touched.website_admin_email && !isValidEmail(data.website_admin_email) ? t.errEmail : undefined}</ErrorText>
                </div>
              </>
            )}

            {data.has_website === false && <InfoBox>{t.websiteInfoNo}</InfoBox>}
          </StepCard>
        )}

        {step === 2 && (
          <StepCard title={t.stepTitles[1]}>
            <div>
              <Label required>{t.metaQuestion}</Label>
              <YesNo
                value={data.has_meta_business_manager}
                onChange={v => set('has_meta_business_manager', v)}
                yesLabel={t.yes}
                noLabel={t.no}
              />
            </div>
            {data.has_meta_business_manager === true && (
              <>
                <InfoBox>{t.metaInfo}</InfoBox>
                <div>
                  <Label required>{t.metaTeamEmailLabel}</Label>
                  <input
                    type="email"
                    dir="ltr"
                    value={data.meta_team_email}
                    onChange={e => set('meta_team_email', e.target.value)}
                    onBlur={() => touch('meta_team_email')}
                    className={fieldClass(touched.meta_team_email && !isValidEmail(data.meta_team_email) ? t.errEmail : undefined)}
                    placeholder={t.metaTeamEmailPlaceholder}
                  />
                  <ErrorText>{touched.meta_team_email && !isValidEmail(data.meta_team_email) ? t.errEmail : undefined}</ErrorText>
                </div>
              </>
            )}

            <div>
              <Label required>{t.developerQuestion}</Label>
              <YesNo
                value={data.has_developer}
                onChange={v => set('has_developer', v)}
                yesLabel={t.yes}
                noLabel={t.no}
              />
            </div>
            {data.has_developer === true && (
              <>
                <div>
                  <Label required>{t.developerNameLabel}</Label>
                  <input
                    type="text"
                    value={data.developer_name}
                    onChange={e => set('developer_name', e.target.value)}
                    onBlur={() => touch('developer_name')}
                    className={fieldClass(touched.developer_name && !data.developer_name.trim() ? t.errRequired : undefined)}
                  />
                  <ErrorText>{touched.developer_name && !data.developer_name.trim() ? t.errRequired : undefined}</ErrorText>
                </div>
                <div>
                  <Label required>{t.developerContactLabel}</Label>
                  <input
                    type="text"
                    value={data.developer_contact}
                    onChange={e => set('developer_contact', e.target.value)}
                    onBlur={() => touch('developer_contact')}
                    className={fieldClass(touched.developer_contact && !data.developer_contact.trim() ? t.errRequired : undefined)}
                  />
                  <ErrorText>{touched.developer_contact && !data.developer_contact.trim() ? t.errRequired : undefined}</ErrorText>
                </div>
              </>
            )}

            <div>
              <Label required>{t.databaseQuestion}</Label>
              <YesNo
                value={data.has_client_database}
                onChange={v => set('has_client_database', v)}
                yesLabel={t.yes}
                noLabel={t.no}
              />
            </div>
            {data.has_client_database === true && (
              <>
                <div>
                  <Label required>{t.databaseTypeLabel}</Label>
                  <textarea
                    value={data.client_database_type}
                    onChange={e => set('client_database_type', e.target.value)}
                    onBlur={() => touch('client_database_type')}
                    className={`${fieldClass(touched.client_database_type && !data.client_database_type.trim() ? t.errRequired : undefined)} min-h-[100px] resize-y`}
                    placeholder={t.databaseTypePlaceholder}
                  />
                  <ErrorText>{touched.client_database_type && !data.client_database_type.trim() ? t.errRequired : undefined}</ErrorText>
                </div>
                <div>
                  <Label required>{t.databaseDriveLabel}</Label>
                  <input
                    type="text"
                    dir="ltr"
                    value={data.client_database_drive_link}
                    onChange={e => set('client_database_drive_link', e.target.value)}
                    onBlur={() => touch('client_database_drive_link')}
                    className={fieldClass(touched.client_database_drive_link && !isValidDriveLink(data.client_database_drive_link) ? t.errDrive : undefined)}
                    placeholder={t.drivePlaceholder}
                  />
                  <ErrorText>{touched.client_database_drive_link && !isValidDriveLink(data.client_database_drive_link) ? t.errDrive : undefined}</ErrorText>
                </div>
              </>
            )}

            <div>
              <Label required>{t.mediaQuestion}</Label>
              <YesNo
                value={data.has_media_library}
                onChange={v => set('has_media_library', v)}
                yesLabel={t.yes}
                noLabel={t.no}
              />
            </div>
            {data.has_media_library === true && (
              <div>
                <Label required>{t.mediaDriveLabel}</Label>
                <input
                  type="text"
                  dir="ltr"
                  value={data.media_library_drive_link}
                  onChange={e => set('media_library_drive_link', e.target.value)}
                  onBlur={() => touch('media_library_drive_link')}
                  className={fieldClass(touched.media_library_drive_link && !isValidDriveLink(data.media_library_drive_link) ? t.errDrive : undefined)}
                  placeholder={t.drivePlaceholder}
                />
                <ErrorText>{touched.media_library_drive_link && !isValidDriveLink(data.media_library_drive_link) ? t.errDrive : undefined}</ErrorText>
              </div>
            )}
          </StepCard>
        )}

        {step === 3 && (
          <StepCard title={t.stepTitles[2]}>
            <div>
              <Label required>{t.idealClientLabel}</Label>
              <textarea
                value={data.ideal_client_description}
                onChange={e => set('ideal_client_description', e.target.value)}
                onBlur={() => touch('ideal_client_description')}
                className={`${fieldClass(touched.ideal_client_description && !data.ideal_client_description.trim() ? t.errRequired : undefined)} min-h-[100px] resize-y`}
              />
              <ErrorText>{touched.ideal_client_description && !data.ideal_client_description.trim() ? t.errRequired : undefined}</ErrorText>
            </div>
            <div>
              <Label required>{t.serviceBenefitLabel}</Label>
              <textarea
                value={data.service_description_benefit}
                onChange={e => set('service_description_benefit', e.target.value)}
                onBlur={() => touch('service_description_benefit')}
                className={`${fieldClass(touched.service_description_benefit && !data.service_description_benefit.trim() ? t.errRequired : undefined)} min-h-[100px] resize-y`}
              />
              <ErrorText>{touched.service_description_benefit && !data.service_description_benefit.trim() ? t.errRequired : undefined}</ErrorText>
            </div>
            <div>
              <Label required>{t.servicePriceLabel}</Label>
              <input
                type="text"
                value={data.service_price}
                onChange={e => set('service_price', e.target.value)}
                onBlur={() => touch('service_price')}
                className={fieldClass(touched.service_price && !data.service_price.trim() ? t.errRequired : undefined)}
                placeholder={t.servicePricePlaceholder}
              />
              <ErrorText>{touched.service_price && !data.service_price.trim() ? t.errRequired : undefined}</ErrorText>
            </div>
            <div>
              <Label required>{t.serviceDeliveryLabel}</Label>
              <textarea
                value={data.service_delivery_method}
                onChange={e => set('service_delivery_method', e.target.value)}
                onBlur={() => touch('service_delivery_method')}
                className={`${fieldClass(touched.service_delivery_method && !data.service_delivery_method.trim() ? t.errRequired : undefined)} min-h-[100px] resize-y`}
              />
              <ErrorText>{touched.service_delivery_method && !data.service_delivery_method.trim() ? t.errRequired : undefined}</ErrorText>
            </div>
            <div>
              <Label>{t.notesLabel} ({t.optional})</Label>
              <textarea
                value={data.additional_notes}
                onChange={e => set('additional_notes', e.target.value)}
                className={`${fieldClass()} min-h-[100px] resize-y`}
                placeholder={t.notesPlaceholder}
              />
            </div>
          </StepCard>
        )}

        {step === 4 && (
          <>
            <StepCard title={t.stepTitles[3]}>
              <div>
                <Label required>{t.advantagesLabel}</Label>
                <div className="space-y-3">
                  {data.competitive_advantages.map((val, i) => (
                    <input
                      key={i}
                      type="text"
                      value={val}
                      onChange={e => setAdvantage(i, e.target.value)}
                      onBlur={() => touch('competitive_advantages')}
                      className={fieldClass(touched.competitive_advantages && !val.trim() ? t.errRequired : undefined)}
                      placeholder={`${t.advantagePlaceholder} ${i + 1}`}
                    />
                  ))}
                </div>
              </div>
              <div>
                <Label required>{t.disadvantageLabel}</Label>
                <input
                  type="text"
                  value={data.competitive_disadvantage}
                  onChange={e => set('competitive_disadvantage', e.target.value)}
                  onBlur={() => touch('competitive_disadvantage')}
                  className={fieldClass(touched.competitive_disadvantage && !data.competitive_disadvantage.trim() ? t.errRequired : undefined)}
                />
                <ErrorText>{touched.competitive_disadvantage && !data.competitive_disadvantage.trim() ? t.errRequired : undefined}</ErrorText>
              </div>
              <div>
                <Label required>{t.budgetLabel}</Label>
                <input
                  type="number"
                  min={0}
                  value={data.daily_ad_budget}
                  onChange={e => set('daily_ad_budget', e.target.value)}
                  onBlur={() => touch('daily_ad_budget')}
                  className={fieldClass(touched.daily_ad_budget && !isStep4BudgetValid(data) ? t.errNumber : undefined)}
                  placeholder={t.budgetPlaceholder}
                />
                <ErrorText>{touched.daily_ad_budget && !isStep4BudgetValid(data) ? t.errNumber : undefined}</ErrorText>
              </div>
            </StepCard>

            <StepCard title={t.recapTitle}>
              <p className="text-sm text-[var(--text-muted)]">{t.recapIntro}</p>
              <Recap data={data} t={t} />
            </StepCard>
          </>
        )}

        {serverError && (
          <div className="mb-4 rounded-lg border border-[var(--danger)]/30 bg-[var(--danger-bg)] p-4 text-center text-sm text-[var(--danger)]">
            {serverError}
          </div>
        )}

        <div className="flex gap-3">
          {step > 1 && (
            <button
              type="button"
              onClick={goPrev}
              className="flex-1 rounded-xl border border-[var(--field-border)] bg-[var(--field-bg)] px-6 py-4 text-sm font-bold text-[var(--text)] transition-colors hover:border-[var(--accent-magenta)]"
            >
              {t.prev}
            </button>
          )}
          {step < TOTAL_STEPS && (
            <button
              type="button"
              onClick={goNext}
              disabled={!stepValid}
              className="flex-1 rounded-xl bg-gradient-to-r from-[var(--brand-magenta)] to-[var(--brand-gold)] px-6 py-4 text-sm font-bold text-black shadow-lg shadow-black/10 transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
            >
              {t.next}
            </button>
          )}
          {step === TOTAL_STEPS && (
            <button
              type="button"
              onClick={handleFinalSubmit}
              disabled={!stepValid || submitting}
              className="flex-1 rounded-xl bg-gradient-to-r from-[var(--brand-magenta)] to-[var(--brand-gold)] px-6 py-4 text-sm font-bold text-black shadow-lg shadow-black/10 transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
            >
              {submitting ? t.submitting : t.submit}
            </button>
          )}
        </div>
      </div>

      {showDuplicateModal && (
        <Modal
          title={t.duplicateTitle}
          actions={
            <>
              <button
                type="button"
                onClick={() => setShowDuplicateModal(false)}
                className="flex-1 rounded-lg border border-[var(--field-border)] bg-[var(--field-bg)] px-4 py-2.5 text-sm font-semibold text-[var(--text)]"
              >
                {t.duplicateCancel}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowDuplicateModal(false)
                  submitForm(true)
                }}
                className="flex-1 rounded-lg bg-gradient-to-r from-[var(--brand-magenta)] to-[var(--brand-gold)] px-4 py-2.5 text-sm font-semibold text-black"
              >
                {t.duplicateConfirm}
              </button>
            </>
          }
        >
          {t.duplicateBody}
        </Modal>
      )}
    </main>
  )
}

function isStep4BudgetValid(d: IntakeData) {
  return d.daily_ad_budget.trim() !== '' && !isNaN(Number(d.daily_ad_budget)) && Number(d.daily_ad_budget) >= 0
}

function Recap({ data, t }: { data: IntakeData; t: (typeof translations)['fr'] }) {
  const row = (label: string, value: string, key?: string) => (
    <div
      key={key || label}
      className="flex flex-col gap-0.5 border-b border-[var(--surface-border)] py-2 last:border-0 sm:flex-row sm:justify-between sm:gap-4"
    >
      <span className="text-sm text-[var(--text-muted)]">{label}</span>
      <span className="text-sm font-medium text-[var(--text)] sm:text-right">{value || t.recapEmpty}</span>
    </div>
  )
  const yn = (v: boolean | null) => (v === true ? t.yes : v === false ? t.no : t.recapEmpty)

  return (
    <div className="space-y-6">
      <div>
        <p className="mb-1 text-xs font-bold uppercase tracking-wide text-[var(--text-muted)]">{t.stepTitles[0]}</p>
        {row(t.companyNameLabel, data.company_name)}
        {row(t.contactNameLabel, data.contact_name)}
        {row(t.contactEmailLabel, data.contact_email)}
        {row(t.contactPhoneLabel, data.contact_phone)}
        {row(t.websiteQuestion, yn(data.has_website))}
        {data.has_website && row(t.websiteUrlLabel, data.website_url)}
      </div>
      <div>
        <p className="mb-1 text-xs font-bold uppercase tracking-wide text-[var(--text-muted)]">{t.stepTitles[1]}</p>
        {row(t.metaQuestion, yn(data.has_meta_business_manager))}
        {row(t.developerQuestion, yn(data.has_developer))}
        {row(t.databaseQuestion, yn(data.has_client_database))}
        {row(t.mediaQuestion, yn(data.has_media_library))}
      </div>
      <div>
        <p className="mb-1 text-xs font-bold uppercase tracking-wide text-[var(--text-muted)]">{t.stepTitles[2]}</p>
        {row(t.servicePriceLabel, data.service_price)}
        {row(t.serviceDeliveryLabel, data.service_delivery_method)}
      </div>
      <div>
        <p className="mb-1 text-xs font-bold uppercase tracking-wide text-[var(--text-muted)]">{t.stepTitles[3]}</p>
        {data.competitive_advantages.map((a, i) => row(`${t.advantagePlaceholder} ${i + 1}`, a, `adv-${i}`))}
        {row(t.disadvantageLabel, data.competitive_disadvantage)}
        {row(t.budgetLabel, data.daily_ad_budget)}
      </div>
    </div>
  )
}
