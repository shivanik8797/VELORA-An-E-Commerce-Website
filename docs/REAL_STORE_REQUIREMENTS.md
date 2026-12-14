# Real store release requirements
The mandatory assignment includes a product catalog, shopping cart, checkout, user authentication and Admin/User roles, product and order APIs, database persistence and order tracking. A real application must support these flows without browser-only mock state.

## Merchant onboarding
Confirm seller identity, categories, authorized photography, actual SKUs, stock, INR prices, taxes and delivery zones. Configure support contact, return/cancellation policy, privacy and shipping policy using actual business information; never fabricate a company address, reviews or claims. The application may be deployed as a portfolio sandbox with ordering disabled until a genuine merchant is ready to fulfil orders. A public deployment alone is not a live retail business.

## Publication gate
A product starts DRAFT. Publish only with a unique slug, category, accurate description, one or more actual sellable variants with unique SKU and valid integer-paise price, at least one verified accessible product image, descriptive alt text, and approved usage rights. Allow a genuinely out-of-stock product to remain visible but disable purchase. Archive rather than delete referenced products. Never silently substitute unrelated product photos.

## Fulfilment
Server calculates totals, validates supported delivery address and stock, makes order and stock decrement atomic, enforces idempotency and stores item/address snapshots. Admin controls legitimate status transitions and stock restoration exactly once. Tracking shows actual status events and timestamps; optional carrier URL is shown only if supplied by an actual courier. COD is unpaid until recorded as collected. Real online payments are optional later with a configured merchant gateway, signature-verified webhooks and refund reconciliation; do not collect raw card data.

## Release acceptance
Real product upload and rendering; broken image recovery; unauthorized admin access blocked; catalog, cart, checkout and orders survive reload; competing checkouts do not oversell; no fake activity or analytics; admin-to-customer order tracking; responsive keyboard/touch usability; accurate policies and supported delivery. No public checkout until merchant fulfilment and legal/business readiness are confirmed.
