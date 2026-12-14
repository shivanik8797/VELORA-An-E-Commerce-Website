# VELORA — E-Commerce Web Application
## 🌐 Live Demo

[🚀 Visit VELORA Live Website](https://velora-an-e-commerce-website.vercel.app)

## 🔗 GitHub Repository

[View Source Code](https://github.com/shivanik8797/VELORA-An-E-Commerce-Website)
A full-stack multilingual multi-vendor shopping platform using React, Express and PostgreSQL, with 12 language dictionaries, localized branding, light/dark theme, browser voice search, verified product catalog and COD order tracking, independent seller accounts, seller approvals, product ownership and seller-specific fulfillment. No demo inventory or fake sales data.

## Structure

`frontend/` and `backend/` are the latest Marketplace source releases. `database/` wraps canonical migrations in backend; `catalog/` is private real-catalog intake; `scripts/` contains validation and deployment helpers; `tests/` provides read-only integration smoke tests; `docs/` describes deployment, contracts and acceptance.

## Local setup (Windows PowerShell)

From the project root, install dependencies in each folder. Keep existing `.env` files. If they are absent, copy the `.env.example` files separately into each folder as `.env`.

```powershell
npm --prefix backend install
npm --prefix frontend install
node scripts/check-project.mjs
```

Backend `.env`: actual Neon DATABASE_URL, strong JWT_SECRET (generate with `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`), allowed frontend origin, Gemini API key and supported image-capable model. Set `SELLER_COMMISSION_BPS=1000` for 10% commission on seller item subtotals, or choose a value from 0 to 10000. For first admin creation set dedicated ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD. Frontend `.env`: `VITE_API_BASE_URL=/api/v1` and `VITE_PROXY_TARGET=http://localhost:5000`.

Back up existing database first. Use only the canonical migrations (see database/README.md).

```powershell
node database/manage.mjs validate
node database/manage.mjs status
node database/manage.mjs migrate
npm --prefix backend run db:generate
```

Run `npm --prefix backend run admin:create` only if dedicated admin account does not exist; remove ADMIN_PASSWORD from `.env` afterward. Open two terminals at project root:

```powershell
npm --prefix backend run dev
```

```powershell
npm --prefix frontend run dev
```

API health: http://localhost:5000/api/health. Store: http://localhost:5173. Sign in using dedicated administrator credentials. Catalog stays empty until actual authorized products are entered and verified. See catalog/README.md, tests/README.md and docs/DEPLOYMENT.md.

## Status and limitations

No real merchandise, photographs, keys or credentials bundled. Product translations must be entered, voice recognition depends on browser support, and Gemini is probabilistic. Payment is COD and order status is seller/admin-maintained, not a carrier feed. Local smoke tests require running services. Static compatibility checks do not certify production readiness. See docs/QUALITY_CHECKLIST.md.

## Marketplace workflow

Register a seller at http://localhost:5173/seller/register using a separate email. Sign in as admin at /admin/sellers to approve the seller and create translated categories. The seller lists actual merchandise at /seller/products, uploads authorized images and submits for review. Admin approves photos and publishes after Gemini verification. Buyers use the usual cart/checkout. Seller fulfillment status and paid COD earnings are database-backed. See docs/MARKETPLACE.md for details. No existing real products or credentials need to be replaced. No automated payout, reviews, KYC, or carrier integration is included.
