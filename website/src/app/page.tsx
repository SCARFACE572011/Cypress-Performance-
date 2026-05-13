import type { Metadata } from 'next'
import HeroSection from '@/components/home/HeroSection'
import VehicleSelectorBar from '@/components/home/VehicleSelectorBar'
import CategoryGrid from '@/components/home/CategoryGrid'
import FeaturedProducts from '@/components/home/FeaturedProducts'
import BuildShowcase from '@/components/home/BuildShowcase'
import WhyCypress from '@/components/home/WhyCypress'
import CertifiedInstallers from '@/components/home/CertifiedInstallers'
import BrandStory from '@/components/home/BrandStory'
import EventsTeaser from '@/components/home/EventsTeaser'
import NewsletterSection from '@/components/home/NewsletterSection'

export const metadata: Metadata = {
  title: 'Cypress Performance — Premium Parts for High-End Builds',
  description: 'Premium performance parts for BMW M, Corvette, Lamborghini, McLaren, Porsche, Mercedes-AMG, Audi RS, and other elite platforms. Born from Cypress Racing Co.',
  alternates: {
    canonical: 'https://cypressperformance.com',
  },
  openGraph: {
    type: 'website',
    url: 'https://cypressperformance.com',
    title: 'Cypress Performance — Premium Parts for High-End Builds',
    description: 'Premium performance parts for BMW M, Corvette, Lamborghini, McLaren, Porsche, Mercedes-AMG, Audi RS, and other elite platforms.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1200&q=80',
        width: 1200,
        height: 630,
        alt: 'Cypress Performance — Premium Automotive Parts',
      },
    ],
  },
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <VehicleSelectorBar />
      <CategoryGrid />
      <FeaturedProducts />
      <BuildShowcase />
      <WhyCypress />
      <CertifiedInstallers />
      <BrandStory />
      <EventsTeaser />
      <NewsletterSection />
    </>
  )
}
