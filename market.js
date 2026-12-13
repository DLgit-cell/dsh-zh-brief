import { summary, prefix } from './brief.js';

// Both market views use the catalog first. The installed view falls back to
// descriptions[name]. User notes take precedence and are not read or changed.
export function localizeMarket(data, route, known) {
  if (route === 'registry' && Array.isArray(data?.registry?.plugins)) {
    for (const entry of data.registry.plugins) {
      if (!entry || typeof entry.name !== 'string') continue;
      const d = entry.description;
      const meta = d && typeof d === 'object' && !Array.isArray(d) ? d : {en:typeof d === 'string' ? d : ''};
      const id = typeof entry.npm === 'string' && entry.npm || entry.name;
      const brief = summary(id, meta, known, entry.name, !!entry.source);
      if (!brief) continue;
      const en = typeof meta.en === 'string' ? meta.en : '';
      const zh = meta.zh || meta['zh-CN'] || meta['zh-Hans'] || en;
      entry.description = {...meta, zh:prefix(brief,zh), en:prefix(brief,en || zh)};
      if (entry.npm && !entry.source && known.size < 20000) known.set(id,brief);
    }
    return true;
  }
  if (route === 'installed' && data?.installed && typeof data.installed === 'object' && !Array.isArray(data.installed)) {
    const out = Object.assign(Object.create(null),data.descriptions);
    for (const name of Object.keys(data.installed)) {
      const brief = summary(name,out[name],known);
      if (brief) out[name] = prefix(brief,out[name]);
    }
    data.descriptions = out;
    return true;
  }
  return false;
}

export function attachMarket(win, baseURI, loadIndex) {
  const base = new URL(baseURI);
  const routes = new Map(['registry','installed'].map(key=>[new URL('dsh-market/'+key,base).href.split('?')[0],key]));
  const known = new Map();
  let indexReady;
  async function seedIndex() {
    try {
      for (const [name,brief] of await loadIndex()) if(active && !known.has(name)) known.set(name,brief);
    } catch { /* Catalog language and hand-written entries still work. */ }
  }
  let active = true;
  const original = win.fetch;
  if (typeof original !== 'function') return () => {};
  function localizedFetch(input, init) {
    const pending = Reflect.apply(original, this, arguments);
    if (!active) return pending;
    let route;
    try {
      if (String(init?.method ?? input?.method ?? 'GET').toUpperCase() !== 'GET') return pending;
      const path = input?.url ?? input?.href ?? input;
      if (typeof path !== 'string' || !path.includes('dsh-market/')) return pending;
      const url = new URL(path,base);
      url.search = ''; url.hash = '';
      route = routes.get(url.href);
    } catch { return pending; }
    if (!route) return pending;
    return pending.then(async response=>{
      if (!active || response.status!==200 || response.redirected || !response.body) return response;
      // Leave the original readable on malformed, oversized or slow responses.
      let reader, timer;
      try {
        const limit = 32 * 1024 * 1024;
        if (Number(response.headers.get('content-length')) > limit) return response;
        reader = response.clone().body.getReader();
        const deadline = new Promise((_,reject)=>{ timer=setTimeout(()=>reject(new Error('catalog timeout')),8000); });
        const decoder = new TextDecoder();
        let text='', size=0;
        while(active) {
          const {value,done}=await Promise.race([reader.read(),deadline]);
          if (done) break;
          size+=value.byteLength;
          if (size>limit) return response;
          text+=decoder.decode(value,{stream:true});
        }
        if (!active) return response;
        const data=JSON.parse(text+decoder.decode());
        if (route==='installed' && loadIndex) await (indexReady ??= seedIndex());
        if (!active) return response;
        if (!localizeMarket(data,route,known)) return response;
        const headers=new Headers(response.headers);
        for (const key of ['content-encoding','content-length','etag','content-md5','digest']) headers.delete(key);
        const next=new Response(JSON.stringify(data),{headers,status:200,statusText:response.statusText});
        void response.body.cancel().catch(()=>{});
        return next;
      } catch { return response; }
      finally { clearTimeout(timer); void reader?.cancel().catch(()=>{}); }
    });
  }
  win.fetch = localizedFetch;
  return () => {active=false; known.clear(); if(win.fetch===localizedFetch) win.fetch=original;};
}
