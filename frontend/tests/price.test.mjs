import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const src=readFileSync(new URL('../src/pages/admin/Admin.jsx',import.meta.url),'utf8');
const functions=src.slice(src.indexOf('function rupeesToPaise'),src.indexOf('export function ProductEditor'));
const {rupeesToPaise,paiseToRupees}=new Function(functions+';return {rupeesToPaise,paiseToRupees}')();
test('rupee input converts to integer paise',()=>{for(const [r,p] of [['799',79900],['799.99',79999],['0.01',1],['0.29',29],['10000000',1000000000]])assert.equal(rupeesToPaise(r),p)});
test('invalid amounts rejected',()=>{for(const r of ['', '0','-1','1.234','1e3','10000000.01','NaN'])assert.ok(Number.isNaN(rupeesToPaise(r)),r)});
test('existing and voice prices round trip',()=>{for(const p of [1,29,79900,79999,1000000000])assert.equal(rupeesToPaise(paiseToRupees(p)),p)});
