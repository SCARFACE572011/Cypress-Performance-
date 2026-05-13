'use client'

import { useState } from 'react'
import { X, Zap } from 'lucide-react'
import Link from 'next/link'

export default function AnnouncementBar() {
  const [dismissed, setDismissed] = useState(false)

  if (dismissed) return null

  return (
    <div className="bg-brand-cyan text-brand-black text-xs font-semibold py-2 px-4 flex items-center justify-center gap-2 relative font-body">
      <Zap size={12} className="shrink-0" />
      <span>
        Free shipping on orders over $500 · &nbsp;
        <Link href="/shop" className="underline hover:no-underline">
          Shop Now
        </Link>
      </span>
      <button
        onClick={() => setDismissed(true)}
        className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-black/10 rounded transition-colors"
        aria-label="Dismiss announcement"
      >
        <X size={12} />
      </button>
    </div>
  )
}
