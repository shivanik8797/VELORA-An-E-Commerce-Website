import {z} from 'zod';import {locales,ensure} from './domain.js';
export const str=(max=200)=>z.string().trim().min(1).max(max);
export const integer=(min=0,max=1000000000)=>z.number().int().min(min).max(max);
export const id=str(100);export const slug=str(150).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
export function translations(fields){return z.object(Object.fromEntries(locales.map(l=>[l,z.object(Object.fromEntries(fields.map(k=>[k,z.string().trim().max(k==='description'?12000:500).optional()]))).strict().optional()]))).strict().default({})}
export const category=z.object({name:str(),slug,description:z.string().trim().max(12000).default(''),translations:translations(['name','description'])}).strict();
export const product=z.object({name:str(),slug,description:str(12000),categoryId:id,featured:z.boolean().default(false),translations:translations(['name','description'])}).strict();
export const variant=z.object({sku:str(100),label:str(),pricePaise:integer(1),stock:integer(0,1000000),translations:translations(['label'])}).strict();
export const address=z.object({recipient:str(),phone:str(40),line1:str(400),line2:z.string().trim().max(400).default(''),city:str(),state:str(),postalCode:str(30),country:z.literal('IN').default('IN')}).strict();
export const quote=z.object({address,paymentMethod:z.literal('COD')}).strict();
export const order=quote.extend({quoteId:id,expectedTotalPaise:integer(0,2147483647)});
export const email=z.string().trim().email().max(254).transform(x=>x.toLowerCase());
export const password=z.string().min(8).max(72).refine(s=>Buffer.byteLength(s,'utf8')<=72);
export const register=z.object({name:str(),email,password}).strict();
export const login=z.object({email,password:z.string().min(1).max(72),role:z.enum(['USER','SELLER','ADMIN']).optional()}).strict();
export const merge=z.object({items:z.array(z.object({variantId:id,quantity:integer(1,99)}).strict()).max(100)}).strict();
export function jsonTranslations(s,fields){let data;try{data=JSON.parse(s||'{}')}catch{ensure(false,422,'INVALID_TRANSLATIONS')}return translations(fields).parse(data)}
