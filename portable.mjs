import {readFileSync,writeFileSync} from 'node:fs'
const read=f=>readFileSync('dist/'+f,'utf8')
const icon='data:image/png;base64,'+readFileSync('dist/192.png').toString('base64')
let js=''
const html=read('index.html').replace(/<script[^>]+src="([^"]+)"><\/script>/,(_,src)=>{js=read(src);return ''}).replace(/<link rel="stylesheet"[^>]+href="([^"]+)">/,(_,src)=>'<style>'+read(src)+'</style>').replace(/<link rel="(manifest|apple-touch-icon)"[^>]+>/g,'').replace('</body>',()=>'<script type="module">'+js.replaceAll('</script','<\\/script')+'</script></body>').replaceAll('./192.png',icon)
writeFileSync('Apex.html',html)
