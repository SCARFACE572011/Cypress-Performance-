'use client'

import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { X, ShoppingCart, ChevronRight } from 'lucide-react'
import { useCart } from '@/context/CartContext'

interface MobileMenuProps {
  isOpen: boolean
  onClose: () => void
  links: { label: string; href: string }[]
}

export default function MobileMenu({ isOpen, onClose, links }: MobileMenuProps) {
  const { itemCount, openCart } = useCart()

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 z-50 lg:hidden"
          />

          {/* Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="fixed right-0 top-0 bottom-0 w-80 bg-brand-black border-l border-white/[0.08] z-50 flex flex-col lg:hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-white/[0.08]">
              <div>
                <p className="font-heading text-base font-bold text-white">CYPRESS</p>
                <p className="text-[9px] text-brand-silver tracking-[0.25em] uppercase font-body">PERFORMANCE</p>
              </div>
              <button onClick={onClose} className="p-2 text-brand-silver hover:text-white transition-colors rounded-lg hover:bg-white/5">
                <X size={20} />
              </button>
            </div>

            {/* Nav links */}
            <nav className="flex-1 overflow-y-auto p-4">
              {links.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                >
                  <Link
                    href={link.href}
                    onClick={onClose}
                    className="flex items-center justify-between py-4 text-white hover:text-brand-cyan transition-colors border-b border-white/5 font-body group"
                  >
                    <span className="text-base font-medium">{link.label}</span>
                    <ChevronRight size={16} className="text-brand-silver group-hover:text-brand-cyan transition-colors" />
                  </Link>
                </motion.div>
              ))}
            </nav>

            {/* Footer */}
            <div className="p-6 border-t border-white/[0.08] space-y-3">
              <button
                onClick={() => { openCart(); onClose() }}
                className="w-full flex items-center justify-between bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl px-4 py-3 text-white transition-colors font-body"
              >
                <span className="text-sm font-medium">View Cart</span>
                <div className="flex items-center gap-2">
                  {itemCount > 0 && (
                    <span className="bg-brand-cyan text-brand-black text-xs font-bold px-2 py-0.5 rounded-full">
                      {itemCount}
                    </span>
                  )}
                  <ShoppingCart size={16} />
                </div>
              </button>
              <p className="text-center text-xs text-brand-silver font-body">
                by Cypress Racing Co.
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
