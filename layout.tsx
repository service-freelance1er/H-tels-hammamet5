import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: {
    default: 'Palm Beach Hôtel & Spa | Hammamet, Tunisie',
    template: '%s | Palm Beach Hôtel & Spa',
  },
  description: 'Découvrez PALM BEACH HÔTEL & SPA à Hammamet : plage privée, vue sur mer, spa et art de vivre méditerranéen. Réservez votre séjour en Tunisie.',
  metadataBase: new URL('https://www.palmbeachhotel.tn'),
  openGraph: {
    title: 'Palm Beach Hôtel & Spa | Hammamet',
    description: 'L’élégance méditerranéenne, les pieds dans le sable.',
    url: 'https://www.palmbeachhotel.tn',
    siteName: 'Palm Beach Hôtel & Spa',
    locale: 'fr_TN',
    type: 'website',
  },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#0b1b2a',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fr"><body className="antialiased">{children}{process.env.NODE_ENV === 'production' && <Analytics />}</body></html>
}
