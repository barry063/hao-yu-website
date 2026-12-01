import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { ROOT, normalise, validatePublic } from '../../scripts/public-content.mjs';
import { loadEnglishFixture } from './english-fixture.mjs';
import { renderSite } from '../../scripts/render-site.mjs';
import { buildSite, outputDirectory, hash } from '../../scripts/build-site.mjs';

test('status is shared by project wording, output grouping and normalised CV data', () => {
  // Exercise a genuine unpublished-to-accepted scenario, not a published downgrade.
  const data=loadEnglishFixture(path.join(ROOT,'content/proposals/2026-11-17.json'));
  data.outputs.find(o=>o.id==='S1').status='ACCEPTED';
  data.outputs.find(o=>o.id==='P1').status='UNDER_REVIEW';
  const n=normalise(data), html=renderSite(data);
  const project=html.match(/<article class="project-card" data-record="PROJECT-MOS2">([\s\S]*?)<\/article>/)[1];
  assert.match(project,/\baccepted\b/);assert.doesNotMatch(project,/\{\{/);
  assert.ok(html.includes('a first-author manuscript is under review.'));
  assert.ok(html.includes('>Accepted</h3>')); assert.ok(html.includes('>Under review</h3>'));
  assert.equal(n.records.find(r=>r.id==='S1').dates,'Accepted');
  assert.equal(n.records.find(r=>r.id==='P1').dates,'Under review');
  assert.ok(n.records.find(r=>r.id==='PROJECT-MOS2').text.join(' ').includes('accepted'));
  assert.ok(n.records.find(r=>r.id==='P1').text.join(' ').includes('under review'));
});
test('links follow output IDs and shared contact fields reach real dependent outputs', () => {
  const data=loadEnglishFixture();data.profile.email='example@example.org';
  data.links.find(l=>l.id==='ORCID').url='https://orcid.org/0000-0000-0000-0000';
  data.outputs.find(o=>o.id==='J1').links[0].url='https://doi.org/10.0000/synthetic';
  const n=normalise(data),html=renderSite(data);
  assert.equal((html.match(/mailto:example@example.org/g)||[]).length,3);
  assert.ok(n.profiles.some(l=>l.url==='https://orcid.org/0000-0000-0000-0000'));
  assert.ok(n.records.find(r=>r.id==='PROJECT-CSS').links[0].url.endsWith('/synthetic'));
});
test('output additions change count and deletion preserves remaining stable IDs', () => {
  const data=loadEnglishFixture(),count=data.outputs.filter(o=>o.selected&&o.status==='PUBLISHED').length;
  const copy=structuredClone(data.outputs.find(o=>o.selected&&o.status==='PUBLISHED'));copy.id='J5';data.outputs.push(copy);
  assert.ok(renderSite(data).includes(`Published journal articles <span>${count+1}</span>`));
  data.outputs=data.outputs.filter(o=>o.id!=='J2');
  assert.ok(renderSite(data).includes(`Published journal articles <span>${count}</span>`));
  assert.ok(!renderSite(data).includes('data-record="J2"'));
});
test('unsafe URLs, duplicates, missing required records, references and clearance are refused', () => {
  for(const change of [d=>d.links[0].url='javascript:alert(1)',d=>d.outputs.push(structuredClone(d.outputs[0])),
    d=>d.narratives.find(r=>r.id==='PROJECT-CSS').output_id='MISSING',
    d=>d.outputs.find(r=>r.id==='J1').selected=false]) {
    const data=loadEnglishFixture();change(data);assert.throws(()=>validatePublic(data));
  }
  const data=loadEnglishFixture();data.narratives=data.narratives.filter(r=>r.id!=='PROFILE');assert.throws(()=>renderSite(data));
});
test('authored text, attributes and JSON-LD are escaped without executing injected markup', () => {
  const data=loadEnglishFixture();data.profile.name='Example </script><script>alert(1)</script> & "name"';
  data.outputs[0].title='<img src=x onerror=alert(1)> & text';
  const html=renderSite(data);
  assert.ok(html.includes('&lt;img src=x onerror=alert(1)&gt; &amp; text'));
  const ld=JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  assert.equal(ld.mainEntity.name,data.profile.name);assert.equal((html.match(/<script\b/g)||[]).length,2);
});

test('profile metadata identifies one person and matches title and visible profile links', () => {
  const data=loadEnglishFixture();
  data.presentation.title='{{profile.name}} | Materials Growth & Spectroscopy | {{profile.institution_short}}';
  const cambridge={id:'CAMBRIDGE',label:'Cambridge profile',url:'https://www.eng.cam.ac.uk/profiles/hy377',selected:true,provenance:structuredClone(data.links[0].provenance)};
  const existing=data.links.find(l=>l.id==='CAMBRIDGE');
  if(existing)Object.assign(existing,cambridge);else data.links.push(cambridge);
  const html=renderSite(data), ld=JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  assert.equal(ld['@type'],'ProfilePage');
  assert.equal(ld['@id'],data.presentation.url+'#profile-page');
  assert.equal(ld.mainEntity['@type'],'Person');
  assert.equal(ld.mainEntity['@id'],data.presentation.url+'#person');
  assert.equal(ld.mainEntity.jobTitle,data.profile.role);
  assert.equal(ld.mainEntity.url,ld.url);
  assert.deepEqual(ld.mainEntity.sameAs,data.links.filter(l=>l.selected&&l.id!=='GROUP').map(l=>l.url));
  assert.ok(html.includes('>Cambridge profile</a>'));
  const escaped='Hao Yu | Materials Growth &amp; Spectroscopy | Cambridge';
  assert.ok(html.includes(`<title>${escaped}</title>`));
  for(const property of ['og:title','twitter:title'])assert.ok(html.includes(`"${property}" content="${escaped}"`));
  assert.ok(html.includes('<h1 id="hero-heading">Hao Yu</h1>'));
  assert.ok(!('dateCreated' in ld));
});

test('private manuscript references are rejected before public rendering', () => {
  for(const reference of ['MQT-123456','nn-2099-12345x']) {
    const data=loadEnglishFixture();data.outputs.find(o=>o.id==='S1').contribution+=' Reference: '+reference;
    assert.throws(()=>validatePublic(data),/Private submission reference/);
  }
});
test('root files and nonempty/symlink output are protected', () => {
  assert.throws(()=>outputDirectory(ROOT));assert.throws(()=>outputDirectory(path.join(ROOT,'assets')));
  assert.throws(()=>outputDirectory(path.join(ROOT,'tmp/candidates')));
  const directory=fs.mkdtempSync(path.join(ROOT,'tmp/candidates/symlink-test-'));
  const link=path.join(directory,'linked');
  try {
    fs.symlinkSync(path.join(ROOT,'assets'),link,'junction');
    assert.throws(()=>outputDirectory(path.join(link,'candidate')));
  } finally {
    if(fs.existsSync(link)) fs.unlinkSync(link);
    fs.rmdirSync(directory);
  }
});
test('two complete builds, including regenerated social cards and PDFs, have identical hashes', () => {
  if (!process.env.SITE_PYTHON) throw new Error('Set SITE_PYTHON to the pinned build runtime; determinism must not be skipped');
  const work=fs.mkdtempSync(path.join(ROOT,'tmp/candidates/test-'));
  const before=Object.fromEntries(['index.html','assets/Hao_Yu_CV.pdf','assets/og-image.png'].map(f=>[f,hash(fs.readFileSync(path.join(ROOT,f)))]));
  try {
    const a=buildSite({out:path.join(work,'a')}),b=buildSite({out:path.join(work,'b')});
    assert.deepEqual(a.hashes,b.hashes);assert.equal(a.social_card,'REUSED');
    assert.throws(()=>buildSite({out:path.join(work,'a')}));
    const data=loadEnglishFixture(path.join(ROOT,'content/proposals/2026-11-17.json'));
    data.presentation.social.topic='Synthetic spectroscopy test';
    // This fixture exercises generated-PDF propagation, not a frozen reviewed PDF.
    delete data.presentation.cv_document;
    data.outputs.find(o=>o.id==='S1').status='ACCEPTED';
    data.outputs.find(o=>o.id==='P1').status='UNDER_REVIEW';
    data.profile.email='example@example.org';
    const input=path.join(work,'fixture.json');fs.writeFileSync(input,JSON.stringify(data));
    const c=buildSite({out:path.join(work,'c'),input}),d=buildSite({out:path.join(work,'d'),input});
    assert.deepEqual(c.hashes,d.hashes);assert.equal(c.social_card,'GENERATED');
    assert.notEqual(c.hashes['assets/og-image.png'],a.hashes['assets/og-image.png']);
    const pdfCheck=spawnSync(process.env.SITE_PYTHON,['-c',
      "import pdfplumber,sys; p=pdfplumber.open(sys.argv[1]); t=' '.join(' '.join(x.extract_text().split()) for x in p.pages); assert 'Accepted: '+' '.join(sys.argv[2].split()) in t; assert 'example@example.org' in t; assert 'a first-author manuscript is under review.' in t; assert 'Under review: Resolving source' in t; assert 'In preparation:' not in t",
      path.join(work,'c/assets/Hao_Yu_CV.pdf'),data.outputs.find(o=>o.id==='S1').title],{encoding:'utf8'});
    assert.equal(pdfCheck.status,0,'Actual PDF status/contact propagation failed');
    assert.deepEqual(before,Object.fromEntries(Object.keys(before).map(f=>[f,hash(fs.readFileSync(path.join(ROOT,f)))])));
  } finally {
    assert.ok(path.relative(path.join(ROOT,'tmp/candidates'),work).startsWith('test-'));
    fs.rmSync(work,{recursive:true,force:true});
  }
});
