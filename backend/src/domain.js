import {createHash} from 'node:crypto';
export const locales=['hi','bn','ta','mr','es','fr','de','pt','ar','zh','ja'];
export class Problem extends Error{constructor(status,code,message=code){super(message);this.status=status;this.code=code}}
export const ensure=(condition,status,code,message)=>{if(!condition)throw new Problem(status,code,message)};
export const notFound=(x)=>{ensure(x,404,'NOT_FOUND');return x};
export function complete(entity,fields){return fields.every(k=>typeof entity[k]==='string'&&entity[k].trim()&&locales.every(l=>typeof entity.translations?.[l]?.[k]==='string'&&entity.translations[l][k].trim()))}
export function publishable(p,{initial=false}={}){ensure(complete(p,['name','description']),422,'PRODUCT_TRANSLATIONS_REQUIRED');ensure(complete(p.category,['name',...(p.category.description?['description']:[])]),422,'CATEGORY_TRANSLATIONS_REQUIRED');const variants=p.variants.filter(v=>v.active);ensure(variants.length&&variants.every(v=>v.pricePaise>0&&complete(v,['label'])),422,'VALID_VARIANTS_REQUIRED');if(initial)ensure(variants.some(v=>v.stock>0),422,'STOCK_REQUIRED');const approved=p.images.filter(i=>i.approvedAt);ensure(approved.length&&approved.every(i=>complete(i,['alt'])&&i.source&&i.rights),422,'APPROVED_PHOTOGRAPHY_REQUIRED')}
export function totals(items,shipping=0,taxBps=0){ensure(items.length,409,'CART_EMPTY');let subtotalPaise=0;for(const item of items){const v=item.variant;ensure(v&&v.active&&v.product.status==='ACTIVE'&&Number.isInteger(item.quantity)&&item.quantity>0&&v.stock>=item.quantity,409,'STOCK_CHANGED');subtotalPaise+=v.pricePaise*item.quantity}const taxPaise=Math.round(subtotalPaise*taxBps/10000),totalPaise=subtotalPaise+shipping+taxPaise;ensure(Number.isSafeInteger(totalPaise)&&totalPaise<=2147483647,422,'TOTAL_LIMIT');return {subtotalPaise,shippingPaise:shipping,taxPaise,totalPaise}}
export const digest=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex');
export function fingerprint(items,address,amounts){return digest({items:items.map(i=>[i.variantId,i.quantity,i.variant.pricePaise]).sort((a,b)=>a[0].localeCompare(b[0])),address,amounts})}
export function snapshots(v){return Object.fromEntries(locales.map(l=>[l,{productName:v.product.translations?.[l]?.name??'',variantLabel:v.translations?.[l]?.label??''}]))}
const next={PLACED:'CONFIRMED',CONFIRMED:'PACKED',PACKED:'SHIPPED',SHIPPED:'DELIVERED'};
export function transition(from,to){return next[from]===to||to==='CANCELLED'&&['PLACED','CONFIRMED','PACKED'].includes(from)}
