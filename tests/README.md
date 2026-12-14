# Test VELORA

Run from project root after replacing the supporting folders:

```powershell
node scripts/check-project.mjs
npm --prefix frontend test
npm --prefix backend test
```

Once the backend and Neon database are running:

```powershell
node --test tests/e2e/store-smoke.test.mjs
```

To also test the frontend's dev proxy with both servers running:

```powershell
$env:VELORA_TEST_URL='http://localhost:5173'
node --test tests/e2e/store-smoke.test.mjs
Remove-Item Env:VELORA_TEST_URL
```

These smoke tests only read existing data. An empty catalog skips the actual-product/media test and is not a completed store. They do not prove the accuracy of AI verification, browser rendering or checkout. Manual browser acceptance: see `docs/QUALITY_CHECKLIST.md`. Do not place dummy orders in the live shop; use a separate test database and authorized test fixtures only if permitted, never publish them to the live catalog.

## Marketplace role tests

The read-only smoke suite now checks that anonymous requests to seller and admin approval routes are rejected, and validates seller metadata on actual published listings. The backend's marketplace unit tests check route policies and order grouping. Live authenticated cross-seller isolation, seller submission, and order/payment workflows require the manual controlled-environment checks in docs/QUALITY_CHECKLIST.md. These tests do not create seller accounts, inventory, or orders.
