import { Check } from 'lucide-react'
import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react'
import { Link, Navigate, useLocation, useNavigate, useParams } from 'react-router'

import { FREE_SHIPPING_AT } from '../../data/products'
import { Button, ButtonLink, Container, inputClass } from '../components/ui'
import { money, useCart } from '../lib/cart'

interface CustomerDetails {
  fullName: string
  email: string
  phone: string
  address: string
  apartment: string
  city: string
  region: string
  postalCode: string
  country: string
}

interface OrderLine {
  slug: string
  name: string
  option?: string
  quantity: number
  price: number
  image: string
}

interface OrderSummary {
  reference: string
  placedAt: string
  customer: CustomerDetails
  items: OrderLine[]
  subtotal: number
  shipping: number
  total: number
}

const LAST_ORDER_KEY = 'shopease-last-order'
const emptyCustomer: CustomerDetails = {
  fullName: '',
  email: '',
  phone: '',
  address: '',
  apartment: '',
  city: '',
  region: '',
  postalCode: '',
  country: '',
}

function readLastOrder(): OrderSummary | null {
  try {
    const raw = sessionStorage.getItem(LAST_ORDER_KEY)
    if (!raw) return null
    const order = JSON.parse(raw) as Partial<OrderSummary>
    if (!order || typeof order.reference !== 'string' || !Array.isArray(order.items) || !order.customer) return null
    return order as OrderSummary
  } catch {
    return null
  }
}

function Field({ label, children, className }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <label className={className}>
      <span className="mb-1.5 block text-[13px] font-medium">{label}</span>
      {children}
    </label>
  )
}

export function Checkout() {
  const cart = useCart()
  const navigate = useNavigate()
  const [customer, setCustomer] = useState<CustomerDetails>(emptyCustomer)

  if (cart.items.length === 0) return <Navigate to="/shop" replace />

  const shipping = cart.subtotal >= FREE_SHIPPING_AT ? 0 : 12
  const total = cart.subtotal + shipping

  function field(name: keyof CustomerDetails) {
    return (e: ChangeEvent<HTMLInputElement>) => setCustomer((prev) => ({ ...prev, [name]: e.target.value }))
  }

  function submit(e: FormEvent) {
    e.preventDefault()
    if (cart.items.length === 0) return

    const details: CustomerDetails = {
      fullName: customer.fullName.trim(),
      email: customer.email.trim(),
      phone: customer.phone.trim(),
      address: customer.address.trim(),
      apartment: customer.apartment.trim(),
      city: customer.city.trim(),
      region: customer.region.trim(),
      postalCode: customer.postalCode.trim(),
      country: customer.country.trim(),
    }
    const reference = `SE-${Date.now().toString(36).toUpperCase().slice(-6)}`
    const order: OrderSummary = {
      reference,
      placedAt: new Date().toISOString(),
      customer: details,
      items: cart.items.map((item) => ({
        slug: item.slug,
        name: item.product.name,
        option: item.option,
        quantity: item.quantity,
        price: item.product.price,
        image: item.product.image,
      })),
      subtotal: cart.subtotal,
      shipping,
      total,
    }

    try {
      sessionStorage.setItem(LAST_ORDER_KEY, JSON.stringify(order))
    } catch {
      // The confirmation still renders from navigation state.
    }
    navigate(`/order/${reference}`, { state: order })
  }

  return (
    <Container className="pt-10 sm:pt-14">
      <h1 className="font-display text-[44px] sm:text-[56px]">Checkout</h1>
      <div className="mt-8 grid gap-12 lg:grid-cols-[1fr_420px] lg:gap-20">
        <form onSubmit={submit} className="flex flex-col gap-10">
          <section>
            <h2 className="text-[16px] font-medium">Contact</h2>
            <div className="mt-4 grid gap-5 sm:grid-cols-2">
              <Field label="Full name" className="sm:col-span-2">
                <input type="text" name="name" required autoComplete="name" placeholder="Alex Morgan" className={inputClass} value={customer.fullName} onChange={field('fullName')} />
              </Field>
              <Field label="Email">
                <input type="email" name="email" required autoComplete="email" placeholder="you@example.com" className={inputClass} value={customer.email} onChange={field('email')} />
              </Field>
              <Field label="Phone">
                <input type="tel" name="phone" required minLength={7} maxLength={20} autoComplete="tel" placeholder="+1 555 010 2030" className={inputClass} value={customer.phone} onChange={field('phone')} />
              </Field>
            </div>
          </section>

          <section>
            <h2 className="text-[16px] font-medium">Delivery address</h2>
            <div className="mt-4 grid gap-5 sm:grid-cols-2">
              <Field label="Street address" className="sm:col-span-2">
                <input type="text" name="address" required autoComplete="address-line1" placeholder="House number and street" className={inputClass} value={customer.address} onChange={field('address')} />
              </Field>
              <Field label="Apartment, suite or unit (optional)" className="sm:col-span-2">
                <input type="text" name="apartment" autoComplete="address-line2" placeholder="Apartment 4B" className={inputClass} value={customer.apartment} onChange={field('apartment')} />
              </Field>
              <Field label="City">
                <input type="text" name="city" required autoComplete="address-level2" placeholder="City" className={inputClass} value={customer.city} onChange={field('city')} />
              </Field>
              <Field label="State, province or region">
                <input type="text" name="region" required autoComplete="address-level1" placeholder="State or region" className={inputClass} value={customer.region} onChange={field('region')} />
              </Field>
              <Field label="Postal code">
                <input type="text" name="postalCode" required maxLength={12} autoComplete="postal-code" placeholder="Postal code" className={inputClass} value={customer.postalCode} onChange={field('postalCode')} />
              </Field>
              <Field label="Country">
                <input type="text" name="country" required autoComplete="country-name" placeholder="Country" className={inputClass} value={customer.country} onChange={field('country')} />
              </Field>
            </div>
          </section>

          <p className="rounded-card border border-line bg-surface p-5 text-[14px] leading-relaxed text-muted">
            Demo checkout. No payment is taken, no order is saved on a server and no email is sent. Your confirmation stays in this browser tab.
          </p>
          <Button type="submit" size="lg" className="w-full sm:w-auto">
            Place demo order
          </Button>
        </form>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-card border border-line bg-surface p-6">
            <h2 className="text-[16px] font-medium">Order summary</h2>
            <ul className="mt-4 divide-y divide-line">
              {cart.items.map((item) => (
                <li key={`${item.slug}-${item.option ?? ''}`} className="flex items-center gap-4 py-3">
                  <span className="image-frame relative size-16 shrink-0 rounded-[14px]">
                    <img src={item.product.image} alt="" className="size-full object-cover" />
                    <span className="round absolute -right-1.5 -top-1.5 grid min-w-5 place-items-center rounded-full bg-fg px-1.5 text-[11px] font-semibold tabular-nums text-bg">{item.quantity}</span>
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[14px] font-medium">{item.product.name}</span>
                    {item.option && <span className="block text-[13px] text-muted">{item.option}</span>}
                  </span>
                  <span className="tabular-nums">{money(item.product.price * item.quantity)}</span>
                </li>
              ))}
            </ul>
            <dl className="mt-4 flex flex-col gap-2 border-t border-line pt-4 text-[14.5px]">
              <div className="flex justify-between">
                <dt className="text-muted">Subtotal</dt>
                <dd className="tabular-nums">{money(cart.subtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">Shipping</dt>
                <dd className="tabular-nums">{shipping === 0 ? 'Free' : money(shipping)}</dd>
              </div>
              <div className="flex justify-between border-t border-line pt-3 text-[16px] font-medium">
                <dt>Total</dt>
                <dd className="tabular-nums">{money(total)}</dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>
    </Container>
  )
}

export function OrderConfirmed() {
  const { reference } = useParams()
  const { state } = useLocation() as { state?: OrderSummary }
  const { clear } = useCart()
  const lastOrder = readLastOrder()
  const order = reference && state?.reference === reference ? state : reference && lastOrder?.reference === reference ? lastOrder : null
  const orderReference = order?.reference

  // Clear the cart after the checkout page has finished its exit animation,
  // so its empty-cart redirect cannot replace the confirmation page.
  useEffect(() => {
    if (orderReference) clear()
  }, [orderReference, clear])

  if (!order) {
    return (
      <Container className="pt-16 sm:pt-24">
        <div className="mx-auto max-w-md text-center">
          <p className="text-[14px] text-muted">Order lookup</p>
          <h1 className="font-display mt-2 text-[44px] leading-[1.02] sm:text-[56px]">Order not found</h1>
          <p className="mt-4 text-[16px] leading-relaxed text-muted">
            We could not find order {reference ?? 'unknown'} in this browser. Order confirmations are kept for this browser tab only.
          </p>
          <ButtonLink to="/shop" variant="secondary" className="mt-8">
            Continue shopping
          </ButtonLink>
        </div>
      </Container>
    )
  }

  const firstName = order.customer.fullName.trim().split(/\s+/)[0] || 'there'

  return (
    <Container className="pt-12 sm:pt-20">
      <div className="mx-auto max-w-xl text-center">
        <span className="round mx-auto grid size-14 place-items-center rounded-full bg-fg text-bg">
          <Check className="size-6" />
        </span>
        <p className="mt-6 text-[13px] text-muted">Order {order.reference}</p>
        <h1 className="font-display mt-2 text-[44px] leading-[1.02] sm:text-[56px]">Thank you, {firstName}.</h1>
        <p className="mt-4 text-[16px] leading-relaxed text-muted">
          Your order is confirmed. This demo would normally send a receipt to <span className="font-medium text-fg">{order.customer.email}</span>. No payment was taken and no email was sent.
        </p>

        <div className="mt-8 rounded-card border border-line bg-surface p-6 text-left">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-4">
            <div>
              <p className="text-[13px] text-muted">Order reference</p>
              <p className="mt-1 text-[14.5px] font-medium">{order.reference}</p>
            </div>
            <div className="text-right">
              <p className="text-[13px] text-muted">Total</p>
              <p className="mt-1 text-[14.5px] font-medium tabular-nums">{money(order.total)}</p>
            </div>
          </div>

          <ul className="divide-y divide-line">
            {order.items.map((item) => (
              <li key={`${item.slug}-${item.option ?? ''}`} className="flex items-center gap-4 py-3">
                <span className="image-frame size-14 shrink-0 rounded-[12px]">
                  <img src={item.image} alt="" className="size-full object-cover" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[14px] font-medium">{item.name}</span>
                  <span className="block text-[13px] text-muted">
                    {item.option ? `${item.option} · ` : ''}Qty {item.quantity}
                  </span>
                </span>
                <span className="text-[14px] tabular-nums">{money(item.price * item.quantity)}</span>
              </li>
            ))}
          </ul>

          <dl className="flex flex-col gap-2 border-t border-line pt-4 text-[14px]">
            <div className="flex justify-between">
              <dt className="text-muted">Subtotal</dt>
              <dd className="tabular-nums">{money(order.subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">Shipping</dt>
              <dd className="tabular-nums">{order.shipping === 0 ? 'Free' : money(order.shipping)}</dd>
            </div>
            <div className="flex justify-between border-t border-line pt-3 text-[15px] font-medium">
              <dt>Total</dt>
              <dd className="tabular-nums">{money(order.total)}</dd>
            </div>
          </dl>

          <div className="mt-6 border-t border-line pt-5 text-[14px]">
            <p className="font-medium">Delivering to</p>
            <p className="mt-1 leading-relaxed text-muted">
              {order.customer.fullName}
              <br />
              {order.customer.address}
              {order.customer.apartment ? `, ${order.customer.apartment}` : ''}
              <br />
              {order.customer.city}, {order.customer.region} {order.customer.postalCode}
              <br />
              {order.customer.country}
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink to="/shop">Continue shopping</ButtonLink>
          <ButtonLink to="/" variant="secondary">
            Back to home
          </ButtonLink>
        </div>
        <p className="mt-8 text-[13px] text-faint">
          Questions?{' '}
          <Link to="/about" className="underline underline-offset-4 hover:text-fg">
            Read about shipping and returns
          </Link>
          .
        </p>
      </div>
    </Container>
  )
}
