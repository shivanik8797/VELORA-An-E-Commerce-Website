# VELORA Backend

Replacement for the existing `backend/` folder. Matched to `VELORA_Frontend_12_Languages_Dark_Voice.zip`. No frontend redesign or changes required for local use. Node 20+ (Node 22 recommended), Express, Prisma 6 and PostgreSQL. All routes use `/api/v1`. The archive contains the canonical database schema and initial migration in `prisma/`; the older root `database/` scaffold is not used. Do not apply both schemas.

## Local setup (Windows PowerShell)

1. Stop old backend, back up its `.env` and any existing source. Extract this archive directly into a clean `backend` directory. Keep `frontend` intact.
2. Open a terminal in the project root:

```powershell
cd backend
npm install
Copy-Item .env.example .env
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

3. Open `.env`, set `DATABASE_URL` to the actual Neon PostgreSQL connection string (prefer a direct/non-pooled URL for this initial migration), and paste the generated random value into `JWT_SECRET`. Keep both private. Set `ADMIN_EMAIL` and `ADMIN_PASSWORD` to your own dedicated store admin credentials; set `ADMIN_NAME` as desired. Use a strong unique password. Leave local origins/port/cookie defaults unchanged unless the frontend actually runs on another port.
4. Apply the initial migration **to a fresh, empty VELORA database**. If the earlier schema has already been applied, use a fresh separate database or plan a reviewed migration; do not reset or drop data. No demo seed is included.

```powershell
npm run db:validate
npm run db:setup
npm run admin:create
npm run dev
```

Remove `ADMIN_PASSWORD` from `.env` after creation. Admin is not created by public registration. Keep backend running at `http://localhost:5000`. Visit `http://localhost:5000/api/health` to check connectivity. The expected response is `{"status":"ok","database":"connected"}`. This is a connectivity check, not proof all endpoints work. Use a second terminal for frontend `npm run dev` at `http://localhost:5173`. Existing frontend `.env` must have `VITE_API_BASE_URL=/api/v1` and `VITE_PROXY_TARGET=http://localhost:5000`. The existing Vite proxy forwards API requests and media. Sign in through the regular login page using the dedicated admin account.

## Real product setup

Create a category (English source plus translations). Create a product in DRAFT, fill the name/description translations, set actual SKU, price in integer paise and stock, upload authorized images with source and usage rights, enter translated alt text, approve images and publish. For example, ₹1,499 = 149900 paise; this is a calculation example, not inventory. All eleven translation objects are required for publication, plus English fields. The backend does not invent products, translate content automatically or source photographs. Empty catalog is intentional until you publish. Images are decoded, resized to <=1600px, converted to WebP and stored durably as PostgreSQL byte arrays, not the Render filesystem. This is convenient for a small catalog; DB storage limits apply. A larger store should migrate to object storage. Only approved images on ACTIVE products are public. Admin can view pending photos.

Catalog CSV preview and commit accept the original `catalog/products.csv` header `sku,slug,name,category,description,variant,price_paise,stock`. Category is its English name; slug derived from name. Imports create DRAFT products, and reject existing product slugs/SKUs and inconsistent rows, rather than overwriting existing inventory. Add translations and authorized photographs in admin before publishing. Maximum 500 rows per import.

## API and behavior

- `/auth/register`, `/auth/login`, `/auth/logout`, `/auth/me`: JWT in HTTP-only cookie, DB-backed revocable sessions, bcrypt, role loaded server-side.
- `/products`, `/products/:slug`, `/categories`: approved active products, localized fields, SQL parameterized search in English and selected language, price sorting and pagination. Voice searches use the same `q` as typed search; browser handles microphone.
- `/cart`, `/cart/items/:variantId`, `/cart/merge`: authenticated persistent cart, quantity/stock checking; guest cart belongs to frontend until merge.
- `/checkout/quote`, `/checkout/orders`: server-computed INR paise totals, 15-minute quotes, idempotency, atomic stock decrement, order snapshots and cart clear. COD only, India shipping address. Shipping defaults to zero and prices are tax-inclusive by default; configure operator's actual rates before real sales. Tax override is a simple rate, not a GST engine.
- `/orders`, `/orders/:id`, `/account/profile`, `/account/addresses`, `/wishlist`: owner-scoped data.
- `/admin/products`, `/admin/categories`, `/admin/products/:id/variants`, `/admin/products/:id/images`, `/admin/products/:id/publish`, `/admin/inventory`, `/admin/orders`, `/admin/dashboard`, `/admin/customers`, `/admin/catalog-import`: role-protected management. Status changes create tracking events, pre-shipment cancellation restores stock. No carrier integration.
- `/admin/orders/:id/payment` PATCH `{ "paymentStatus": "PAID" }` is an explicit admin-only API for confirming collected COD on delivered orders; the existing frontend has no payment-recording button. Revenue only counts recorded PAID orders. Do not mark paid without actual collection. Use an authenticated API client or future UI action. No online payment integration.
- Admin list limits (existing frontend has no admin pagination controls): 100 products by default, 200 orders/customers, 500 inventory variants. Customer order history 100. Extend UI pagination for a large catalog.
- Errors expose generic frontend-compatible messages and machine codes; no internal credentials. Some advanced errors display generic messages because current frontend does not map all codes.

## Deployment and security

For production, use HTTPS and a same-origin reverse proxy: public frontend `/api/*` must forward to the backend including `/api/v1/media/*`, preserving cookies and request Origin. The Vite proxy only works in dev. The current frontend's Vercel SPA rewrite does not do this; configure an API rewrite before its catch-all when deploying, using your actual backend URL. Set `NODE_ENV=production`, `COOKIE_SECURE=true`, `FRONTEND_ORIGINS=https://YOUR-FRONTEND-DOMAIN`, and set `TRUST_PROXY` only to the actual trusted proxy hop count. All mutating requests require an allowed Origin for CSRF defense; API clients must explicitly set it. Do not put the JWT secret or database connection in frontend variables. Run `npm run db:deploy` once against the target database. Use `npm start` as start command. Configure logs, backups, legal policies, shipping and tax, real products and permissioned photography before public launch. Rate limiting is process-local; a multi-instance launch needs shared rate limits. No live merchant account or inventory is included.

## Verification

`npm test` runs dependency-free logic checks; `npm run db:validate` validates Prisma once dependencies install. JavaScript syntax and 11 domain tests were checked during packaging. Live migration, dependency installation, actual DB transactions, browser/CORS integration and security review are not verified in the authoring environment. Use the checklist in TESTING.md before calling the store production-ready.


## Authorized catalog import
Sign in as admin, open Catalog import, download the JSON template, fill real stock, prices, translations and image rights, select matching photos, confirm authorization, validate, then import. Maximum 12 photos and 12 products per batch. No inventory is bundled. Existing database schema is unchanged. Back up .env before replacing folders.

## Mandatory photo/content verification
Set `GEMINI_API_KEY` and `GEMINI_CATALOG_MODEL` in backend `.env` to an image-capable Gemini generateContent model available to your key. Never put the key in frontend files. Publication sends authorized product photographs and listing text to Google Gemini for semantic verification; configure only if permitted by your image rights and privacy requirements. No customer information is sent. If the key/model is missing, the provider is unavailable, or the result is uncertain or mismatched, publication fails closed; no fallback bypass. This is a probabilistic screen, not proof of real inventory, authenticity or photo ownership. Admin remains responsible for accuracy. Category, product, variant and approved-photo edits require re-publication. The new migration moves previously ACTIVE products to DRAFT for re-verification without deleting them. Apply `npm run db:setup` to your existing VELORA database after backing up; no reset. Bulk JSON preview checks structure and photos, commit runs semantic verification and publishes atomically; CSV import remains draft-only. Batches may take longer depending on the provider. Gemini usage limits and charges depend on your account; no key is bundled.

## Multi-vendor upgrade
See [MARKETPLACE.md](MARKETPLACE.md) for the non-destructive migration, seller approval, seller-scoped order fulfillment, commission and testing workflow.

### Role login and voice listing update
`POST /api/v1/auth/login` accepts optional `role` (`USER`, `SELLER`, `ADMIN`); verified credentials with mismatched roles receive 403 LOGIN_ROLE_MISMATCH before session issuance. Existing generic API clients remain compatible. `POST /api/v1/voice-listing` accepts `{lang,transcript}` from an admin or approved seller, extracts editable draft facts using the configured Gemini model, and performs no database writes. Missing numeric facts are null; missing text is empty. The endpoint does not publish products. Existing upload/approval APIs and migrations are unchanged. Rotate exposed credentials before testing. The browser microphone and real provider require live testing.
