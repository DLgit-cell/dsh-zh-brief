import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { summary, prefix } from './brief.js';

export const inject = ['pluginManager'];
let lookup;
function dictionary() {
  if (!lookup) {
    try {
      const data=gunzipSync(readFileSync(new URL('./catalog.json.gz',import.meta.url)),{maxOutputLength:8*1024*1024});
      lookup=new Map(JSON.parse(data.toString('utf8')));
    } catch { lookup = new Map(); }
  }
  return lookup;
}
export function localizeBundle(bundle) {
  if (!bundle?.installed || bundle.official || typeof bundle.name!=='string' || bundle.name==='@local/dsh-zh-brief') return bundle;
  const old=bundle.meta?.description;
  const localized=old && typeof old==='object' ? old : {};
  const en=localized.en || (typeof old==='string' ? old : bundle.description) || '';
  const zh=localized['zh-CN'] || localized.zh || localized['zh-Hans'] || en;
  const brief=summary(bundle.name,{zh,en},dictionary());
  if (!brief) return bundle;
  const desc={...localized,en:prefix(brief,en),zh:prefix(brief,zh)};
  for(const key of Object.keys(localized)) if(key!=='en' && key!=='zh') desc[key]=prefix(brief,localized[key]);
  const result={...bundle,description:prefix(brief,bundle.description),meta:{...bundle.meta,description:desc}};
  if(Array.isArray(bundle.rows)) result.rows=bundle.rows.map(row=>row.moduleName!==bundle.name ? row : {...row,meta:{...row.meta,description:desc}});
  return result;
}

// DSH 0.3's listBundles() delegates to listing(). Decorate returned copies, not
// cached metadata, Remote descriptors, package files, or the install pipeline.
export function apply(ctx) {
  ctx.effect(()=>{
    const target=ctx.pluginManager;
    const key=typeof target.listing==='function' ? 'listing' : 'listBundles';
    const own=Object.getOwnPropertyDescriptor(target,key);
    const original=target[key];
    let active=true;
    function decorate(rows) {
      if (!active || !Array.isArray(rows)) return rows;
      return rows.map(row=>{try{return localizeBundle(row);}catch{return row;}});
    }
    function withBriefs(...args) {
      const rows=Reflect.apply(original,this,args);
      return typeof rows?.then==='function' ? rows.then(decorate) : decorate(rows);
    }
    if(typeof original!=='function' || (own && !own.configurable)) return ()=>{};
    Object.defineProperty(target,key,{configurable:true,writable:true,value:withBriefs});
    return ()=>{
      active=false;
      if (Object.getOwnPropertyDescriptor(target,key)?.value !== withBriefs) return;
      if (own) Object.defineProperty(target,key,own); else Reflect.deleteProperty(target,key);
    };
  });
}
