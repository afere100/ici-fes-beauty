'use client'

import type { Lang } from '../lib/i18n'
import type { Theme } from '../lib/theme'

export function TopBar({
  brandName,
  lang,
  onLangChange,
  theme,
  onThemeChange,
  themeLightLabel,
  themeDarkLabel,
}: {
  brandName: string
  lang: Lang
  onLangChange: (l: Lang) => void
  theme: Theme
  onThemeChange: (t: Theme) => void
  themeLightLabel: string
  themeDarkLabel: string
}) {
  return (
    <div className="sticky top-0 z-20 flex items-center justify-between border-b border-[var(--surface-border)] bg-[var(--surface)]/90 px-4 py-3 backdrop-blur">
      <p className="text-sm font-black tracking-wide text-[var(--text)]">
        AA{' '}
        <span className="bg-gradient-to-r from-[var(--brand-magenta)] to-[var(--brand-gold)] bg-clip-text text-transparent">
          ACQUISITION
        </span>
      </p>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => onThemeChange(theme === 'dark' ? 'light' : 'dark')}
          aria-label={theme === 'dark' ? themeLightLabel : themeDarkLabel}
          title={theme === 'dark' ? themeLightLabel : themeDarkLabel}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--field-border)] bg-[var(--field-bg)] text-[var(--text)] transition-colors hover:border-[var(--accent-magenta)]"
        >
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>
        <div className="flex overflow-hidden rounded-full border border-[var(--field-border)] text-xs font-semibold">
          <button
            type="button"
            onClick={() => onLangChange('fr')}
            className={`px-3 py-1.5 transition-colors ${
              lang === 'fr'
                ? 'bg-gradient-to-r from-[var(--brand-magenta)] to-[var(--brand-gold)] text-black'
                : 'bg-[var(--field-bg)] text-[var(--text-muted)]'
            }`}
          >
            FR
          </button>
          <button
            type="button"
            onClick={() => onLangChange('ar')}
            className={`px-3 py-1.5 transition-colors ${
              lang === 'ar'
                ? 'bg-gradient-to-r from-[var(--brand-magenta)] to-[var(--brand-gold)] text-black'
                : 'bg-[var(--field-bg)] text-[var(--text-muted)]'
            }`}
          >
            AR
          </button>
        </div>
      </div>
    </div>
  )
}
