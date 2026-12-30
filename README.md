# Minecraft Server Store (first version)
Run: `npm install && npm run dev`. Deploy: import this repo on vercel.com, set `SERVER_IP`.
Configure name, products, prices in `lib/catalog.ts`; colours in `app/globals.css`; logo at `public/logo.svg`.

Done: storefront, search, filter, cart, username format check, server-side price calculation, security headers.
Not done: payments, database, auth, admin, order history, discounts, gift cards, crates, Minecraft delivery, policy/FAQ pages, rate limiting, automated tests. CSP still allows inline scripts.
