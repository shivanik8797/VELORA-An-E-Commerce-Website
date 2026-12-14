import React,{createContext,useContext,useState,useEffect} from 'react';
import localeList from './languages.json';
import hi from './hi.json';
import bn from './bn.json';
import ta from './ta.json';
import mr from './mr.json';
import es from './es.json';
import fr from './fr.json';
import de from './de.json';
import pt from './pt.json';
import ar from './ar.json';
import zh from './zh.json';
import ja from './ja.json';
export const languages=localeList;
export const translationLanguages=languages.filter(x=>x.code!=='en');
const dictionaries={hi,bn,ta,mr,es,fr,de,pt,ar,zh,ja};
const Context=createContext();
export function LanguageProvider({children}){
  const [lang,updateLang]=useState(()=>{const s=localStorage.getItem('velora.lang');return languages.some(x=>x.code===s)?s:'en'});
  const setLang=v=>{if(!languages.some(x=>x.code===v))return;localStorage.setItem('velora.lang',v);updateLang(v)};
  const selected=languages.find(x=>x.code===lang);
  const t=s=>s==null?'':lang==='en'?s:(dictionaries[lang]?.[s]??s);
  useEffect(()=>{document.documentElement.lang=lang;document.documentElement.dir=selected.dir;document.title=t('VELORA')+' — '+t('Online store');document.querySelector('meta[name="description"]')?.setAttribute('content',t('VELORA')+' — '+t('Thoughtfully curated objects and everyday essentials.'))},[lang,selected.dir]);
  const field=(o,k)=>{if(!o)return '';const translated=o.translations?.[lang]?.[k];if(typeof translated==='string'&&translated.trim())return translated;if(lang==='en'||o.locale===lang)return o[k]??'';return o[k]?t('Translation unavailable'):''};
  const money=v=>v!==null&&v!==undefined&&Number.isFinite(Number(v))?new Intl.NumberFormat(selected.format,{style:'currency',currency:'INR'}).format(Number(v)/100):'—';
  const date=v=>v&&!isNaN(new Date(v))?new Intl.DateTimeFormat(selected.format,{dateStyle:'medium',calendar:'gregory'}).format(new Date(v)):'—';
  return <Context.Provider value={{lang,setLang,t,field,money,date,speechLocale:selected.format}}>{children}</Context.Provider>
}
export const useLanguage=()=>useContext(Context);
