'use client'

export function ProgressBar({
  step,
  total,
  label,
}: {
  step: number
  total: number
  label: string
}) {
  const pct = (step / total) * 100
  return (
    <div className="mx-auto mb-6 max-w-2xl px-4">
      <p className="mb-2 text-center text-sm font-medium text-[var(--text-muted)]">{label}</p>
      <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--field-bg)]">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[var(--brand-magenta)] to-[var(--brand-gold)] transition-all duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}
