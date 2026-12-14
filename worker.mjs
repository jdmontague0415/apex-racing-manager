import {readdirSync,writeFileSync,readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
const files=readdirSync('dist',{recursive:true,withFileTypes:true}).filter(x=>x.isFile()&&x.name!=='sw.js').map(x=>(x.parentPath+'/'+x.name).replaceAll('\\','/').split('dist/').pop())
const hash=createHash('sha256')
files.forEach(f=>hash.update(readFileSync('dist/'+f)))
writeFileSync('dist/sw.js',`
const prefix='apex:'+self.registration.scope+':',key=prefix+'${hash.digest('hex').slice(0,16)}'
self.oninstall=e=>e.waitUntil(caches.open(key).then(c=>c.addAll(${JSON.stringify(files)})))
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==key).map(k=>caches.delete(k)))).then(()=>clients.claim()))
self.onfetch=e=>{
 if(e.request.method==='GET'&&e.request.url.startsWith(self.registration.scope))
 e.respondWith(caches.open(key).then(c=>c.match(e.request.mode==='navigate'?'index.html':e.request,{ignoreVary:true})).then(r=>r||fetch(e.request)))
}`)

