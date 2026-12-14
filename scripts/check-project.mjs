import {readFile,access} from 'node:fs/promises';
import assert from 'node:assert/strict';
const root=new URL('../',import.meta.url);
const read=p=>readFile(new URL(p,root),'utf8');
try {
 const b=JSON.parse(await read('backend/package.json')),f=JSON.parse(await read('frontend/package.json'));
 for(const key of ['db:validate','db:setup','db:generate','admin:create','test','dev'])assert.ok(b.scripts[key],`Missing backend script: ${key}`);
 for(const key of ['dev','build','test'])assert.ok(f.scripts[key],`Missing frontend script: ${key}`);
 for(const file of ['backend/prisma/schema.prisma','backend/src/bulkCatalog.js','backend/src/verifyCatalog.js','frontend/src/pages/admin/Admin.jsx','backend/prisma/migrations/20261214010000_catalog_review/migration.sql','backend/prisma/migrations/20261214020000_marketplace/migration.sql','backend/src/seller.js','backend/src/marketDomain.js','frontend/src/pages/seller/Seller.jsx'])await access(new URL(file,root));
 const a=await read('backend/src/admin.js'),ui=await read('frontend/src/pages/admin/Admin.jsx');
 for(const path of ['/catalog-bulk/preview','/catalog-bulk/commit'])assert.ok(a.includes(path),`Missing ${path}`);
 assert.ok(ui.includes('/admin/catalog-bulk/'));
 const schema=await read('backend/prisma/schema.prisma');
 for(const token of ['SELLER','model SellerProfile','model Fulfillment','sellerId','submittedAt'])assert.ok(schema.includes(token),`Missing ${token}`);
 const app=await read('backend/src/app.js'),auth=await read('backend/src/auth.js'),seller=await read('backend/src/seller.js');
 assert.ok(app.includes("'/api/v1/seller'"));assert.ok(auth.includes("'/seller-register'"));
 for(const path of ['/profile','/dashboard','/products/:id/submit','/orders/:id/status','/sellers'])assert.ok(seller.includes(path),`Missing marketplace route ${path}`);
 const {sellerRoute}=await import('../backend/src/marketDomain.js');
 assert.ok(sellerRoute('POST','/products'));assert.ok(sellerRoute('GET','/products/owned'));
 assert.equal(sellerRoute('POST','/products/owned/publish'),null);assert.equal(sellerRoute('POST','/catalog-bulk/commit'),null);
 const {locales}=await import('../backend/src/domain.js');
 const manifest=JSON.parse(await read('catalog/catalog.template.json'));
 assert.deepEqual(Object.keys(manifest.products[0].translations).sort(),[...locales].sort());
 assert.equal(manifest.confirmAuthorizedInventory,false);
 assert.ok((await read('frontend/.env.example')).includes('VITE_API_BASE_URL=/api/v1'));
 console.log('Marketplace layout, catalog template, migrations, route declarations and seller policy static checks passed.');
 console.log('No live server/database check was performed.');
} catch(e){console.error(e.message);process.exitCode=1;}
