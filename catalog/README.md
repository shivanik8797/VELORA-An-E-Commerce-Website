# Actual merchandise only

This directory deliberately contains no inventory or product photos. Copy `catalog.template.json` to `catalog.local.json`, replace all blank fields with your supplier's actual data, and put authorized product photos in `photos/`. Keep populated manifests, supplier data and original photos private (ignored by Git). Do not commit private data or credentials.

- English `name`, `description`, variant `label` and image `alt` are the base values; translations must contain hi, bn, ta, mr, es, fr, de, pt, ar, zh, ja for each required field. Category description is optional; if present translate it too.
- Use lowercase hyphenated slugs, unique SKUs, actual integer stock, and INR integer paise prices (₹1 = 100 paise). `images[].file` must match the uploaded filename exactly. Filenames may use letters, digits, spaces, underscores, parentheses, dots and hyphens; JPG/PNG/WebP only. Supply actual source and rights, not placeholder text. Confirm authorization only if true.
- Per batch: at most 12 products, 12 categories and 12 photos; each product 1–5 photos and 1–20 variants; each input photo at most 3 MiB. JSON at most 512 KiB. Existing category data must match exactly. No duplicate product slug/SKU or reused photo filename in a batch.
- From project root: `node scripts/validate-catalog.mjs catalog/catalog.local.json catalog/photos` (requires installed backend dependencies). This performs actual backend structural and photo decoding validation locally, not database conflict or AI verification.
- Sign in as admin, open Catalog import, choose product catalog with photographs, select the filled JSON and exactly the referenced images, confirm authorization, preview, then import. Backend commit checks actual database conflicts and AI photo/listing consistency before atomic publication. Gemini key and model must be configured. No automatic supplier stock sync is implemented.
- CSV is an alternative draft-only intake. `products.csv` is header-only; copy to `products.local.csv` and add real rows. Use the admin CSV preview/commit interface; maximum 500 rows. Add translations, variants/photos as needed, approve and verify before publication. Do not use CSV to bypass verification.

## Marketplace sellers

The blank import formats are unchanged. Bulk JSON/CSV import stays administrator-only and creates platform-owned inventory. An approved independent seller uses `/seller/products` to create their own listings, upload photographs, and submit to admin. Do not import seller stock as platform inventory by mistake. Preserve your existing populated local manifests and photographs when installing this supporting update.
