import 'dotenv/config';
import {PrismaClient,Prisma} from '@prisma/client';import {ensure} from './domain.js';
const int=(k,d,min,max)=>{const n=Number(process.env[k]??d);if(!Number.isInteger(n)||n<min||n>max)throw new Error('Invalid '+k);return n};
if(!process.env.DATABASE_URL?.startsWith('postgres'))throw new Error('Set a real PostgreSQL DATABASE_URL in backend/.env');
if((process.env.JWT_SECRET||'').length<32)throw new Error('JWT_SECRET must contain at least 32 characters');
export const cfg={port:int('PORT',5000,1,65535),secret:process.env.JWT_SECRET,production:process.env.NODE_ENV==='production',secure:process.env.COOKIE_SECURE==='true'||process.env.NODE_ENV==='production',origins:new Set((process.env.FRONTEND_ORIGINS||'http://localhost:5173').split(',').map(s=>s.trim()).filter(Boolean)),trustProxy:int('TRUST_PROXY',0,0,5),shipping:int('SHIPPING_PAISE',0,0,10000000),taxBps:int('TAX_BPS',0,0,10000),commissionBps:int('SELLER_COMMISSION_BPS',1000,0,10000),lowStock:int('LOW_STOCK_THRESHOLD',5,0,1000000)};
export const db=new PrismaClient();
export async function tx(fn){for(let i=0;i<4;i++){try{return await db.$transaction(fn,{isolationLevel:Prisma.TransactionIsolationLevel.Serializable,maxWait:5000,timeout:20000})}catch(e){if(e.code!=='P2034')throw e;if(i===3)ensure(false,409,'CONCURRENT_UPDATE');await new Promise(r=>setTimeout(r,30*(i+1)))}}}
