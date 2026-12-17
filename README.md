# ShopEase

A premium electronics storefront built on the existing store template. It has a
home page, a product listing with search and filters, five categories
(Smartphones, Laptops, Audio, Tablets and Wearables), product details, a cart
drawer, a wishlist, a checkout form with customer details and an order
confirmation page.

## Run it

```sh
bun install
bun run dev        # http://localhost:5173
bun run build      # dist/client (assets) + dist/store/index.js (Worker)
```

## How it is put together

- `src/data/products.ts` is the catalogue: 15 products, five categories, prices,
  specs and copy. Images live in `public/images/products` and
  `public/images/categories`.
- `src/app/pages/*` are the screens. `Shop` also renders the wishlist when it is
  given the `wishlist` prop, so no extra listing code is needed.
- `src/app/components/*` are the shared pieces: nav, cart drawer, product card,
  footer and UI primitives.
- `src/app/lib/cart.tsx` keeps the cart in LocalStorage under `shopease-cart`
  and handles quantities, totals and currency formatting.
- `src/app/lib/wishlist.tsx` keeps saved product slugs in LocalStorage under
  `shopease-wishlist`.
- The checkout is frontend-only. On submit it creates a demo order reference,
  stores the confirmation for the browser tab under `shopease-last-order` and
  clears the cart. No payment is taken and no order is sent to a server.
- `src/worker/index.ts` is kept from the template and serves the built assets.
  The storefront does not call its demo API routes.

## Images

Product photography is from Pexels and is used under the Pexels license. The
template design tokens in `src/styles.css` are unchanged.

## Deploy with Freebuff Sites

`deploy.json` points at the build output. After `bun run build`, deploy with the
`sites_deploy` tool from this directory.
