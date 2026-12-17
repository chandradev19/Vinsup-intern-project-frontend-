import { Heart } from 'lucide-react'
import { motion } from 'motion/react'
import { useState } from 'react'
import { Link } from 'react-router'

import { money, useCart } from '../lib/cart'
import { cx } from '../lib/cx'
import { useWishlist } from '../lib/wishlist'
import type { Product } from '../../data/products'

export function ProductCard({ product, index = 0, priority }: { product: Product; index?: number; priority?: boolean }) {
  const cart = useCart()
  const wishlist = useWishlist()
  const [added, setAdded] = useState(false)
  const saved = wishlist.has(product.slug)

  function quickAdd(e: React.MouseEvent) {
    e.preventDefault()
    cart.add(product, product.options?.values[0])
    setAdded(true)
    window.setTimeout(() => setAdded(false), 1400)
  }

  function toggleWishlist(e: React.MouseEvent) {
    e.preventDefault()
    e.stopPropagation()
    wishlist.toggle(product.slug)
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -6% 0px' }}
      transition={{ duration: 0.7, delay: (index % 4) * 0.07, ease: [0.22, 1, 0.36, 1] }}
      className="group"
    >
      <Link to={`/product/${product.slug}`} className="block">
        <div className="image-frame relative aspect-[3/4] rounded-image">
          <img
            src={product.image}
            alt={product.name}
            loading={priority ? 'eager' : 'lazy'}
            className="size-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
          />
          {product.badge && (
            <span
              className={cx(
                'absolute left-3 top-3 rounded-[10px] px-2.5 py-1 text-[12px] font-medium backdrop-blur',
                product.badge === 'Low stock' ? 'bg-accent-soft/90 text-accent' : 'bg-surface/90 text-fg',
              )}
            >
              {product.badge}
            </span>
          )}
          <button
            type="button"
            onClick={toggleWishlist}
            aria-pressed={saved}
            aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
            className={cx(
              'round absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-surface/90 shadow-soft backdrop-blur transition-colors hover:bg-surface',
              saved ? 'text-accent' : 'text-fg',
            )}
          >
            <Heart className={cx('size-[18px] transition-colors', saved && 'fill-current')} />
          </button>
          <button
            type="button"
            onClick={quickAdd}
            className={cx(
              'absolute inset-x-3 bottom-3 h-11 rounded-[12px] bg-fg text-[14px] font-medium text-bg opacity-100 transition-[opacity,transform,background-color] duration-300 hover:bg-[#33302b] lg:translate-y-2 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100 lg:focus-visible:translate-y-0 lg:focus-visible:opacity-100',
              added && 'bg-accent hover:bg-accent',
            )}
          >
            {added ? 'Added to cart' : 'Add to cart'}
          </button>
        </div>
        <div className="mt-3.5 flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-3">
          <div className="min-w-0">
            <h3 className="truncate text-[15px] font-medium">{product.name}</h3>
            <p className="mt-0.5 truncate text-[13px] text-muted">{product.short}</p>
          </div>
          <p className="shrink-0 text-[14px] tabular-nums sm:text-[15px]">
            {product.compareAt && <span className="mr-2 text-faint line-through">{money(product.compareAt)}</span>}
            {money(product.price)}
          </p>
        </div>
      </Link>
    </motion.article>
  )
}
