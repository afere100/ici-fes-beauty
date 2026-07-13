import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AA Acquisition — Formulaire d\'intake client',
  description:
    "Formulaire d'intake client AA Acquisition : identifiez vos ressources actuelles pour préparer notre réunion de lancement.",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="bg-brand-bg">{children}</body>
    </html>
  )
}
