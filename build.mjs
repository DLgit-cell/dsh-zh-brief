import { readFileSync, writeFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { summary } from './brief.js';
const file=name=>new URL(name,import.meta.url);
const inline=name=>readFileSync(file(name),'utf8').replace(/^import .*;$/gm,'').replace(/^export /gm,'');
if (process.argv[2]) {
  const rows=JSON.parse(readFileSync(process.argv[2],'utf8'));
  const index=new Map(), aliases=new Map(), seen=new Set();
  let count=0, cut=0;
  for(const {name,npm,zh} of rows) {
    const brief=summary(npm||name,zh,undefined,name);
    if (!brief) continue;
    count++; if(brief.endsWith('…')) cut++;
    if(npm) index.set(npm,brief);
    if(seen.has(name)) aliases.delete(name); else aliases.set(name,brief);
    seen.add(name);
  }
  for(const [name,value] of aliases) if(!index.has(name)) index.set(name,value);
  const gz=gzipSync(JSON.stringify([...index]),{level:9});
  writeFileSync(file('catalog.json.gz'),gz);
  console.log({rows:rows.length,count,cut,index:index.size,bytes:gz.length});
}
const compressed=readFileSync(file('catalog.json.gz')).toString('base64');
writeFileSync(file('client.js'),`// Generated with build.mjs. Edit brief.js or market.js instead.
window.__ModuleLoader__.load({id:'@local/dsh-zh-brief',factory(){
'use strict';
${inline('brief.js')}
${inline('market.js')}
async function loadIndex() {
  const bytes=Uint8Array.from(atob('${compressed}'),c=>c.charCodeAt(0));
  return new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).json();
}
return {apply(ctx){ctx.effect(()=>attachMarket(window,document.baseURI,loadIndex));}};
}});\n`);
