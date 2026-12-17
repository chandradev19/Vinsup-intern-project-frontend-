import { ButtonLink, Container, Reveal } from '../components/ui'

export function About() {
  return (
    <Container className="pt-10 sm:pt-16">
      <div className="max-w-3xl">
        <p className="text-[14px] text-muted">The ShopEase promise</p>
        <h1 className="font-display mt-3 text-balance text-[48px] leading-[1] sm:text-[72px]">Good technology should feel simple, useful and built to last</h1>
      </div>
      <Reveal className="image-frame mt-12 aspect-[16/9] rounded-[32px]">
        <img src="/images/editorial.jpg" alt="A bright desk with a laptop, smartphone, earbuds and a small plant" className="size-full object-cover" />
      </Reveal>
      <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_2fr]">
        <Reveal>
          <p className="font-display text-[32px] leading-[1.1]">We started with one rule: only sell devices we would recommend to a friend.</p>
        </Reveal>
        <Reveal delay={0.1} className="flex flex-col gap-5 text-[17px] leading-relaxed text-muted">
          <p>
            ShopEase is a small, independent electronics shop. We focus on five categories: smartphones, laptops, audio, tablets and wearables. That focus lets us know every product we sell.
          </p>
          <p>
            Before a device joins the collection, we compare the details that matter: build quality, battery life, software support and ease of use. We leave out the jargon and the gimmicks, so choosing is simple.
          </p>
          <p>
            Orders ship in 2 to 4 working days. Every device comes with a 30-day return window and a one-year limited warranty. If something is not right, write to us at hello@shopease.example and we will help.
          </p>
          <ButtonLink to="/shop" className="mt-2 self-start">
            Shop all products
          </ButtonLink>
        </Reveal>
      </div>
      <dl className="mt-20 grid gap-8 border-t border-line pt-10 sm:grid-cols-3">
        {[
          ['Devices in the collection', '15'],
          ['Product categories', '5'],
          ['Day return window', '30'],
        ].map(([label, value]) => (
          <div key={label}>
            <dt className="text-[14px] text-muted">{label}</dt>
            <dd className="font-display mt-2 text-[48px] leading-none">{value}</dd>
          </div>
        ))}
      </dl>
    </Container>
  )
}
