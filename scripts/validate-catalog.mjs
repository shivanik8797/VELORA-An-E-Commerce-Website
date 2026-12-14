import { readFile, stat } from 'node:fs/promises';
import { resolve, basename, extname } from 'node:path';
const manifestPath=resolve(process.argv[2]||'catalog/catalog.local.json');
const photoDir=resolve(process.argv[3]||'catalog/photos');
const mime={'.jpg':'image/jpeg','.jpeg':'image/jpeg','.png':'image/png','.webp':'image/webp'};
try {
 const size=(await stat(manifestPath)).size;
 if(size>512*1024)throw Error('Manifest exceeds 512 KiB');
 const buffer=await readFile(manifestPath);
 const data=JSON.parse(buffer.toString('utf8').replace(/^\uFEFF/,''));
 if(data.confirmAuthorizedInventory!==true)throw Error('Confirm inventory/photo authorization in the manifest only if true.');
 if(!Array.isArray(data.products)||data.products.length>12)throw Error('Expected at most 12 products');
 const names=data.products.flatMap(p=>{if(!Array.isArray(p.images))throw Error('Missing images array');return p.images.map(i=>i.file)});
 if(names.length>12||new Set(names).size!==names.length)throw Error('Expected at most 12 unique photo filenames');
 const photos=[];
 for(const name of names){
  if(typeof name!=='string'||basename(name)!==name||!(/^[A-Za-z0-9 _().-]+\.(?:jpe?g|png|webp)$/iu.test(name)))throw Error('Invalid photo filename');
  const path=resolve(photoDir,name), fileSize=(await stat(path)).size;
  if(fileSize>3*1024*1024)throw Error('Photo exceeds 3 MiB: '+name);
  photos.push({originalname:name,mimetype:mime[extname(name).toLowerCase()],buffer:await readFile(path),size:fileSize});
 }
 const {prepareBulk}=await import('../backend/src/bulkCatalog.js');
 const result=await prepareBulk({manifest:[{buffer,size}],photos});
 console.log(`Local validation passed: ${result.data.products.length} products, ${result.optimized.size} decoded photos.`);
 console.log('Next: admin preview and import. Database conflicts, AI matching and actual ownership have not been verified.');
} catch(error){
 if(error.code==='ERR_MODULE_NOT_FOUND')console.error('Install backend dependencies and use the latest Marketplace backend.');
 else console.error('Catalog rejected:',error.name==='ZodError'?error.issues.map(i=>`${i.path.join('.')}: ${i.message}`).join('\n'):error.message);
 process.exitCode=1;
}
