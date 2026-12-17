import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

import { bySlug } from '../../data/products'

interface WishlistState {
  slugs: string[]
  has: (slug: string) => boolean
  toggle: (slug: string) => void
  remove: (slug: string) => void
  count: number
}

const WishlistContext = createContext<WishlistState | null>(null)
const KEY = 'shopease-wishlist'

function readSlugs(): string[] {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(KEY) ?? '[]')
    if (!Array.isArray(parsed)) return []
    return [...new Set(parsed.filter((slug): slug is string => typeof slug === 'string' && Boolean(bySlug(slug))))]
  } catch {
    return []
  }
}

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [slugs, setSlugs] = useState<string[]>(readSlugs)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(slugs))
    } catch {
      // The wishlist still works for this visit if storage is unavailable.
    }
  }, [slugs])

  const has = useCallback((slug: string) => slugs.includes(slug), [slugs])

  const toggle = useCallback((slug: string) => {
    if (!bySlug(slug)) return
    setSlugs((prev) => (prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug]))
  }, [])

  const remove = useCallback((slug: string) => setSlugs((prev) => prev.filter((item) => item !== slug)), [])

  const value = useMemo<WishlistState>(() => ({ slugs, has, toggle, remove, count: slugs.length }), [slugs, has, toggle, remove])

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
}

export function useWishlist(): WishlistState {
  const ctx = useContext(WishlistContext)
  if (!ctx) throw new Error('useWishlist outside WishlistProvider')
  return ctx
}
