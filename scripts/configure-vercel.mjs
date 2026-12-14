import {readFile,writeFile} from 'node:fs/promises';
try {
 const url=new URL(process.argv[2]);
 if(url.protocol!=='https:'||url.username||url.password||url.pathname!=='/'||url.search||url.hash||!url.hostname.includes('.')||/your-|example\./i.test(url.hostname))throw Error('Supply an actual HTTPS backend origin, without a path or credentials.');
 const file=new URL('../frontend/vercel.json',import.meta.url);
 const config=JSON.parse(await readFile(file,'utf8'));
 const source='/api/:path*';
 const others=(config.rewrites||[]).filter(r=>r.source!==source);
 config.rewrites=[{source,destination:url.origin+'/api/:path*'},...others];
 await writeFile(file,JSON.stringify(config,null,2)+'\n');
 console.log('Updated frontend/vercel.json. Review and redeploy; live proxy behavior not yet verified.');
} catch(e){console.error(e.message);process.exitCode=1;}
