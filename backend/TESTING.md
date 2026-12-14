# Local integration checklist

Use a dedicated test database (never test destructive operations on production inventory). Frontend at localhost:5173, backend at localhost:5000. Perform `npm run db:validate`, `npm run db:setup`, `npm test` and health check before browser tests.

1. Register a user and log out/in; verify cookie is HTTP-only and user cannot access admin. Register cannot accept role ADMIN. Test wrong password and duplicate email.
2. Admin login, create category and product. A draft must not appear in the public list. Fill all eleven translated field sets, upload legitimate JPEG/PNG/WebP photos; unapproved image is not public. Publish after approval and stock; missing translation, approval or stock must prevent initial publish.
3. Change each of 12 languages, both themes, check catalog/detail/cart/checkout and translated product data. Search exact translated name; test voice in supported browser. Verify image paths through frontend proxy. No automatic translation is implemented.
4. Guest cart merge on login; edit/remove quantity; attempt above stock. Refresh persists. Wishlist add/remove and profile/address changes scoped to owner.
5. Quote then place COD order; verify total and stock on admin screen, order timeline. Retry same request/key and confirm only one order. Change stock/price/address between quote and submission; must reject stale quote. Try concurrent last-item checkout from two accounts; only one should succeed.
6. Customer cannot read another customer's order. Admin advances PLACED → CONFIRMED → PACKED → SHIPPED → DELIVERED; reject invalid jumps. Cancel before shipment and verify inventory restored once. Revenue must remain zero for unpaid COD, then count only after an authorized actual payment record.
7. Archive product; verify it leaves catalog and existing cart cannot checkout. Import CSV preview; commit only valid data, new products remain draft. Test duplicates and invalid image type/size.
8. Verify disallowed Origin on writes is rejected. Test prod same-origin rewrite including /api/v1/media paths and secure cookie; no secrets in logs or frontend bundle. Verify backup and restore before real store launch.
