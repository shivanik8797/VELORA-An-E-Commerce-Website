import {api} from './api';
import {translationLanguages} from './i18n';
export const localValue=(record,lang,key)=>lang==='en'?(record?.[key]??''):(record?.translations?.[lang]?.[key]??'');
export function changeLocal(record,lang,key,value){return lang==='en'?{...record,[key]:value}:{...record,translations:{...record.translations,[lang]:{...record.translations?.[lang],[key]:value}}};}
export async function translatedFields(kind,lang,record,keys,original){const values=Object.fromEntries(keys.map(k=>[k,localValue(record,lang,k)]));const complete=original&&keys.every(k=>localValue(original,lang,k)===values[k]&&['en',...translationLanguages.map(l=>l.code)].every(c=>localValue(original,c,k).trim()||kind==='category'&&k==='description'&&!values[k].trim()));if(complete)return {...Object.fromEntries(keys.map(k=>[k,original[k]??''])),translations:original.translations||{}};return api('/catalog-translations',{method:'POST',body:{kind,lang,values}})}
export function makeSlug(name){const stem=name.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,100).replace(/-$/,'')||'item';return stem+'-'+crypto.randomUUID().slice(0,8)}
