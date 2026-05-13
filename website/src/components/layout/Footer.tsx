import Link from 'next/link'
import { Globe, Play } from 'lucide-react'
import CarbonDivider from '@/components/ui/CarbonDivider'

const shopLinks = [
  { label: 'All Parts', href: '/shop' },
  { label: 'Shop by Vehicle', href: '/vehicles' },
  { label: 'Carbon Fiber Aero', href: '/shop?category=carbon-fiber-aero' },
  { label: 'Exhaust Systems', href: '/shop?category=exhaust-systems' },
  { label: 'Suspension', href: '/shop?category=suspension' },
  { label: 'New Arrivals', href: '/shop?new=true' },
]

const companyLinks = [
  { label: 'About Cypress', href: '/about' },
  { label: 'Builds', href: '/builds' },
  { label: 'Events', href: '/events' },
  { label: 'Merch', href: '/merch' },
  { label: 'Contact', href: '/contact' },
]

const legalLinks = [
  { label: 'Shipping Policy', href: '#' },
  { label: 'Return Policy', href: '#' },
  { label: 'Terms of Service', href: '#' },
  { label: 'Privacy Policy', href: '#' },
]

export default function Footer() {
  return (
    <footer className="bg-brand-black border-t border-white/[0.06] mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="block mb-4">
              <p className="font-heading text-2xl font-bold text-white tracking-tight">CYPRESS</p>
              <p className="text-[10px] text-brand-silver tracking-[0.3em] uppercase font-body">PERFORMANCE</p>
            </Link>
            <p className="text-sm text-brand-silver leading-relaxed font-body mb-6">
              Premium performance parts for drivers who want more. Born from Cypress Racing Co.
            </p>
            {/* Socials */}
            <div className="flex items-center gap-3">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="p-2 bg-white/5 hover:bg-brand-cyan/20 border border-white/10 hover:border-brand-cyan/30 rounded-lg text-brand-silver hover:text-brand-cyan transition-all">
                <Globe size={16} />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" className="p-2 bg-white/5 hover:bg-brand-cyan/20 border border-white/10 hover:border-brand-cyan/30 rounded-lg text-brand-silver hover:text-brand-cyan transition-all">
                <Play size={16} />
              </a>
              {/* TikTok icon */}
              <a href="https://tiktok.com" target="_blank" rel="noreferrer" className="p-2 bg-white/5 hover:bg-brand-cyan/20 border border-white/10 hover:border-brand-cyan/30 rounded-lg text-brand-silver hover:text-brand-cyan transition-all">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.78 1.52V6.76a4.85 4.85 0 01-1.01-.07z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-xs font-semibold text-white tracking-[0.15em] uppercase mb-5 font-body">Shop</h4>
            <ul className="space-y-3">
              {shopLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="inline-block py-1 text-sm text-brand-silver hover:text-white transition-colors font-body">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-xs font-semibold text-white tracking-[0.15em] uppercase mb-5 font-body">Company</h4>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="inline-block py-1 text-sm text-brand-silver hover:text-white transition-colors font-body">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-xs font-semibold text-white tracking-[0.15em] uppercase mb-5 font-body">Legal</h4>
            <ul className="space-y-3">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="inline-block py-1 text-sm text-brand-silver hover:text-white transition-colors font-body">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <CarbonDivider className="my-10" accent />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-brand-silver font-body">
            © {new Date().getFullYear()} Cypress Performance · Cypress Racing Co. All rights reserved.
          </p>
          <p className="text-xs text-brand-silver/50 font-body">
            by Cypress Land Company
          </p>
        </div>
      </div>
    </footer>
  )
}
