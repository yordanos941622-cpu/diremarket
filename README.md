# DireMarket

DirMarket is a mobile-first marketplace for local shops, products, services, and digital goods in Dire Dawa and across Ethiopia.

## Marketplace flows

Product discovery, storefronts, favorites, cart, seller-direct checkout, order status, delivery, reviews, seller tools, account, and support are connected through the main navigation and marketplace shortcuts. Radio and live-stream entertainment features have been removed; audio and video remain supported as digital products for sale.

## Security and deployment

The frontend is a static HTML application backed by Supabase. `config.js` contains only the public Supabase URL and publishable key; it is not a secret store. Enforce data access, ownership, checkout validation, and storage permissions with Supabase Row Level Security and database constraints. Client-side checks are not authorization.

Deploy `_headers` with the site so its security headers and Content Security Policy are active. The application still relies on inline scripts and handlers, so the current policy allows `'unsafe-inline'`; remove that allowance only after moving inline code to nonce/hash-protected scripts or external files.