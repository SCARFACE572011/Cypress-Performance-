'use client'

import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import type { Product } from '@/types/product'
import { createCart, addToCart } from '@/lib/shopify'

export interface CartItem {
  product: Product
  quantity: number
  variantId?: string
  lineId?: string // Shopify cart line ID for mutations
}

interface CartContextValue {
  items: CartItem[]
  isOpen: boolean
  itemCount: number
  subtotal: number
  cartId: string | null
  checkoutUrl: string | null
  addItem: (product: Product, quantity?: number) => void
  removeItem: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
  openCart: () => void
  closeCart: () => void
  handleCheckout: () => void
}

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [isOpen, setIsOpen] = useState(false)
  const [cartId, setCartId] = useState<string | null>(null)
  const [checkoutUrl, setCheckoutUrl] = useState<string | null>(null)

  // Rehydrate cart from localStorage
  useEffect(() => {
    const stored = localStorage.getItem('cypress-cart')
    if (stored) {
      try {
        const parsed = JSON.parse(stored)
        setItems(parsed.items ?? [])
        setCartId(parsed.cartId ?? null)
        setCheckoutUrl(parsed.checkoutUrl ?? null)
      } catch {
        // ignore
      }
    }
  }, [])

  // Persist to localStorage whenever cart changes
  useEffect(() => {
    localStorage.setItem('cypress-cart', JSON.stringify({ items, cartId, checkoutUrl }))
  }, [items, cartId, checkoutUrl])

  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0)
  const subtotal = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0)

  const addItem = useCallback(async (product: Product, quantity = 1) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.product.id === product.id)
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + quantity } : i
        )
      }
      return [...prev, { product, quantity, variantId: product.variantId }]
    })
    setIsOpen(true)

    // Sync to Shopify when a variantId is available
    if (product.variantId) {
      if (!cartId) {
        const result = await createCart(product.variantId, quantity)
        if (result) {
          setCartId(result.cartId)
          setCheckoutUrl(result.checkoutUrl)
        }
      } else {
        const newUrl = await addToCart(cartId, product.variantId, quantity)
        if (newUrl) setCheckoutUrl(newUrl)
      }
    }
  }, [cartId])

  const removeItem = useCallback((productId: string) => {
    setItems((prev) => prev.filter((i) => i.product.id !== productId))
  }, [])

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((i) => i.product.id !== productId))
    } else {
      setItems((prev) =>
        prev.map((i) => (i.product.id === productId ? { ...i, quantity } : i))
      )
    }
  }, [])

  const clearCart = useCallback(() => {
    setItems([])
    setCartId(null)
    setCheckoutUrl(null)
  }, [])

  const openCart = useCallback(() => setIsOpen(true), [])
  const closeCart = useCallback(() => setIsOpen(false), [])

  const handleCheckout = useCallback(() => {
    if (checkoutUrl && checkoutUrl !== '#') {
      window.location.href = checkoutUrl
    }
  }, [checkoutUrl])

  return (
    <CartContext.Provider
      value={{
        items,
        isOpen,
        itemCount,
        subtotal,
        cartId,
        checkoutUrl,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        openCart,
        closeCart,
        handleCheckout,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
