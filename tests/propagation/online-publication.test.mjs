/** Online-first publication support uses synthetic public facts only. */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { derivePublic } from '../../scripts/canonical-adapters.mjs';
import { fixture, SENTINEL } from './workflow-fixture.mjs';
import { loadEnglishFixture } from './english-fixture.mjs';

function onlineFixture() {
  const data=loadEnglishFixture(),output=data.outputs.find(o=>o.id==='S1');
  Object.assign(output,{status:'PUBLISHED',title:'A synthetic published optical study',year:2026,
    authors:'A. Researcher, Hao Yu and B. Collaborator.',venue:'Synthetic Journal.',
    cv_authors:'A. Researcher et al., including {{profile.name}}.',
    links:[{label:'DOI',url:'https://doi.org/10.1234/synthetic.2026'}]});
  data.outputs=[output,...data.outputs.filter(o=>o.id!=='S1')];
  const f=fixture(data);
  f.texts.EB=f.texts.EB.replace('| S1 | CONTRIB |','| S1 | Published online |');
  f.texts.PUB=f.texts.PUB.replace(/^\| S1 \| CONTRIB \|\r?\n/gm,'')+
    '\n## Peer reviewed journal articles\n1. A synthetic published optical study. Synthetic Journal (2026).\n';
  return f;
}

function changeRecord(texts,change) {
  const parsed=JSON.parse(texts.CONTRIB);
  change(parsed.records.find(r=>r.id==='S1'));
  return {...texts,CONTRIB:JSON.stringify(parsed)};
}

test('published-online citation round-trips without inventing pagination or a second ID',()=>{
  const f=onlineFixture();
  try {
    const result=derivePublic(f.data,f.texts,f.texts),output=result.outputs.find(o=>o.id==='S1');
    assert.deepEqual(result,f.data);
    assert.equal(result.outputs[0].id,'S1');
    assert.equal(result.outputs.filter(o=>o.id==='S1').length,1);
    assert.equal(output.status,'PUBLISHED');
    assert.equal(output.venue,'Synthetic Journal.');
    assert.equal(output.year,2026);
    assert.equal(output.contribution,f.data.outputs.find(o=>o.id==='S1').contribution);
    assert.deepEqual(output.links,[{label:'DOI',url:'https://doi.org/10.1234/synthetic.2026'}]);
    assert.equal(Object.hasOwn(output,'publication_stage'),false,'Private canonical shape must not leak');
    assert.equal(JSON.stringify(result).includes(SENTINEL),false);
    for(const id of ['S2','P1'])assert.deepEqual(result.outputs.find(o=>o.id===id),f.data.outputs.find(o=>o.id===id));
  } finally {f.clean();}
});

test('online publication refuses earlier, contradictory and qualified status mirrors',()=>{
  const f=onlineFixture();
  try {
    for(const label of ['Under review','Accepted','Submitted','Published online [VERIFY]','Published online pending','Online first']) {
      const texts={...f.texts,EB:f.texts.EB.replace('| S1 | Published online |',`| S1 | ${label} |`)};
      assert.throws(()=>derivePublic(f.data,texts,texts),error=>{
        assert.equal(error.message,'SOURCE_STATUS_CONFLICT');assert.equal(error.locator.record,'S1');return true;
      },label);
    }
    const conflicting={...f.texts,PUB:f.texts.PUB.replace('## Peer reviewed journal articles','## Manuscript under review')};
    assert.throws(()=>derivePublic(f.data,conflicting,conflicting),/SOURCE_STATUS_CONFLICT/);
    const duplicate={...f.texts,PUB:f.texts.PUB+'\nA synthetic published optical study.\n'};
    assert.throws(()=>derivePublic(f.data,duplicate,duplicate),/MIRROR_AMBIGUOUS/);
    for(const status of ['accepted','published_online','published_pending']) {
      const texts=changeRecord(f.texts,r=>{r.status=status;});
      assert.throws(()=>derivePublic(f.data,texts,texts),status==='accepted'?/SOURCE_STATUS_CONFLICT/:/UNSUPPORTED_OUTPUT_STATUS/,status);
    }
  } finally {f.clean();}
});

test('published-online mirror is also recognised in explicit publication-list tables',()=>{
  const f=onlineFixture();
  try {
    const texts={...f.texts,PUB:'# Explicit statuses\n| S1 | Published online |\n'+
      f.data.outputs.filter(o=>o.id!=='S1').map(o=>`| ${o.id} | CONTRIB |`).join('\n')};
    assert.deepEqual(derivePublic(f.data,texts,texts),f.data);
    const conflict={...texts,PUB:texts.PUB.replace('| S1 | Published online |','| S1 | Published online [VERIFY] |')};
    assert.throws(()=>derivePublic(f.data,conflict,conflict),/SOURCE_STATUS_CONFLICT/);
  } finally {f.clean();}
});

test('online-first exception still requires complete reviewed citation identity',()=>{
  const f=onlineFixture();
  try {
    for(const [field,value] of [['author_list_complete',false],['year',null],['year','2026'],['title',null],['title',' '],
      ['doi',null],['doi',' '],['doi','not-a-doi'],['doi','https://doi.org/10.1234/synthetic'],['title_status','working_title']]) {
      const texts=changeRecord(f.texts,r=>{r[field]=value;});
      assert.throws(()=>derivePublic(f.data,texts,texts),/PUBLIC_CITATION_CLEARANCE/,field+': '+value);
    }
    for(const authors of [null,[],[''],['A. Researcher',' '],['A. Researcher',7]]) {
      const texts=changeRecord(f.texts,r=>{r.authors=authors;});
      assert.throws(()=>derivePublic(f.data,texts,texts),/CITATION_AUTHORS/);
    }
    for(const journal of [null,'', ' ', 7]) {
      const texts=changeRecord(f.texts,r=>{r.journal=journal;});
      assert.throws(()=>derivePublic(f.data,texts,texts),/CITATION_METADATA/);
    }
    const policy=structuredClone(f.data);policy.outputs.find(o=>o.id==='S1').cv_authors=null;
    assert.throws(()=>derivePublic(policy,f.texts,f.texts),/PUBLIC_CITATION_CLEARANCE/);
  } finally {f.clean();}
});

test('missing pagination needs the explicit online stage and cannot hide partial metadata',()=>{
  const f=onlineFixture();
  try {
    for(const stage of [undefined,null,'accepted','online_first','published_online_pending']) {
      const texts=changeRecord(f.texts,r=>{r.publication_stage=stage;});
      assert.throws(()=>derivePublic(f.data,texts,texts),/CITATION_METADATA/,String(stage));
    }
    for(const [field,value] of [['volume','20'],['issue','1'],['pages_or_article_number','1-10'],['volume',''],['pages_or_article_number',7]]) {
      const texts=changeRecord(f.texts,r=>{r[field]=value;});
      assert.throws(()=>derivePublic(f.data,texts,texts),/CITATION_METADATA/,field+': '+value);
    }
  } finally {f.clean();}
});

test('paginated publications retain their formatting and required metadata',()=>{
  const f=onlineFixture();
  try {
    for(const stage of [undefined,'published_online']) {
      const texts=changeRecord(f.texts,r=>{Object.assign(r,{publication_stage:stage,volume:'20',issue:'2',pages_or_article_number:'1-10'});});
      const result=derivePublic(f.data,texts,texts);
      assert.equal(result.outputs.find(o=>o.id==='S1').venue,'Synthetic Journal 20(2), 1–10.');
      for(const output of f.data.outputs.filter(o=>o.status==='PUBLISHED'&&o.id!=='S1'))
        assert.deepEqual(result.outputs.find(o=>o.id===output.id),output);
      for(const field of ['volume','pages_or_article_number']) {
        const incomplete=changeRecord(texts,r=>{r[field]=null;});
        assert.throws(()=>derivePublic(f.data,incomplete,incomplete),/CITATION_METADATA/);
      }
    }
  } finally {f.clean();}
});

test('online-first handling preserves editorial source and contribution review gates',()=>{
  const f=onlineFixture();
  try {
    const changedContribution=changeRecord(f.texts,r=>{r.contribution=['Changed personal responsibility'];});
    assert.throws(()=>derivePublic(f.data,changedContribution,f.texts),/CONTRIBUTION_EDITORIAL/);
    const changedPublication={...f.texts,PUB:f.texts.PUB+'\nChanged editorial note.\n'};
    assert.throws(()=>derivePublic(f.data,changedPublication,f.texts),/EDITORIAL_PUBLICATION_LIST/);
  } finally {f.clean();}
});
