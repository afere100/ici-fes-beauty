'use client'

import { ReactNode } from 'react'

export function Modal({
  title,
  children,
  actions,
}: {
  title: string
  children: ReactNode
  actions: ReactNode
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="w-full max-w-sm rounded-2xl border border-[var(--surface-border)] bg-[var(--surface)] p-6 shadow-2xl">
        <h3 className="mb-3 text-lg font-bold text-[var(--text)]">{title}</h3>
        <div className="mb-6 text-sm leading-relaxed text-[var(--text-muted)]">{children}</div>
        <div className="flex gap-3">{actions}</div>
      </div>
    </div>
  )
}
