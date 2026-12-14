# Database

The single source of truth is `backend/prisma/schema.prisma` and its committed migrations. Do not copy or reapply the old root schema. There is no second database, no seed and no database reset command here.

Use your existing VELORA Neon PostgreSQL database if it was migrated with the previous implemented backend. Back it up before migration. If it instead contains tables made from the original placeholder schema, stop and reconcile or provision a separate empty database; do not reset existing data.

Configure `backend/.env` with the real DATABASE_URL and JWT_SECRET. From the project root (after installing backend dependencies):

```powershell
node database/manage.mjs validate
node database/manage.mjs status
node database/manage.mjs migrate
```

`status` may report pending migrations on a fresh database. The migration command is `prisma migrate deploy`, never `migrate reset` or `db push`. The review migration intentionally moves old ACTIVE products to DRAFT; it does not delete inventory. Reverify them before publishing. For a production backup use the database provider's backup/export facilities and verify restoration before applying changes.

## Marketplace migration

`backend/prisma/migrations/20261214020000_marketplace/migration.sql` adds the SELLER role, SellerProfile, Product.sellerId and submittedAt, OrderItem.sellerId and Fulfillment. Earlier migration history stays intact. Existing products remain platform-owned; historical orders without fulfillment groups follow the prior admin workflow. Do not re-run already applied migrations manually. Run `node database/manage.mjs status`, then `node database/manage.mjs migrate`, then `node database/manage.mjs generate` after backing up. Existing admin accounts are retained. This wrapper needs no second schema or seed.
