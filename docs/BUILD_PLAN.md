# Implementation sequence
The ZIP is a structure-only scaffold with design documentation, starter tokens and a draft schema. JS/JSX/test files are annotated placeholders. Install dependencies and implement before running.

1. Foundation: manifests, Vite/Express setup, Prisma configuration, database migration, shared error and validation rules, route/layout skeletons.
2. Store design: design tokens, header, home, catalog, product detail, responsive and accessible components. Use approved real product photography; handle empty catalog honestly.
3. Database + authentication + admin catalog: create admin securely, register/login/logout, permissions, categories, product and variant CRUD, durable images and stock management.
4. Customer buying flow: guest bag, server cart merge, address validation, checkout quote, atomic COD order creation, confirmation page.
5. Fulfilment: admin queue, order state machine, persistent timeline, customer order history, actual metrics.
6. Polish: wishlist/quick view/recently viewed if core passes. Optimize images and route bundles; test keyboard and mobile behavior.
7. Verification + deployment: integration and browser tests, production config and secrets, migration, same-origin proxy, persistent media, README/screenshots and submission links.

Prioritize 1–5 and verification before optional work. No live payment gateway or AI is needed for the supplied assignment. Target high quality, not a guaranteed score.

## Real catalog milestone
Before publishing products, complete the media upload and publish gate, onboard actual inventory and run the catalog preflight. Test with isolated fixtures only in development/test, never seed fake data in production. See `PRODUCT_MEDIA.md` and `REAL_STORE_REQUIREMENTS.md`.
