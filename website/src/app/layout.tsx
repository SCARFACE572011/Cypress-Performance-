import type { Metadata, Viewport } from 'next'
import { Space_Grotesk, Inter } from 'next/font/google'
import './globals.css'
import NavBar from '@/components/layout/NavBar'
import Footer from '@/components/layout/Footer'
import AnnouncementBar from '@/components/layout/AnnouncementBar'
import CartDrawer from '@/components/layout/CartDrawer'
import PageTransitionWrapper from '@/components/layout/PageTransitionWrapper'
import JsonLd, { organizationSchema, websiteSchema } from '@/components/seo/JsonLd'
import { CartProvider } from '@/context/CartContext'
import { VehicleProvider } from '@/context/VehicleContext'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-heading',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Cypress Performance — Premium Parts for High-End Builds',
    template: '%s | Cypress Performance',
  },
  description: 'Cypress Performance delivers premium aftermarket parts, curated upgrades, and motorsport-inspired products for BMW M, Corvette, Lamborghini, McLaren, Porsche, AMG, Audi RS, and other elite platforms.',
  keywords: [
    'high-end performance parts',
    'BMW performance parts',
    'Corvette performance parts',
    'Lamborghini parts',
    'McLaren parts',
    'Porsche performance parts',
    'carbon fiber aero',
    'premium aftermarket parts',
    'track performance upgrades',
    'luxury car performance',
    'Cypress Racing',
    'Cypress Performance',
    'performance parts installation San Fernando',
    'Formula Collision Werks',
  ],
  authors: [{ name: 'Cypress Performance' }],
  creator: 'Cypress Performance',
  publisher: 'Cypress Performance',
  openGraph: {
    type: 'website',
    siteName: 'Cypress Performance',
    title: 'Cypress Performance — Premium Parts for High-End Builds',
    description: 'Premium aftermarket parts for BMW M, Corvette, Lamborghini, McLaren, Porsche, AMG, and other elite platforms.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1200&q=80',
        width: 1200,
        height: 630,
        alt: 'Cypress Performance',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cypress Performance',
    description: 'Premium performance parts for serious builds.',
    images: ['https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1200&q=80'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#0A0A0B',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <head>
        <JsonLd schema={organizationSchema} />
        <JsonLd schema={websiteSchema} />
      </head>
      <body className="font-body antialiased bg-brand-black text-white">
        <CartProvider>
          <VehicleProvider>
            <AnnouncementBar />
            <NavBar />
            <main className="min-h-screen pt-16">
              <PageTransitionWrapper>
                {children}
              </PageTransitionWrapper>
            </main>
            <Footer />
            <CartDrawer />
          </VehicleProvider>
        </CartProvider>
      </body>
    </html>
  )
}
