'use client'

import { ReactNode } from 'react'

export function Section({
  number,
  title,
  children,
}: {
  number: number
  title: string
  children: ReactNode
}) {
  return (
    <section className="mb-6 rounded-2xl border border-white/10 bg-brand-card p-6 shadow-lg shadow-black/20 sm:p-8">
      <h2 className="mb-6 flex items-center gap-3 border-b border-white/10 pb-4 text-lg font-bold text-white">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-magenta to-brand-gold text-sm font-bold text-black">
          {number}
        </span>
        {title}
      </h2>
      <div className="space-y-5">{children}</div>
    </section>
  )
}

export function Label({ children, required }: { children: ReactNode; required?: boolean }) {
  return (
    <label className="mb-1.5 block text-sm font-semibold text-gray-200">
      {children} {required && <span className="text-brand-magenta">*</span>}
    </label>
  )
}

export function ErrorText({ children }: { children?: string }) {
  if (!children) return null
  return <p className="mt-1.5 text-sm text-red-400">{children}</p>
}

export function InfoBox({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-lg border border-brand-gold/30 bg-brand-gold/10 px-4 py-3 text-sm leading-relaxed text-gray-200">
      {children}
    </div>
  )
}

const fieldBase =
  'w-full rounded-lg border bg-brand-bg px-4 py-3 text-white placeholder-gray-500 outline-none transition-colors focus:ring-2'

export function fieldClass(error?: string) {
  return `${fieldBase} ${
    error
      ? 'border-red-500 focus:ring-red-500/30'
      : 'border-white/15 focus:border-brand-magenta focus:ring-brand-magenta/20'
  }`
}

export function YesNo({
  value,
  onChange,
  error,
}: {
  value: boolean | null
  onChange: (v: boolean) => void
  error?: string
}) {
  return (
    <div>
      <div className="flex gap-3">
        {(
          [
            { label: 'Oui', v: true },
            { label: 'Non', v: false },
          ] as const
        ).map(opt => (
          <button
            key={opt.label}
            type="button"
            onClick={() => onChange(opt.v)}
            className={`flex-1 rounded-lg border px-4 py-3 text-sm font-semibold transition-colors ${
              value === opt.v
                ? 'border-transparent bg-gradient-to-r from-brand-magenta to-brand-gold text-black'
                : 'border-white/15 bg-brand-bg text-gray-300 hover:border-white/30'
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
