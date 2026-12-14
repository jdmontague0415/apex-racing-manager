import {createServer,preview} from 'vite'
import {createRequire} from 'module'
const dev=await createServer({server:{port:5186,host:'127.0.0.1'}})
await dev.listen()
const prod=await preview({base:'/apex-racing-manager/',preview:{port:4186,host:'127.0.0.1'}})
createRequire(import.meta.url)('./smoke.cjs')

