import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const load=code=>JSON.parse(readFileSync(new URL(`../src/lib/${code}.json`,import.meta.url),'utf8'));
const languages=load('languages');
const canonical=Object.keys(load('hi')).sort();
test('12 unique supported languages with valid locale formatting',()=>{
 assert.equal(languages.length,12);assert.equal(new Set(languages.map(l=>l.code)).size,12);
 for(const l of languages){assert.doesNotThrow(()=>new Intl.NumberFormat(l.format,{style:'currency',currency:'INR'}).format(123));assert.doesNotThrow(()=>new Intl.DateTimeFormat(l.format,{dateStyle:'medium'}).format(new Date()));}
 assert.equal(languages.find(l=>l.code==='ar').dir,'rtl');
});
for(const {code} of languages.filter(x=>x.code!=='en'))test(`${code}: complete nonempty interface dictionary`,()=>{
 const dictionary=load(code);assert.deepEqual(Object.keys(dictionary).sort(),canonical);assert.equal(canonical.length,286);
 for(const key of canonical)assert.ok(typeof dictionary[key]==='string'&&dictionary[key].trim(),key);
});
test('localized logos and monograms in non-Latin scripts',()=>{
 assert.equal(load('hi').VELORA,'वेलोरा');assert.equal(load('hi').V,'व');
 for(const code of ['hi','bn','ta','mr','ar','zh','ja']){assert.doesNotMatch(load(code).VELORA,/[A-Za-z]/);assert.doesNotMatch(load(code).V,/[A-Za-z]/)}
});
