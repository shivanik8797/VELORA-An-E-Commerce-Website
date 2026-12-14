# VELORA frontend

React + Vite frontend for the real-store project. This replaces the earlier frontend scaffold (do not merge placeholder source files). The archive contains the frontend contents directly, not another nested frontend folder.

## Start locally
1. Install Node.js (20.19+ or 22.12+ recommended).
2. Open the existing VELORA/frontend directory in a terminal and extract this archive there.
3. `npm install`
4. Copy `.env.example` to `.env` if you need to customize the API URL or proxy target. Default frontend URL is http://localhost:5173; the Vite dev proxy forwards /api to http://localhost:5000.
5. `npm run dev`; `npm run build` for a production bundle.

The backend in the previous scaffold is not implemented. Real product lists, product media, account data, admin metrics, checkout and order tracking require the corresponding server endpoints. No sample inventory, fabricated orders, prices or stock have been inserted. Without the server, the brand landing shell loads and resource-dependent areas display error/retry states; authenticated routes cannot be used. The hero uses abstract brand artwork until actual product photography is available.

## Site-wide language support
English, Hindi, Bengali, Tamil, Marathi, Spanish, French, German, Portuguese, Arabic, Simplified Chinese and Japanese are supported. All 11 non-English dictionaries include the same 247 interface keys, including localized brand name and monogram, navigation, headings, controls, order statuses, accessible labels, voice-search states and document metadata. Latin-script locales retain VELORA as the proper name. Currency and date formatting follow the selected locale (currency remains INR). Arabic sets right-to-left direction. Language persists and is sent in Accept-Language; public resources refresh on language changes. Admin editors support all 11 non-English locales. Product, category, variant, photo and order snapshot translations must be stored by the backend; missing translations display a localized unavailable message. Personal names, emails, addresses, identifiers, filenames and browser/OS controls remain as supplied or controlled by the browser. No paid or external translation service is embedded. Interface translations have not been independently reviewed by native speakers.

## Dark mode and voice shopping search
Use the sun/moon button next to the language selector. The preference persists independently of language. Light mode retains the existing editorial design. Dark mode uses the same layout and burgundy brand with dark surfaces.
The microphone button appears in the header search dialog and product catalog search. It starts browser speech recognition only when clicked and submits the recognized query using the existing catalog API. The selected language supplies the recognition locale. Supported browsers and language recognition vary; the user must permit microphone access. The browser's speech service may process audio remotely. Typed search remains available if speech recognition fails. Use localhost or HTTPS and test on the target device. The app does not record or store audio itself. Search results in each language depend on backend multilingual search support.

## Design decisions
Luxury Editorial Commerce, warm ivory / burgundy, typography tokens for Bodoni Moda and Manrope (system fallbacks; font binaries not included), real product-led imagery, responsive mobile navigation, product grid, gallery and quick view, cart drawer, COD quote and order flow, account and admin workspaces. Native dialog provides modal focus behavior. Policies are provisional and must be replaced before public launch.

## Verification
All JavaScript/JSX source files were parsed with TypeScript, and all 11 non-English dictionaries were checked against the shared key set. Tests also verify locale metadata, brand translations and literal translation coverage. Browser, microphone and production build tests are not claimed; dependencies were unavailable in the authoring environment. Run npm install, npm test and npm run build locally, then verify both themes, every language, and actual speech recognition on a supported browser. Backend integration and real inventory are unchanged and still required.


## Authorized catalog import
Sign in as admin, open Catalog import, download the JSON template, fill real stock, prices, translations and image rights, select matching photos, confirm authorization, validate, then import. Maximum 12 photos and 12 products per batch. No inventory is bundled. Existing database schema is unchanged. Back up .env before replacing folders.

Catalog release: actual published products and category photographs come from the database. Use Admin > Catalog import for an authorized JSON manifest and photos or CSV draft import. Backend requires Gemini configuration for publishing, including bulk import. No product stock or photos are supplied.

## Marketplace upgrade
Use together with VELORA_Backend_Marketplace.zip. Existing `.env` and visual identity remain. The public seller signup is `/seller/register`; `/seller` is the seller workspace, `/admin/sellers` handles seller approval. The existing `/account` remains the customer workspace. The seller dashboard reuses the original responsive product editor, light/dark styles and 12-language dictionaries; new sellers need approval before listing. Seller-entered store names and descriptions are not automatically translated. Products still require real photography, translations, stock and AI/admin review. See backend MARKETPLACE.md for full setup and limitations.

### Product listing and role login update
Open `/login` to choose an account type, or use `/customer/login`, `/seller/login`, `/admin/login`. Only customers and sellers can self-register. Existing admin credentials are retained; switching roles requires signing out first. On `/seller/products/new` or `/admin/products/new`, select real JPEG/PNG/WebP photos (up to 5 per upload, 5 MB each), review previews, enter truthful image descriptions/source/rights, and save. Optional initial variant fields include SKU, option, price in paise, and stock. A draft is created first; a failed media or variant upload leaves the draft unpublished so it can be completed without duplicate creation. Voice dictation uses browser SpeechRecognition; Generate draft calls the authenticated Gemini voice-listing endpoint. Review all generated fields, choose category, and attach actual photos yourself. The original submission, moderation and publishing rules remain in force. No database migration is required for this update.
