import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { summary, prefix } from './brief.js';
import { attachMarket, localizeMarket } from './market.js';
import { apply, localizeBundle } from './index.js';
const url = file=>new URL(file,import.meta.url);
const base='https://example.org/app/';
const path='/app/dsh-market/';
const packet = {page:0,pages:2,snapshot:'abc',registry:{plugins:[{name:'alpha',npm:'alpha',description:{en:'Search for a command.',zh:'在对话窗口中搜索命令。支持模糊匹配。'}},{name:'dsh-progress-rules',description:{en:'Provide progress updates.'}}]}};
test('bundle metadata and compressed index',()=>{
  const p=JSON.parse(readFileSync(url('package.json')));
  assert.equal(p.name,'@local/dsh-zh-brief');
  for(const file of [...Object.values(p.exports),p.dsh.bundle.patch,...p.files]) assert.ok(file.includes('*')||existsSync(url(file)),file);
  for(const lang of ['zh','en']) assert.ok(JSON.parse(readFileSync(url('locale/'+lang+'.json'))).meta.description);
  assert.ok(new Map(JSON.parse(gunzipSync(readFileSync(url('catalog.json.gz'))))).size>10000);
});
test('language selection, conservative fallback and idempotence',()=>{
  assert.match(summary('x','A text-to-speech engine'),/朗读/);
  assert.equal(summary('x','Does not provide text-to-speech'),'');
  assert.equal(summary('x','Unidentified extension'),'');
  assert.equal(summary('x',{en:'hello',zh:'在左侧栏整理历史会话。支持快捷搜索。'}),'在左侧栏整理历史会话');
  assert.equal(prefix('整理历史会话','整理历史会话。'),'整理历史会话。');
  const cn='一款用于整理会话的插件。';
  assert.equal(prefix(summary('abc',cn),cn),cn);
  const s=prefix('整理历史会话','History manager');
  assert.equal(prefix('整理历史会话',s),s);
  assert.equal(summary('x','',new Map([['x','搜索文件']]),null,true),'');
});
test('cold start: installed tab comes first, no catalog request required',async()=>{
  const net={fetch:async()=>Response.json({installed:{abc:'1'},descriptions:{abc:'Look at a graph'}})};
  let calls=0;
  const off=attachMarket(net,base,async()=>{calls++;return [['abc','查看关系图']];});
  for(let i=0;i<2;i++) assert.equal((await (await net.fetch(path+'installed')).json()).descriptions.abc,'查看关系图。  ·  Look at a graph');
  assert.equal(calls,1);off();
});
test('market paged reader, original text, notes, local fallback and removal',async()=>{
  const installed={installed:{alpha:'1', 'dsh-progress-rules':'1',other:'2'},descriptions:{alpha:'Search for a command.',other:'Mystery'},notes:{alpha:'用户备注'},disabled:['alpha']};
  const net={fetch:async (u)=>Response.json(u.includes('installed')?installed:packet)};
  const fn=net.fetch;
  const off=attachMarket(net,base);
  const res=await net.fetch(path+'registry?page=0');
  const out=JSON.parse(new TextDecoder().decode(await res.arrayBuffer()));
  assert.equal(out.pages,2);assert.equal(out.snapshot,'abc');
  assert.equal(out.registry.plugins[0].description.en,'在对话窗口中搜索命令。  ·  Search for a command.');
  assert.match(out.registry.plugins[1].description.zh,/汇报/);
  const current=await (await net.fetch(path+'installed')).json();
  assert.deepEqual(current.notes,installed.notes);assert.deepEqual(current.disabled,installed.disabled);
  assert.equal(current.descriptions.other,'Mystery');assert.match(current.descriptions.alpha,/搜索命令/);
  assert.match(current.descriptions['dsh-progress-rules'],/汇报/);
  off(); assert.equal(net.fetch,fn);
});
test('unrelated, cross-origin, POST, failed or malformed replies are untouched',async()=>{
  for(const [u,method,status] of [['/app/status','GET',200],['https://elsewhere.local'+path+'registry','GET',200],[path+'installed','POST',200],[path+'registry','GET',409],[path+'installed','GET',200]]) {
    const res=new Response('not json',{status});const net={fetch:async()=>res};
    const off=attachMarket(net,base);assert.equal(await net.fetch(u,{method}),res);assert.equal(await res.text(),'not json');off();
  }
});
test('installed bundle, row metadata, icon, status, other plugins, and cleanup',async()=>{
  const item={installed:true,name:'dsh-progress-rules',meta:{icon:'data:',description:{en:'Progress',zh:'Progress'}},rows:[{moduleName:'dsh-progress-rules'}],enabled:false};
  const prev=structuredClone(item);
  const service=Object.create({listing(){return [item];},async listBundles(){return this.listing();}});
  let off;apply({pluginManager:service,effect:fn=>{off=fn();}});
  const [out]=await service.listBundles();
  assert.equal(out.meta.icon,'data:');assert.match(out.meta.description.zh,/汇报.*Progress/);
  assert.match(out.rows[0].meta.description.en,/汇报/);assert.equal(out.enabled,false);
  assert.deepEqual(item,prev);off();assert.equal((await service.listBundles())[0],item);
  assert.equal(Object.hasOwn(service,'listing'),false);
  const official={...item,official:true};assert.equal(localizeBundle(official),official);
  const cached=localizeBundle({name:'dsh-quote-sidechat',installed:true,description:'Quote'});
  assert.match(cached.description,/[一-龥]/);
});
test('isolated public catalog benchmark and fallback coverage',{skip:!process.env.BRIEF_CATALOG},()=>{
  const rows=JSON.parse(readFileSync(process.env.BRIEF_CATALOG));
  const plugins=rows.map(({name,npm,zh,en})=>({name,npm,description:{zh,en}}));
  const data={registry:{plugins}};
  const t=performance.now();localizeMarket(data,'registry',new Map());
  const missing=plugins.filter(x=>!/[一-龥]/.test(x.description.en.slice(0,55)));
  console.log('Chinese leads:',plugins.length-missing.length,'/',plugins.length,'ms',Math.round(performance.now()-t),missing.slice(0,6).map(x=>x.name));
  assert.equal(missing.length,0);
  assert.ok(plugins.every((p,i)=>!rows[i].en||/[一-龥]/.test(rows[i].en)||p.description.en.includes(rows[i].en.trim())));
});
