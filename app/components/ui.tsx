'use client'

import { ReactNode } from 'react'

export function Label({ children, required }: { children: ReactNode; required?: boolean }) {
  return (
    <label className="mb-1.5 block text-sm font-semibold text-[var(--text)]">
      {children} {required && <span className="text-[var(--accent-magenta)]">*</span>}
    </label>
  )
}

export function ErrorText({ children }: { children?: string }) {
  if (!children) return null
  return <p className="mt-1.5 text-sm text-[var(--danger)]">{children}</p>
}

export function InfoBox({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-lg border border-[var(--info-border)] bg-[var(--info-bg)] px-4 py-3 text-sm leading-relaxed text-[var(--text)]">
      {children}
    </div>
  )
}

const fieldBase =
  'w-full rounded-lg border bg-[var(--field-bg)] px-4 py-3 text-[var(--text)] placeholder-[var(--text-muted)] outline-none transition-colors focus:ring-2'

export function fieldClass(error?: string) {
  return `${fieldBase} ${
    error
      ? 'border-[var(--danger)] focus:ring-[var(--danger)]/25'
      : 'border-[var(--field-border)] focus:border-[var(--brand-magenta)] focus:ring-[var(--brand-magenta)]/20'
  }`
}

export function YesNo({
  value,
  onChange,
  error,
  yesLabel,
  noLabel,
}: {
  value: boolean | null
  onChange: (v: boolean) => void
  error?: string
  yesLabel: string
  noLabel: string
}) {
  return (
    <div>
      <div className="flex gap-3">
        {(
          [
            { label: yesLabel, v: true },
            { label: noLabel, v: false },
          ] as const
        ).map(opt => (
          <button
            key={opt.label}
            type="button"
            onClick={() => onChange(opt.v)}
            className={`flex-1 rounded-lg border px-4 py-3 text-sm font-semibold transition-colors ${
              value === opt.v
                ? 'border-transparent bg-gradient-to-r from-[var(--brand-magenta)] to-[var(--brand-gold)] text-black'
                : 'border-[var(--field-border)] bg-[var(--field-bg)] text-[var(--text-muted)] hover:border-[var(--accent-magenta)]'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
      <ErrorText>{error}</ErrorText>
    </div>
  )
}

export function StepCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mb-6 rounded-2xl border border-[var(--surface-border)] bg-[var(--surface)] p-6 shadow-lg shadow-black/10 sm:p-8">
      <h2 className="mb-6 border-b border-[var(--surface-border)] pb-4 text-lg font-bold text-[var(--text)]">
        {title}
      </h2>
      <div className="space-y-5">{children}</div>
    </section>
  )
}
