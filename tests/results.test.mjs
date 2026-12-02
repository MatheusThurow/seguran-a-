import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {Session,risks} from '../js/model.js';
import {aggregate} from '../functions/aggregate.js';
import {participation} from '../js/storage.js';

test('os sete sinais são preservados no envio e contados pelo painel',()=>{
 const session=new Session({now:()=>100,id:()=> 'teste'});
 session.quiz('pre',[0,0,0]);session.stage='store';
 for(const risk of risks){session.event(risk.key);session.event(risk.key)}
 session.decide('quit');session.quiz('post',[0,0,0]);
 const sent=participation(structuredClone(session.data));
 assert.equal(sent.events.filter(e=>risks.some(r=>r.key===e.name)).length,7);
 const nodes=new Map();const get=id=>{if(!nodes.has(id))nodes.set(id,{value:'',innerHTML:'',textContent:''});return nodes.get(id)};
 const context=vm.createContext({document:{getElementById:get},Date});
 const source=readFileSync(new URL('../js/results.js',import.meta.url),'utf8');
 const renderSource=source.slice(source.indexOf('const $='),source.indexOf('async function load()'));
 const date={toDate:()=>new Date('2026-10-08T15:00:00Z')};
 const publicGroup=events=>{
  const rows=Array.from({length:10},(_,i)=>({...sent,events:i<5?events:[],created_at:date}));
  const groups=aggregate(rows,'2026-11').get('2026-10').groups;
  assert.equal(groups.length,1);
  return groups.map(group=>({...group,month:'2026-10'}));
 };
 context.testRecords=publicGroup(sent.events);
 vm.runInContext(renderSource+'\nrecords=testRecords;render();',context);
 assert.equal((get('risks').innerHTML.match(/<strong>50%/g)||[]).length,7);
 assert.equal((get('risks').innerHTML.match(/5 de 10 participações/g)||[]).length,7);
 get('chart-type').value='pie';vm.runInContext('render();',context);
 assert.match(get('decisions').innerHTML,/conic-gradient/);
 assert.match(get('decisions').innerHTML,/100%/);
 assert.match(get('learning').innerHTML,/conic-gradient/);
 get('chart-type').value='bars';vm.runInContext('render();',context);
 assert.doesNotMatch(get('decisions').innerHTML,/conic-gradient/);
 context.testRecords=publicGroup([]);
 vm.runInContext('records=testRecords;render();',context);
 assert.match(get('risk-status').textContent,/0 de 10 participações/);
 assert.equal((get('risks').innerHTML.match(/<strong>0%/g)||[]).length,7);
});


test('tempo por etapa soma retornos, exclui aba oculta e chega ao envio final',()=>{
 let time=0,submitted;
 const session=new Session({now:()=>time,id:()=> 'teste',onEvent:(event,data)=>{if(event.name==='respondeu_quiz_final')submitted=participation(structuredClone(data))}});
 time=1000;session.changeStage('pre');session.quiz('pre',[0,0,0]);
 time=3000;session.changeStage('store');time=5000;session.visibility(false);
 time=15000;session.visibility(true);time=16000;session.changeStage('checkout');
 time=18000;session.changeStage('store');time=19000;session.changeStage('post');
 time=21000;session.quiz('post',[0,0,0]);
 const duration=stage=>submitted.events.find(e=>e.name==='tempo_etapa_'+stage)?.duration_ms;
 assert.equal(duration('welcome'),1000);assert.equal(duration('pre'),2000);
 assert.equal(duration('store'),4000);assert.equal(duration('checkout'),2000);
 assert.equal(duration('post'),2000);assert.equal(duration('ad'),undefined);
 assert.equal(submitted.events.filter(e=>e.name==='tempo_etapa_store').length,1);
});

test('publicação omite meses abertos e grupos pequenos sem divulgar dados individuais',()=>{
 const session=new Session({now:()=>0,id:()=> 'registro-privado'});
 session.event('faixa_etaria',{ageGroup:'60_plus'});
 session.quiz('pre',[0,0,0]);session.decide('quit');session.quiz('post',[0,0,0]);
 const record={...participation(session.data),created_at:{toDate:()=>new Date('2026-11-01T02:59:00Z')}};
 const rows=Array.from({length:5},()=>record);
 assert.equal(aggregate(rows,'2026-10').size,0);
 const [live]=aggregate([record],'2026-10',{includeCurrentMonth:true,minimumGroupSize:1}).get('2026-10').groups;
 assert.equal(live.count,1);
 assert.deepEqual(aggregate(rows.slice(1),'2026-11').get('2026-10').groups,[]);
 const [group]=aggregate(rows,'2026-11').get('2026-10').groups;
 assert.equal(group.age,'60_plus');
 assert.equal(group.count,5);
 assert.equal(group.quit,5);
 assert.doesNotMatch(JSON.stringify(group),/registro-privado|events|answers|created_at/);
});
