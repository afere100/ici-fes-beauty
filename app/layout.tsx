import type { Metadata } from 'next'
import config from '@/config'
import './globals.css'

export const metadata: Metadata = {
  title: `${config.formTitle} — ${config.salonName}`,
  description: `${config.formTitle} لـ ${config.salonName}`,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  )
}
