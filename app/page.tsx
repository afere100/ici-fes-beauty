'use client'

import { useState, FormEvent } from 'react'
import { Section, Label, ErrorText, InfoBox, fieldClass, YesNo } from './components/ui'

type YesNoValue = boolean | null

interface FormState {
  company_name: string
  contact_name: string
  contact_email: string
  contact_phone: string

  has_website: YesNoValue
  website_url: string
  website_host_provider: string
  website_admin_email: string

  has_meta_business_manager: YesNoValue
  meta_team_email: string

  has_developer: YesNoValue
  developer_name: string
  developer_contact: string

  has_client_database: YesNoValue
  client_database_type: string
  client_database_drive_link: string

  has_media_library: YesNoValue
  media_library_drive_link: string

  additional_notes: string

  ideal_client_description: string
  service_description_benefit: string
  service_price: string
  service_delivery_method: string
  competitive_advantages: string[]
  competitive_disadvantage: string
  daily_ad_budget: string
}

const initialState: FormState = {
  company_name: '',
  contact_name: '',
  contact_email: '',
  contact_phone: '',
  has_website: null,
  website_url: '',
  website_host_provider: '',
  website_admin_email: '',
  has_meta_business_manager: null,
  meta_team_email: '',
  has_developer: null,
  developer_name: '',
  developer_contact: '',
  has_client_database: null,
  client_database_type: '',
  client_database_drive_link: '',
  has_media_library: null,
  media_library_drive_link: '',
  additional_notes: '',
  ideal_client_description: '',
  service_description_benefit: '',
  service_price: '',
  service_delivery_method: '',
  competitive_advantages: ['', '', '', '', ''],
  competitive_disadvantage: '',
  daily_ad_budget: '',
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function isValidUrl(value: string) {
  const v = value.trim()
  if (!v) return false
  try {
    new URL(v.includes('://') ? v : `https://${v}`)
    return true
  } catch {
    return false
  }
}

type Errors = Partial<Record<keyof FormState, string>>

export default function Home() {
  const [form, setForm] = useState<FormState>(initialState)
  const [errors, setErrors] = useState<Errors>({})
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [serverError, setServerError] = useState('')

  function set<K extends keyof FormState>(field: K, value: FormState[K]) {
    setForm(prev => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: undefined }))
  }

  function setAdvantage(i: number, value: string) {
    setForm(prev => {
      const next = [...prev.competitive_advantages]
      next[i] = value
      return { ...prev, competitive_advantages: next }
    })
    if (errors.competitive_advantages) setErrors(prev => ({ ...prev, competitive_advantages: undefined }))
  }

  function validate(): boolean {
    const e: Errors = {}

    if (!form.company_name.trim()) e.company_name = "Le nom de l'entreprise est requis."
    if (!form.contact_name.trim()) e.contact_name = 'Le nom du contact est requis.'
    if (!form.contact_email.trim()) e.contact_email = "L'email est requis."
    else if (!EMAIL_RE.test(form.contact_email.trim())) e.contact_email = "Format d'email invalide."
    if (!form.contact_phone.trim()) e.contact_phone = 'Le téléphone est requis.'

    if (form.has_website === null) e.has_website = 'Merci de répondre à cette question.'
    if (form.has_website) {
      if (!form.website_url.trim()) e.website_url = 'Le lien du site est requis.'
      else if (!isValidUrl(form.website_url)) e.website_url = 'URL invalide.'
      if (!form.website_host_provider.trim()) e.website_host_provider = 'Ce champ est requis.'
      if (!form.website_admin_email.trim()) e.website_admin_email = 'Ce champ est requis.'
      else if (!EMAIL_RE.test(form.website_admin_email.trim())) e.website_admin_email = "Format d'email invalide."
    }

    if (form.has_meta_business_manager === null)
      e.has_meta_business_manager = 'Merci de répondre à cette question.'
    if (form.has_meta_business_manager) {
      if (!form.meta_team_email.trim()) e.meta_team_email = 'Ce champ est requis.'
      else if (!EMAIL_RE.test(form.meta_team_email.trim())) e.meta_team_email = "Format d'email invalide."
    }

    if (form.has_developer === null) e.has_developer = 'Merci de répondre à cette question.'
    if (form.has_developer) {
      if (!form.developer_name.trim()) e.developer_name = 'Ce champ est requis.'
      if (!form.developer_contact.trim()) e.developer_contact = 'Ce champ est requis.'
    }

    if (form.has_client_database === null) e.has_client_database = 'Merci de répondre à cette question.'
    if (form.has_client_database) {
      if (!form.client_database_type.trim()) e.client_database_type = 'Ce champ est requis.'
      if (!form.client_database_drive_link.trim()) e.client_database_drive_link = 'Ce champ est requis.'
      else if (!isValidUrl(form.client_database_drive_link)) e.client_database_drive_link = 'URL invalide.'
    }

    if (form.has_media_library === null) e.has_media_library = 'Merci de répondre à cette question.'
    if (form.has_media_library) {
      if (!form.media_library_drive_link.trim()) e.media_library_drive_link = 'Ce champ est requis.'
      else if (!isValidUrl(form.media_library_drive_link)) e.media_library_drive_link = 'URL invalide.'
    }

    if (!form.ideal_client_description.trim()) e.ideal_client_description = 'Ce champ est requis.'
    if (!form.service_description_benefit.trim()) e.service_description_benefit = 'Ce champ est requis.'
    if (!form.service_price.trim()) e.service_price = 'Ce champ est requis.'
    if (!form.service_delivery_method.trim()) e.service_delivery_method = 'Ce champ est requis.'
    if (form.competitive_advantages.some(a => !a.trim()))
      e.competitive_advantages = 'Merci de remplir les 5 avantages.'
    if (!form.competitive_disadvantage.trim()) e.competitive_disadvantage = 'Ce champ est requis.'
    if (!form.daily_ad_budget.trim()) e.daily_ad_budget = 'Ce champ est requis.'
    else if (isNaN(Number(form.daily_ad_budget)) || Number(form.daily_ad_budget) < 0)
      e.daily_ad_budget = "Merci d'entrer un nombre valide."

    setErrors(e)
    return Object.keys(e).length === 0
  }

  async function handleSubmit(ev: FormEvent) {
    ev.preventDefault()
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
        const data = await res.json().catch(() => ({}))
        setServerError(data.error || 'Une erreur est survenue, merci de réessayer.')
      } else {
        setSubmitted(true)
      }
    } catch {
      setServerError('Erreur de connexion, merci de réessayer.')
    } finally {
      setSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-brand-bg p-6">
        <div className="w-full max-w-md rounded-2xl border border-white/10 bg-brand-card p-10 text-center shadow-xl">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-brand-magenta to-brand-gold text-2xl">
            ✓
          </div>
          <h2 className="mb-3 text-2xl font-bold text-white">Merci !</h2>
          <p className="leading-relaxed text-gray-300">
            Merci, vos informations ont bien été reçues. Nous préparons notre prochaine réunion.
          </p>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-brand-bg pb-16">
      <header className="mb-8 border-b border-white/10 bg-gradient-to-b from-[#141420] to-brand-bg px-6 py-10 text-center">
        <p className="mb-2 text-2xl font-black tracking-wide text-white">
          AA <span className="bg-gradient-to-r from-brand-magenta to-brand-gold bg-clip-text text-transparent">ACQUISITION</span>
        </p>
        <h1 className="mx-auto max-w-xl text-lg font-semibold text-gray-100 sm:text-xl">
          Formulaire d&apos;intake client
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-gray-400">
          Ce formulaire vise à identifier les ressources que vous possédez actuellement et celles
          dont vous avez encore besoin, afin que nous puissions nous préparer efficacement à notre
          prochaine réunion et accélérer la mise en œuvre du service.
        </p>
      </header>

      <form onSubmit={handleSubmit} className="mx-auto max-w-2xl px-4" noValidate>
        <Section number={0} title="Informations générales">
          <div>
            <Label required>Nom de l&apos;entreprise</Label>
            <input
              type="text"
              value={form.company_name}
              onChange={e => set('company_name', e.target.value)}
              className={fieldClass(errors.company_name)}
              placeholder="Nom de votre entreprise"
            />
            <ErrorText>{errors.company_name}</ErrorText>
          </div>
          <div>
            <Label required>Nom de la personne de contact</Label>
            <input
              type="text"
              value={form.contact_name}
              onChange={e => set('contact_name', e.target.value)}
              className={fieldClass(errors.contact_name)}
              placeholder="Votre nom complet"
            />
            <ErrorText>{errors.contact_name}</ErrorText>
          </div>
          <div>
            <Label required>Email</Label>
            <input
              type="email"
              value={form.contact_email}
              onChange={e => set('contact_email', e.target.value)}
              className={fieldClass(errors.contact_email)}
              placeholder="vous@exemple.com"
            />
            <ErrorText>{errors.contact_email}</ErrorText>
          </div>
          <div>
            <Label required>Téléphone</Label>
            <input
              type="tel"
              value={form.contact_phone}
              onChange={e => set('contact_phone', e.target.value)}
              className={fieldClass(errors.contact_phone)}
              placeholder="06XXXXXXXX"
            />
            <ErrorText>{errors.contact_phone}</ErrorText>
          </div>
        </Section>

        <Section number={1} title="Site web">
          <div>
            <Label required>Avez-vous un site web actuellement ?</Label>
            <YesNo value={form.has_website} onChange={v => set('has_website', v)} error={errors.has_website} />
          </div>

          {form.has_website === true && (
            <>
              <div>
                <Label required>Lien du site</Label>
                <input
                  type="text"
                  value={form.website_url}
                  onChange={e => set('website_url', e.target.value)}
                  className={fieldClass(errors.website_url)}
                  placeholder="https://votre-site.com"
                />
                <ErrorText>{errors.website_url}</ErrorText>
              </div>
              <div>
                <Label required>Fournisseur d&apos;hébergement et de domaine</Label>
                <input
                  type="text"
                  value={form.website_host_provider}
                  onChange={e => set('website_host_provider', e.target.value)}
                  className={fieldClass(errors.website_host_provider)}
                  placeholder="Ex : OVH, GoDaddy, Wix..."
                />
                <ErrorText>{errors.website_host_provider}</ErrorText>
              </div>
              <div>
                <Label required>Email pour nous ajouter comme administrateur du site</Label>
                <input
                  type="email"
                  value={form.website_admin_email}
                  onChange={e => set('website_admin_email', e.target.value)}
                  className={fieldClass(errors.website_admin_email)}
                  placeholder="admin@exemple.com"
                />
                <ErrorText>{errors.website_admin_email}</ErrorText>
              </div>
            </>
          )}

          {form.has_website === false && (
            <InfoBox>
              Pas de souci. Nous vous guiderons pendant la réunion pour l&apos;achat du domaine, de
              l&apos;hébergement, et l&apos;installation de votre site.
            </InfoBox>
          )}
        </Section>

        <Section number={2} title="Meta Ads Business Manager">
          <div>
            <Label required>
              Avez-vous un compte Business Manager sur Meta Ads (Facebook/Instagram) ?
            </Label>
            <YesNo
              value={form.has_meta_business_manager}
              onChange={v => set('has_meta_business_manager', v)}
              error={errors.has_meta_business_manager}
            />
          </div>

          {form.has_meta_business_manager === true && (
            <>
              <InfoBox>
                Merci de nous ajouter comme Admin depuis la section Gestion des personnes, et de
                nous donner accès aux Pages Facebook et Instagram, au Pixel, aux Data Sources, au
                site web lié, et aux comptes publicitaires.
              </InfoBox>
              <div>
                <Label required>Email de votre équipe pour vous ajouter</Label>
                <input
                  type="email"
                  value={form.meta_team_email}
                  onChange={e => set('meta_team_email', e.target.value)}
                  className={fieldClass(errors.meta_team_email)}
                  placeholder="equipe@exemple.com"
                />
                <ErrorText>{errors.meta_team_email}</ErrorText>
              </div>
            </>
          )}
        </Section>

        <Section number={3} title="Développeur">
          <div>
            <Label required>Avez-vous un développeur dans votre équipe ?</Label>
            <YesNo value={form.has_developer} onChange={v => set('has_developer', v)} error={errors.has_developer} />
          </div>

          {form.has_developer === true && (
            <>
              <div>
                <Label required>Nom</Label>
                <input
                  type="text"
                  value={form.developer_name}
                  onChange={e => set('developer_name', e.target.value)}
                  className={fieldClass(errors.developer_name)}
                  placeholder="Nom du développeur"
                />
                <ErrorText>{errors.developer_name}</ErrorText>
              </div>
              <div>
                <Label required>Email ou téléphone</Label>
                <input
                  type="text"
                  value={form.developer_contact}
                  onChange={e => set('developer_contact', e.target.value)}
                  className={fieldClass(errors.developer_contact)}
                  placeholder="Email ou numéro de téléphone"
                />
                <ErrorText>{errors.developer_contact}</ErrorText>
              </div>
            </>
          )}
        </Section>

        <Section number={4} title="Base de données clients">
          <div>
            <Label required>
              Avez-vous une base de données de clients précédents (emails, téléphones, fichiers
              Excel) ?
            </Label>
            <YesNo
              value={form.has_client_database}
              onChange={v => set('has_client_database', v)}
              error={errors.has_client_database}
            />
          </div>

          {form.has_client_database === true && (
            <>
              <div>
                <Label required>Type de données que vous possédez</Label>
                <textarea
                  value={form.client_database_type}
                  onChange={e => set('client_database_type', e.target.value)}
                  className={`${fieldClass(errors.client_database_type)} min-h-[100px] resize-y`}
                  placeholder="Ex : emails, téléphones, fichiers Excel..."
                />
                <ErrorText>{errors.client_database_type}</ErrorText>
              </div>
              <div>
                <Label required>Lien Google Drive où ces données sont partagées</Label>
                <input
                  type="text"
                  value={form.client_database_drive_link}
                  onChange={e => set('client_database_drive_link', e.target.value)}
                  className={fieldClass(errors.client_database_drive_link)}
                  placeholder="https://drive.google.com/..."
                />
                <ErrorText>{errors.client_database_drive_link}</ErrorText>
              </div>
            </>
          )}
        </Section>

        <Section number={5} title="Bibliothèque média">
          <div>
            <Label required>Avez-vous une bibliothèque média (photos ou vidéos utilisables) ?</Label>
            <YesNo
              value={form.has_media_library}
              onChange={v => set('has_media_library', v)}
              error={errors.has_media_library}
            />
          </div>

          {form.has_media_library === true && (
            <div>
              <Label required>Lien Google Drive ou autre vers ces médias</Label>
              <input
                type="text"
                value={form.media_library_drive_link}
                onChange={e => set('media_library_drive_link', e.target.value)}
                className={fieldClass(errors.media_library_drive_link)}
                placeholder="https://drive.google.com/..."
              />
              <ErrorText>{errors.media_library_drive_link}</ErrorText>
            </div>
          )}
        </Section>

        <Section number={6} title="Notes additionnelles">
          <div>
            <Label>Notes additionnelles (optionnel)</Label>
            <textarea
              value={form.additional_notes}
              onChange={e => set('additional_notes', e.target.value)}
              className={`${fieldClass()} min-h-[100px] resize-y`}
              placeholder="Toute information supplémentaire utile..."
            />
          </div>
        </Section>

        <Section number={7} title="À propos du service">
          <div>
            <Label required>
              Décrivez votre client idéal (âge, profession, statut social, sexe...)
            </Label>
            <textarea
              value={form.ideal_client_description}
              onChange={e => set('ideal_client_description', e.target.value)}
              className={`${fieldClass(errors.ideal_client_description)} min-h-[100px] resize-y`}
            />
            <ErrorText>{errors.ideal_client_description}</ErrorText>
          </div>

          <div>
            <Label required>
              Décrivez le service que vous proposez, du point de vue du bénéfice pour le client,
              pas de la technique
            </Label>
            <textarea
              value={form.service_description_benefit}
              onChange={e => set('service_description_benefit', e.target.value)}
              className={`${fieldClass(errors.service_description_benefit)} min-h-[100px] resize-y`}
            />
            <ErrorText>{errors.service_description_benefit}</ErrorText>
          </div>

          <div>
            <Label required>Quel est le tarif moyen auquel vous vendez ce service ?</Label>
            <input
              type="text"
              value={form.service_price}
              onChange={e => set('service_price', e.target.value)}
              className={fieldClass(errors.service_price)}
              placeholder="Ex : 500 MAD"
            />
            <ErrorText>{errors.service_price}</ErrorText>
          </div>

          <div>
            <Label required>
              Comment livrez-vous ce service ? (une fois, mensuel, séances de consultation, service
              récurrent...)
            </Label>
            <textarea
              value={form.service_delivery_method}
              onChange={e => set('service_delivery_method', e.target.value)}
              className={`${fieldClass(errors.service_delivery_method)} min-h-[100px] resize-y`}
            />
            <ErrorText>{errors.service_delivery_method}</ErrorText>
          </div>

          <div>
            <Label required>Partagez 5 avantages où votre offre surpasse la concurrence</Label>
            <div className="space-y-3">
              {form.competitive_advantages.map((val, i) => (
                <input
                  key={i}
                  type="text"
                  value={val}
                  onChange={e => setAdvantage(i, e.target.value)}
                  className={fieldClass(errors.competitive_advantages)}
                  placeholder={`Avantage ${i + 1}`}
                />
              ))}
            </div>
            <ErrorText>{errors.competitive_advantages}</ErrorText>
          </div>

          <div>
            <Label required>Partagez une chose où la concurrence vous surpasse</Label>
            <input
              type="text"
              value={form.competitive_disadvantage}
              onChange={e => set('competitive_disadvantage', e.target.value)}
              className={fieldClass(errors.competitive_disadvantage)}
            />
            <ErrorText>{errors.competitive_disadvantage}</ErrorText>
          </div>

          <div>
            <Label required>Budget quotidien que vous prévoyez d&apos;investir en publicités (en MAD)</Label>
            <input
              type="number"
              min={0}
              value={form.daily_ad_budget}
              onChange={e => set('daily_ad_budget', e.target.value)}
              className={fieldClass(errors.daily_ad_budget)}
              placeholder="Ex : 50"
            />
            <ErrorText>{errors.daily_ad_budget}</ErrorText>
          </div>
        </Section>

        {serverError && (
          <div className="mb-4 rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-center text-sm text-red-400">
            {serverError}
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="mb-4 w-full rounded-xl bg-gradient-to-r from-brand-magenta to-brand-gold px-6 py-4 text-lg font-bold text-black shadow-lg shadow-brand-magenta/20 transition-opacity disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? 'Envoi en cours...' : 'Envoyer le formulaire'}
        </button>
      </form>
    </main>
  )
}
