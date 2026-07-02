import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, DM_Sans } from 'next/font/google'
import PwaInit from '@/components/PwaInit'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://medericsouccar.com'),
  title: {
    default: 'Médéric Souccar — Courtier Immobilier RE/MAX Vision à Gatineau',
    template: '%s · Médéric Souccar',
  },
  description:
    "Courtier immobilier agréé à Gatineau et dans l'Outaouais. Achat, vente et évaluation gratuite de propriétés avec un service personnalisé.",
  keywords: [
    'courtier immobilier Gatineau',
    'agent immobilier Outaouais',
    'maison à vendre Gatineau',
    'évaluation gratuite maison',
    'RE/MAX Vision',
    'Aylmer immobilier',
  ],
  manifest: '/manifest.json',
  appleWebApp: { capable: true, statusBarStyle: 'default', title: 'Médéric Souccar' },
  openGraph: {
    title: 'Médéric Souccar — Courtier Immobilier RE/MAX Vision',
    description:
      "Vendre ou acheter avec confiance à Gatineau et dans l'Outaouais. Évaluation gratuite, accompagnement personnalisé.",
    url: 'https://medericsouccar.com',
    siteName: 'Médéric Souccar',
    locale: 'fr_CA',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Médéric Souccar — Courtier Immobilier',
    description: "Votre expert immobilier à Gatineau et dans l'Outaouais.",
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  themeColor: '#111111',
  width: 'device-width',
  initialScale: 1,
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'RealEstateAgent',
  name: 'Médéric Souccar',
  description:
    "Courtier immobilier agréé chez RE/MAX Vision, au service des acheteurs et vendeurs de Gatineau et de l'Outaouais.",
  url: 'https://medericsouccar.com',
  telephone: '+1-819-743-9192',
  email: 'mederic@medericsouccar.com',
  areaServed: [
    { '@type': 'City', name: 'Gatineau' },
    { '@type': 'Place', name: 'Aylmer' },
    { '@type': 'AdministrativeArea', name: 'Outaouais' },
  ],
  address: {
    '@type': 'PostalAddress',
    streetAddress: '225 boul. de la Gappe, unité 102',
    addressLocality: 'Gatineau',
    addressRegion: 'QC',
    addressCountry: 'CA',
  },
  memberOf: { '@type': 'Organization', name: 'RE/MAX Vision' },
  knowsLanguage: ['fr-CA', 'en-CA'],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${cormorant.variable} ${dmSans.variable}`}>
      <head>
        <link rel="apple-touch-icon" sizes="180x180" href="/icons/apple-touch-icon.png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased">
        <PwaInit />
        {children}
      </body>
    </html>
  )
}
