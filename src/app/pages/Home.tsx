import { ArrowRight, RefreshCcw, ShieldCheck, Truck } from 'lucide-react'
import { motion } from 'motion/react'
import { Link } from 'react-router'

import { categories, featured, newArrivals } from '../../data/products'
import { ProductCard } from '../components/ProductCard'
import { Button, ButtonLink, Container, Reveal, SectionTitle } from '../components/ui'
import { cx } from '../lib/cx'

const ease = [0.22, 1, 0.36, 1] as const

export function Home() {
  return (
    <>
      {/* Hero */}
      <section className="pt-10 sm:pt-16">
        <Container>
          <div className="grid items-end gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
            <div className="pb-4">
              <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }} className="text-[14px] text-muted">
                The 2026 collection
              </motion.p>
              <h1 className="font-display mt-4 text-[56px] leading-[0.98] sm:text-[80px] lg:text-[96px]">
                {['Technology,', 'made simple'].map((line, i) => (
                  <span key={line} className="block overflow-hidden pb-[0.18em] -mb-[0.18em]">
                    <motion.span className="block" initial={{ y: '100%' }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.1 + i * 0.12, ease }}>
                      {i === 1 ? (
                        <>
                          made <em className="italic text-accent">simple</em>
                        </>
                      ) : (
                        line
                      )}
                    </motion.span>
                  </span>
                ))}
              </h1>
              <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.45, ease }} className="mt-6 max-w-md text-[17px] leading-relaxed text-muted">
                Phones, laptops, audio, tablets and wearables, chosen for how they feel to use every day. Fair prices, clear advice and no jargon.
              </motion.p>
              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.55, ease }} className="mt-8 flex flex-col gap-3 sm:flex-row">
                <ButtonLink to="/shop" size="lg" className="w-full sm:w-auto">
                  Shop all products
                  <ArrowRight />
                </ButtonLink>
                <Button
                  variant="secondary"
                  size="lg"
                  className="w-full sm:w-auto"
                  onClick={() => document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Explore categories
                </Button>
              </motion.div>
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1.1, delay: 0.2, ease }}
              className="image-frame relative aspect-[4/3] rounded-[32px] lg:aspect-[5/4]"
            >
              <img src="/images/hero.jpg" alt="A laptop, smartphone, earbuds and accessories arranged on a white desk" className="size-full object-cover" fetchPriority="high" />
              <Link
                to="/product/aura-x1"
                className="absolute bottom-4 left-4 flex items-center gap-3 rounded-[16px] bg-surface/90 py-2 pl-2 pr-4 text-[13px] shadow-soft backdrop-blur transition-colors hover:bg-surface"
              >
                <span className="image-frame size-10 rounded-[12px]">
                  <img src="/images/products/aura-x1.jpg" alt="" className="size-full object-cover" />
                </span>
                <span>
                  <span className="block font-medium">Aura X1</span>
                  <span className="text-muted">$899</span>
                </span>
                <ArrowRight className="size-4 text-muted" />
              </Link>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* New arrivals */}
      <section className="pt-24 sm:pt-32">
        <Container>
          <Reveal>
            <SectionTitle
              eyebrow="Just in"
              title="New arrivals"
              action={
                <Link to="/shop?sort=new" className="hidden items-center gap-1.5 text-[14px] text-muted transition-colors hover:text-fg sm:inline-flex">
                  View all
                  <ArrowRight className="size-4" />
                </Link>
              }
            />
          </Reveal>
          <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-6">
            {newArrivals.map((p, i) => (
              <ProductCard key={p.slug} product={p} index={i} priority={i < 2} />
            ))}
          </div>
        </Container>
      </section>

      {/* Categories */}
      <section id="categories" className="scroll-mt-24 pt-24 sm:pt-32">
        <Container>
          <Reveal>
            <SectionTitle eyebrow="Find your next device" title="Shop by category" />
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-6 lg:gap-6">
            {categories.map((c, i) => {
              const lead = i < 2
              return (
                <Reveal key={c.key} delay={i * 0.06} className={cx(lead ? 'lg:col-span-3' : 'lg:col-span-2', i === 4 && 'sm:col-span-2 lg:col-span-2')}>
                  <Link
                    to={`/shop?category=${c.key}`}
                    className={cx(
                      'group image-frame relative block rounded-image',
                      lead ? 'aspect-[4/3] lg:aspect-auto lg:h-[420px]' : 'aspect-[4/5] lg:aspect-auto lg:h-[300px]',
                    )}
                  >
                    <img src={c.image} alt={c.label} className="size-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]" />
                    <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 rounded-[18px] bg-surface/90 p-4 backdrop-blur">
                      <div>
                        <p className="font-display text-[28px] leading-none">{c.label}</p>
                        <p className="mt-1.5 text-[13px] text-muted">{c.blurb}</p>
                      </div>
                      <span className="grid size-10 shrink-0 place-items-center rounded-[12px] bg-fg text-bg transition-transform group-hover:translate-x-0.5">
                        <ArrowRight className="size-4" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              )
            })}
          </div>
        </Container>
      </section>

      {/* Editorial */}
      <section className="pt-24 sm:pt-32">
        <Container>
          <div className="grid items-center gap-10 rounded-[32px] bg-surface-2/60 p-5 sm:p-8 lg:grid-cols-2 lg:gap-16 lg:p-12">
            <Reveal className="image-frame aspect-[4/3] rounded-image">
              <img src="/images/editorial.jpg" alt="A bright desk with a laptop, smartphone, earbuds and a small plant" className="size-full object-cover" loading="lazy" />
            </Reveal>
            <Reveal delay={0.1} className="lg:pr-8">
              <p className="text-[14px] text-muted">The ShopEase promise</p>
              <h2 className="font-display mt-3 text-balance text-[40px] leading-[1.02] sm:text-[52px]">Chosen carefully. Explained simply.</h2>
              <p className="mt-5 text-pretty text-[16px] leading-relaxed text-muted">
                We compare the details that matter, then stock only the devices we would recommend to a friend. Every order includes a 30-day return window and a one-year limited warranty.
              </p>
              <ButtonLink to="/about" variant="secondary" className="mt-8">
                Read our promise
              </ButtonLink>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Bestsellers */}
      <section className="pt-24 sm:pt-32">
        <Container>
          <Reveal>
            <SectionTitle eyebrow="Loved for a reason" title="Bestsellers" />
          </Reveal>
          <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-3 lg:gap-x-6">
            {featured.slice(0, 6).map((p, i) => (
              <ProductCard key={p.slug} product={p} index={i} />
            ))}
          </div>
          <div className="mt-12 flex justify-center">
            <ButtonLink to="/shop" variant="secondary" size="lg">
              Shop everything
            </ButtonLink>
          </div>
        </Container>
      </section>

      {/* Promises */}
      <section className="pt-24 sm:pt-32">
        <Container>
          <ul className="grid gap-4 border-y border-line py-10 sm:grid-cols-3">
            {[
              { icon: Truck, title: 'Free shipping over $500', body: 'Insured delivery in 2 to 4 working days.' },
              { icon: RefreshCcw, title: '30-day returns', body: 'Change your mind, no questions asked.' },
              { icon: ShieldCheck, title: '1-year limited warranty', body: 'Covered against manufacturing faults.' },
            ].map(({ icon: Icon, title, body }, i) => (
              <Reveal key={title} delay={i * 0.08}>
                <li className="flex items-start gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-[14px] bg-surface-2 text-fg">
                    <Icon className="size-4.5" />
                  </span>
                  <div>
                    <p className="text-[15px] font-medium">{title}</p>
                    <p className="mt-0.5 text-[14px] text-muted">{body}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>
    </>
  )
}
