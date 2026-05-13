'use client'

import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { X, Minus, Plus, ShoppingBag, ArrowRight } from 'lucide-react'
import { useCart } from '@/context/CartContext'
import { formatPrice } from '@/lib/utils'
import Button from '@/components/ui/Button'

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, subtotal, checkoutUrl, handleCheckout } = useCart()

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 bg-black/70 z-50"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-brand-black border-l border-white/[0.08] z-50 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-white/[0.08]">
              <div className="flex items-center gap-3">
                <ShoppingBag size={20} className="text-brand-cyan" />
                <h2 className="font-heading text-lg font-bold text-white">Your Build Cart</h2>
              </div>
              <button
                onClick={closeCart}
                className="p-2 text-brand-silver hover:text-white rounded-lg hover:bg-white/5 transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center gap-4">
                  <div className="p-6 rounded-full bg-white/5">
                    <ShoppingBag size={32} className="text-brand-silver" />
                  </div>
                  <div>
                    <p className="text-white font-medium font-body">Your cart is empty</p>
                    <p className="text-sm text-brand-silver font-body mt-1">Start building your dream car.</p>
                  </div>
                  <Button href="/shop" onClick={closeCart} variant="outline" size="sm">
                    Browse Parts
                  </Button>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.product.id} className="flex gap-4 p-4 bg-white/[0.03] rounded-xl border border-white/[0.06]">
                    {/* Image */}
                    <div className="relative w-20 h-20 rounded-lg overflow-hidden shrink-0 bg-white/5">
                      <Image
                        src={item.product.images[0]}
                        alt={item.product.name}
                        fill
                        className="object-cover"
                      />
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <p className="text-[10px] text-brand-silver uppercase tracking-wider font-body">{item.product.brand}</p>
                      <Link
                        href={`/shop/${item.product.handle}`}
                        onClick={closeCart}
                        className="text-sm font-medium text-white hover:text-brand-cyan transition-colors line-clamp-2 font-body"
                      >
                        {item.product.name}
                      </Link>
                      <p className="text-sm text-brand-cyan font-semibold font-body mt-1">
                        {formatPrice(item.product.salePrice ?? item.product.price)}
                      </p>

                      {/* Quantity controls */}
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="w-6 h-6 rounded border border-white/10 flex items-center justify-center text-brand-silver hover:text-white hover:border-white/30 transition-colors"
                        >
                          <Minus size={10} />
                        </button>
                        <span className="text-sm text-white w-4 text-center font-body">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          className="w-6 h-6 rounded border border-white/10 flex items-center justify-center text-brand-silver hover:text-white hover:border-white/30 transition-colors"
                        >
                          <Plus size={10} />
                        </button>
                        <button
                          onClick={() => removeItem(item.product.id)}
                          className="ml-auto text-brand-silver hover:text-red-400 transition-colors"
                          aria-label="Remove item"
                        >
                          <X size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-6 border-t border-white/[0.08] space-y-4">
                <div className="flex justify-between text-sm font-body">
                  <span className="text-brand-silver">Subtotal</span>
                  <span className="text-white font-semibold">{formatPrice(subtotal)}</span>
                </div>
                <p className="text-xs text-brand-silver font-body">Shipping and taxes calculated at checkout.</p>
                <Button
                  variant="primary"
                  fullWidth
                  iconRight={<ArrowRight size={16} />}
                  onClick={checkoutUrl && checkoutUrl !== '#' ? handleCheckout : undefined}
                  href={!checkoutUrl || checkoutUrl === '#' ? '/contact' : undefined}
                >
                  {checkoutUrl && checkoutUrl !== '#' ? 'Proceed to Checkout' : 'Request Quote'}
                </Button>
                {(!checkoutUrl || checkoutUrl === '#') && (
                  <p className="text-[11px] text-brand-silver/60 font-body text-center">
                    Connect Shopify in <code className="text-brand-cyan/70">.env.local</code> to enable direct checkout.
                  </p>
                )}
                <Button variant="ghost" fullWidth size="sm" href="/shop" onClick={closeCart}>
                  Continue Shopping
                </Button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
