import { AnimatePresence, motion } from 'motion/react'
import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router'

import { useCart } from '../lib/cart'
import { cx } from '../lib/cx'
import { useWishlist } from '../lib/wishlist'

const links = [
  { to: '/shop', label: 'Shop' },
  { to: '/shop?category=smartphones', label: 'Smartphones' },
  { to: '/shop?category=laptops', label: 'Laptops' },
  { to: '/shop?category=audio', label: 'Audio' },
  { to: '/shop?category=tablets', label: 'Tablets' },
  { to: '/shop?category=wearables', label: 'Wearables' },
]

export function Logo({ className }: { className?: string }) {
  return (
    <Link to="/" className={cx('inline-flex items-center gap-2', className)}>
      <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden>
        <path d="M12.5 3 5.5 13.2h5.2L9.6 21l8.9-11.8h-5.7z" />
      </svg>
      <span className="font-display text-[24px] leading-none">ShopEase</span>
    </Link>
  )
}

export function Nav() {
  const cart = useCart()
  const wishlist = useWishlist()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const category = new URLSearchParams(location.search).get('category')

  useEffect(() => setOpen(false), [location])
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  function isCurrent(to: string) {
    const [path, query = ''] = to.split('?')
    if (path !== location.pathname) return false
    const targetCategory = new URLSearchParams(query).get('category')
    return targetCategory ? category === targetCategory : !category
  }

  return (
    <>
      <div className="flex h-9 items-center justify-center bg-fg px-4 text-center text-[12.5px] text-bg">Free shipping on orders over $500</div>
      <header className={cx('sticky top-0 z-40 transition-[background-color,box-shadow,border-color] duration-300', scrolled ? 'border-b border-line bg-bg/85 backdrop-blur-xl' : 'bg-bg')}>
        <div className="mx-auto grid h-16 max-w-[1280px] grid-cols-[1fr_auto_1fr] items-center px-5 sm:px-8">
          <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Product categories">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                aria-current={isCurrent(l.to) ? 'page' : undefined}
                className={cx(
                  'inline-flex h-9 items-center whitespace-nowrap rounded-[11px] px-2.5 text-[14px] transition-colors hover:bg-surface-2',
                  isCurrent(l.to) ? 'text-fg' : 'text-muted hover:text-fg',
                )}
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <button type="button" aria-label="Open menu" onClick={() => setOpen(true)} className="grid size-10 place-items-center rounded-control xl:hidden">
            <Menu className="size-5" />
          </button>

          <Logo />

          <div className="flex items-center justify-end gap-0.5">
            <Link
              to="/shop?focus=search"
              aria-label="Search products"
              className="grid size-10 place-items-center rounded-control text-muted transition-colors hover:bg-surface-2 hover:text-fg"
            >
              <Search className="size-5" />
            </Link>
            <Link
              to="/wishlist"
              aria-label={`Wishlist, ${wishlist.count} ${wishlist.count === 1 ? 'item' : 'items'} saved`}
              className="relative grid size-10 place-items-center rounded-control text-muted transition-colors hover:bg-surface-2 hover:text-fg"
            >
              <Heart className={cx('size-5 transition-colors', wishlist.count > 0 && 'fill-accent text-accent')} />
              <AnimatePresence>
                {wishlist.count > 0 && (
                  <motion.span
                    key={wishlist.count}
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.6, opacity: 0 }}
                    className="round absolute right-0.5 top-0.5 grid min-w-[18px] place-items-center rounded-full bg-fg px-1 text-[10px] font-semibold tabular-nums text-bg"
                  >
                    {wishlist.count}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>
            <button
              type="button"
              aria-label={`Cart, ${cart.count} ${cart.count === 1 ? 'item' : 'items'}`}
              onClick={() => cart.setOpen(true)}
              className="relative inline-flex h-10 items-center gap-1.5 rounded-control px-2.5 text-[14px] transition-colors hover:bg-surface-2"
            >
              <ShoppingBag className="size-5" />
              <span className="hidden md:inline">Cart</span>
              <AnimatePresence>
                {cart.count > 0 && (
                  <motion.span
                    key={cart.count}
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.6, opacity: 0 }}
                    className="round grid min-w-5 place-items-center rounded-full bg-fg px-1.5 text-[11px] font-semibold tabular-nums text-bg"
                  >
                    {cart.count}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-50 bg-fg/30 xl:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)}>
            <motion.nav
              aria-label="Mobile menu"
              initial={{ x: -24, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -24, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-y-2 left-2 flex w-[300px] max-w-[calc(100%-16px)] flex-col rounded-dialog bg-bg p-5 shadow-drawer"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <Logo />
                <button type="button" aria-label="Close menu" onClick={() => setOpen(false)} className="grid size-10 place-items-center rounded-control hover:bg-surface-2">
                  <X className="size-5" />
                </button>
              </div>
              <ul className="mt-8 flex flex-col gap-1 overflow-y-auto">
                {links.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="flex h-12 items-center rounded-control px-3 font-display text-[28px] hover:bg-surface-2">
                      {l.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link to="/wishlist" className="flex h-12 items-center rounded-control px-3 font-display text-[28px] hover:bg-surface-2">
                    Wishlist
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="flex h-12 items-center rounded-control px-3 font-display text-[28px] hover:bg-surface-2">
                    About
                  </Link>
                </li>
              </ul>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
