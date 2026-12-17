import { ArrowRight } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Link } from 'react-router'

import { Container, inputClass } from './ui'
import { Logo } from './Nav'

const columns = [
  {
    title: 'Shop',
    links: [
      ['All products', '/shop'],
      ['Smartphones', '/shop?category=smartphones'],
      ['Laptops', '/shop?category=laptops'],
      ['Audio', '/shop?category=audio'],
      ['Tablets', '/shop?category=tablets'],
      ['Wearables', '/shop?category=wearables'],
    ],
  },
  {
    title: 'Help',
    links: [
      ['Search products', '/shop?focus=search'],
      ['Wishlist', '/wishlist'],
      ['Shipping and returns', '/about'],
      ['Contact', '/about'],
    ],
  },
  {
    title: 'ShopEase',
    links: [
      ['About', '/about'],
      ['Our promise', '/about'],
      ['Warranty', '/about'],
    ],
  },
]

export function Footer() {
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)

  function submit(e: FormEvent) {
    e.preventDefault()
    setDone(true)
  }

  return (
    <footer className="mt-24 border-t border-line">
      <Container className="py-16">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr]">
          <div className="max-w-md">
            <h2 className="font-display text-[36px] leading-[1.05]">Product news, once a month</h2>
            <p className="mt-3 text-[15px] text-muted">New arrivals, buying guides and occasional member prices. This demo does not send email.</p>
            {done ? (
              <p className="mt-6 inline-flex min-h-12 items-center rounded-control bg-surface-2 px-5 py-3 text-[15px]">You are on the list. No email was saved.</p>
            ) : (
              <form onSubmit={submit} className="mt-6 flex gap-2">
                <label className="sr-only" htmlFor="newsletter">
                  Email
                </label>
                <input id="newsletter" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className={inputClass} />
                <button type="submit" aria-label="Subscribe" className="grid size-12 shrink-0 place-items-center rounded-control bg-fg text-bg transition-colors hover:bg-[#33302b]">
                  <ArrowRight className="size-4" />
                </button>
              </form>
            )}
          </div>
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3">
            {columns.map((col) => (
              <div key={col.title}>
                <p className="text-[13px] font-medium">{col.title}</p>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {col.links.map(([label, to]) => (
                    <li key={label}>
                      <Link to={to} className="text-[14px] text-muted transition-colors hover:text-fg">
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-16 flex flex-col-reverse items-start justify-between gap-4 border-t border-line pt-6 sm:flex-row sm:items-center">
          <p className="text-[13px] text-faint">© {new Date().getFullYear()} ShopEase. Technology, made simple.</p>
          <Logo className="text-muted" />
        </div>
      </Container>
    </footer>
  )
}
