import type { Metadata } from 'next'
import { Cairo } from 'next/font/google'
import './globals.css'

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  variable: '--font-arabic',
  display: 'swap',
})

export const metadata: Metadata = {
  title: "AA Acquisition — Formulaire d'intake client",
  description:
    "Formulaire d'intake client AA Acquisition : identifiez vos ressources actuelles pour préparer notre réunion de lancement.",
}

const initScript = `
(function () {
  try {
    var theme = localStorage.getItem('aa-theme');
    if (theme !== 'dark' && theme !== 'light') {
      theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    document.documentElement.classList.toggle('dark', theme === 'dark');
    var lang = localStorage.getItem('aa-lang');
    if (lang !== 'ar' && lang !== 'fr') lang = 'fr';
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  } catch (e) {}
})();
`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning className={cairo.variable}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: initScript }} />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  )
}
