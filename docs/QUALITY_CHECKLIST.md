# Acceptance checklist — not a test report

- [ ] Install/build frontend and backend; migrate against correct database; API health and smoke tests pass.
- [ ] User registration/login/logout; admin access denied to normal customer; session revocation works.
- [ ] Actual authorized catalog import and real photographs render; empty catalog honest; invalid price/SKU/stock/translation rejected; title/photo mismatch and provider outage block publication. Use a separate controlled testing environment for rejection cases.
- [ ] Category browsing, search/filter/sort, pagination, product detail and zoom, wishlist, cart persist; no fabricated ratings or sales.
- [ ] Change all 12 languages, check localized brand/monogram and UI including Arabic RTL; all dynamic product fields populated; light/dark mode persist; voice search and denied microphone permission handled.
- [ ] On a controlled test environment only, check stock validation, COD quote and checkout, idempotency, order ownership, status updates and cancellation stock restoration; record payment only after genuine collection.
- [ ] Responsive keyboard-accessible pages; readable contrast; mobile checkout; inspect actual browser performance, network errors and image load behavior.
- [ ] Production proxy, secure cookies, upload constraints, secret handling, backups and legal/privacy/shipping requirements reviewed.

## Marketplace acceptance (controlled environment)
- [ ] Register separate sellers A and B; pending seller cannot create products; approve each as admin; normal customer cannot access seller or admin routes.
- [ ] Seller A cannot read or mutate B's draft, photos, inventory or fulfillment IDs; seller cannot publish or mark paid; admin approval is required.
- [ ] Submit a genuine correctly labeled product; admin approves photos and publishes; mismatch or unavailable Gemini blocks publication. Editing clears submission.
- [ ] Mixed-seller checkout allocates stock and creates correct groups and commission; each seller sees only own lines; customer sees all assigned groups; parent order progresses with slowest group.
- [ ] Admin records payment only after real COD collection; dashboard shows paid delivered revenue, commission and net accounting earnings. No transfer/payout is implied.
- [ ] Verify all seller UI labels in 12 languages and both themes. Seller-provided store name and description are not automatically translated.
