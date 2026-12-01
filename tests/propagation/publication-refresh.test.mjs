/** Frozen reviewed release content: status, translation and coverage regressions. */
import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, loadPublic } from '../../scripts/public-content.mjs';
import { renderSite } from '../../scripts/render-site.mjs';
import { reviewedCV } from '../../scripts/reviewed-cv.mjs';
const data=()=>loadPublic(path.join(ROOT,'content/proposals/2026-12-01.json'));
const article=(html,id)=>html.match(new RegExp('<article[^>]*data-record="'+id+'">([\\s\\S]*?)<\\/article>'))[1];

test('December S1 is listed once and first among five published articles in both languages',()=>{
 const d=data();
 assert.equal(d.outputs.filter(o=>o.id==='S1').length,1);
 assert.equal(d.outputs.filter(o=>o.selected&&o.status==='PUBLISHED').length,5);
 assert.equal(d.outputs[0].id,'S1');
 assert.equal(d.outputs.find(o=>o.id==='S2').status,'SUBMITTED');
 assert.equal(d.outputs.find(o=>o.id==='P1').status,'IN_PREPARATION');
 for(const locale of ['en','zh']){
  const html=renderSite(d,locale),s1=article(html,'S1'),project=article(html,'PROJECT-MOS2');
  assert.equal((html.match(/data-record="S1"/g)||[]).length,1);
  assert.ok(html.indexOf('data-record="S1"')<html.indexOf('data-record="J1"'));
  assert.match(html,/<h3 class="output-heading">[^<]+ <span>5<\/span>/);
  assert.match(s1,/Jack A\. Alexander-Webber/);assert.match(s1,/<strong>Hao Yu<\/strong>/);
  assert.match(s1,/ACS Nano\./);assert.match(s1,/10\.1021\/acsnano\.6c13090/);
  assert.doesNotMatch(s1,/under review|accepted|审稿中|已接收|co-authored manuscript/i);
  assert.match(project,locale==='zh'?/已发表于 ACS Nano（2026年）/:/published in ACS Nano \(2026\)/);
  assert.match(project,/10\.1021\/acsnano\.6c13090/);
  assert.doesNotMatch(project,/under review|accepted|审稿中|已接收|\{\{/i);
 }
});

test('December proposal has exact ownership and keeps previous source-independent records',()=>{
 const d=data(),prior=loadPublic(path.join(ROOT,'content/proposals/2026-11-17.json'));
 const actual=[];
 function walk(v,k){
  if(k.includes('.provenance')||k.endsWith('.id')||k.endsWith('.selected'))return;
  if(Array.isArray(v))v.forEach((x,i)=>walk(x,k+'.'+i));
  else if(v&&typeof v==='object')Object.entries(v).forEach(([n,x])=>walk(x,k+'.'+n));
  else actual.push(k);
 }
 for(const [k,v]of Object.entries(d)){
  if(['schema_version','sources'].includes(k))continue;
  if(Array.isArray(v))v.forEach(r=>walk(r,r.id));else walk(v,k);
 }
 const map=JSON.parse(fs.readFileSync(path.join(ROOT,'content/proposals/2026-12-01-field-ownership.json')));
 assert.deepEqual(map.fields.map(f=>f.id).sort(),actual.sort());
 assert.equal(map.fields.length,new Set(map.fields.map(f=>f.id)).size);
 for(const f of map.fields)assert.ok(f.owner&&f.outputs.length&&f.visibility==='PUBLIC');
 for(const key of ['profile','qualification_events','links','experience','qualifications','awards'])assert.deepEqual(d[key],prior[key]);
 for(const o of prior.outputs.filter(r=>r.id!=='S1'))assert.deepEqual(d.outputs.find(r=>r.id===o.id),o);
 const changed=d.localisation.records.filter(r=>r.source_sha256!==prior.localisation.records.find(p=>p.id===r.id).source_sha256).map(r=>r.id).sort();
 assert.deepEqual(changed,['PROJECT-MOS2','S1']);
});

test('December PDFs have renewed facts/source bindings and stale S1 translations cannot render',()=>{
 const d=data();reviewedCV(d);reviewedCV(d,'zh');
 const prior=loadPublic(path.join(ROOT,'content/proposals/2026-11-17.json'));
 for(const key of ['cv_document','cv_document_zh']){
  assert.notEqual(d.presentation[key].sha256,prior.presentation[key].sha256);
  assert.notEqual(d.presentation[key].facts_sha256,prior.presentation[key].facts_sha256);
  assert.equal(d.presentation[key].date,'2026-12-01');
 }
 const stale=structuredClone(d);
 stale.localisation.records=stale.localisation.records.map(r=>r.id==='S1'?prior.localisation.records.find(p=>p.id==='S1'):r);
 assert.throws(()=>renderSite(stale,'zh'),/LOCALISATION_STALE/);
 assert.throws(()=>renderSite(stale,'en'),/LOCALISATION_STALE/);
});
