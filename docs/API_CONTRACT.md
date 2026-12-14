# API contract (marketplace release)

Prefix `/api/v1`. JSON unless multipart. Client uses `credentials: include` and `Accept-Language`. Mutating requests need allowed Origin. Errors contain `error.code` and `error.message`. Health `/api/health` and `/api/v1/health`.

| Method | Route | Purpose |
|---|---|---|
| GET | /products | `{products,total,totalPages,hasMore}`; q, category slug, sort, available, featured, page, limit |
| GET | /products/:slug | `{product}` |
| GET | /categories | `{categories}` with category image |
| GET | /media/:id | approved image binary; admin or owning seller can view drafts |
| POST | /auth/register, /auth/login | `{user}` plus session cookie |
| GET | /auth/me | `{user}` |
| POST | /auth/logout | revoke session |
| GET | /cart, /orders, /wishlist | account-scoped reads |
| POST | /checkout/quote, /checkout/orders | server totals, transaction, COD |
| GET/POST | /admin/products, /admin/categories | admin list/create |
| PATCH | /admin/products/:id | edit, moves product to draft |
| POST | /admin/products/:id/publish | require full content, stock, approved photos and AI match |
| POST | /admin/catalog-bulk/preview | multipart manifest and photos; structural and DB validation |
| POST | /admin/catalog-bulk/commit | same fields; semantic verification then atomic import |
| POST | /admin/catalog-import/preview, /admin/catalog-import/commit | CSV draft import |
| GET | /admin/dashboard, /admin/inventory, /admin/orders, /admin/customers | admin records |
| PATCH | /admin/orders/:id/status | order transition |
| PATCH | /admin/orders/:id/payment | explicit delivered COD PAID recording |

Product contains `name, slug, description, category, translations, variants, images, status, featured`. Variants use `pricePaise` and `stock`; approved media uses `/api/v1/media/:id`. `available=true` filters products with available stock. Search matches source or selected-language text and variant fields. For exact payload definitions beyond the summary see `backend/src/validation.js`, `commerce.js`, `admin.js`, and `bulkCatalog.js`. No duplicate independent API implementation in this folder.

## Marketplace extension

| Method | Route | Purpose |
|---|---|---|
| POST | /auth/seller-register | `{name,email,password,storeName,description}`; creates SELLER with pending profile |
| GET | /seller/profile | `{seller}` including approval status; seller only |
| GET | /admin/sellers | `{sellers}` with user name/email |
| PATCH | /admin/sellers/:id | user ID; `{status:"APPROVED"}` or `REJECTED`; pending only |
| GET | /seller/dashboard | `{metrics}`: productCount, lowStockCount, orderCount, revenuePaise, commissionPaise, netPaise |
| GET | /seller/categories | Read existing categories |
| GET/POST | /seller/products | Own product list/create |
| GET/PATCH/DELETE | /seller/products/:id | Own detail/edit/archive |
| POST | /seller/products/:id/variants | Add variant |
| PATCH | /seller/products/:id/variants/:variantId | Own variant edit |
| POST | /seller/products/:id/images | Multipart authorized photographs |
| DELETE | /seller/products/:id/images/:imageId | Own photo removal |
| POST | /seller/products/:id/submit | AI verify and submit draft for approval |
| POST | /admin/products/:id/reject | Reject submitted seller draft |
| POST | /admin/products/:id/publish | Admin-only; approved seller, submission, approved photos and AI match required |
| GET | /seller/inventory | Own variants |
| POST | /seller/inventory/:id/adjust | Own variant stock adjustment |
| GET | /seller/orders | `{orders}` seller fulfillment summaries |
| GET | /seller/orders/:id | `{order}` own fulfillment and assigned lines/address |
| PATCH | /seller/orders/:id/status | Fulfillment ID; `{status}` valid next state |

All seller operations except profile require APPROVED status. Seller routes never authorize publication, photo approval, bulk import, category mutation or admin payment recording. Public products include nullable `seller` with `storeName`; orders include `fulfillments` with id, storeName and status. Legacy platform-owned products have no seller. See backend/src/seller.js and marketDomain.js for exact policy. Seller earnings reflect paid, delivered COD groups, not payouts.
