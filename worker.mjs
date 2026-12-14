import {readdirSync,writeFileSync,readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
const files=readdirSync('dist',{recursive:true,withFileTypes:true}).filter(x=>x.isFile()&&x.name!=='sw.js').map(x=>(x.parentPath+'/'+x.name).replaceAll('\\','/').split('dist/').pop())
const hash=createHash('sha256').update('atomic-shell-v1')
files.forEach(f=>hash.update(readFileSync('dist/'+f)))
// Bundle the exact HTML that references this build's hashed assets.
writeFileSync('dist/sw.js',`
const prefix='apex:'+self.registration.scope+':',key=prefix+'${hash.digest('hex').slice(0,16)}'
const assets=${JSON.stringify(files.filter(f=>f!=='index.html'))}
self.oninstall=e=>e.waitUntil((async()=>{
 const c=await caches.open(key)
 await c.addAll(assets.map(f=>new Request(new URL(f,self.registration.scope),{cache:'reload'})))
 await c.put('index.html',new Response(${JSON.stringify(readFileSync('dist/index.html','utf8'))},{headers:{'Content-Type':'text/html; charset=utf-8'}}))
 await self.skipWaiting()
})())
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==key).map(k=>caches.delete(k)))).then(()=>clients.claim()))
self.onfetch=e=>{
 if(e.request.method==='GET'&&e.request.url.startsWith(self.registration.scope))
 e.respondWith(caches.open(key).then(c=>c.match(e.request.mode==='navigate'?'index.html':e.request,{ignoreVary:true})).then(r=>r||fetch(e.request)))
}`)

