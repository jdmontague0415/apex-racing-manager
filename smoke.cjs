const {chromium}=require('playwright'),assert=require('node:assert')
;(async()=>{
 const b=await chromium.launch({channel:'chrome',headless:true})
 try{
 for(let url of ['http://127.0.0.1:5186/','http://127.0.0.1:4186/apex-racing-manager/',...(process.argv[2]?[require('url').pathToFileURL(process.argv[2]).href]:[])]){
 const p=await b.newPage(),errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(0,150))})
 await p.goto(url);p.setDefaultTimeout(10000)
 await p.waitForSelector('canvas')
 for(let width of [375,390,430,1280]){
 await p.setViewportSize({width,height:850})
 for(let name of ['Garage','Business','League','Settings','Race']){
 await p.getByRole('button',{name,exact:true}).last().click()
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),name+width)
 }
 if(width===375||width===1280)await p.screenshot({path:'view'+width+'.png'})
 }
 await p.locator('.tour').click()
 assert.equal(await p.locator('.event').count(),8)
 assert.equal(new Set(await p.locator('.event polygon').evaluateAll(nodes=>nodes.map(n=>n.getAttribute('points')))).size,8)
 await p.getByRole('button',{name:'Race',exact:true}).click()
 await p.locator('article button').first().click()
 await p.reload();await p.getByText('Lv 1',{exact:true}).waitFor()
 await p.getByLabel('Pause',{exact:true}).click()
 await p.getByLabel('2× speed').click()
 await p.getByRole('button',{name:'Team',exact:true}).click()
 await p.getByText('Race engineer',{exact:true}).waitFor()
 assert.equal(await p.getByText('Attack',{exact:true}).count(),0)
 await p.locator('.staff article button').first().click({timeout:15000})
 await p.reload()
 await p.getByRole('button',{name:'Team',exact:true}).click()
 await p.getByText('1 / 6 hired',{exact:true}).waitFor()
 await p.getByRole('button',{name:'Quick',exact:true}).click()
 if(url.includes('4186')){
 await require('./office-check.cjs')(b,url)
  const download=p.waitForEvent('download')
 await p.getByLabel('Settings').click()
 await p.getByText('Export JSON').click()
 const path=await (await download).path()
 p.on('dialog',d=>d.accept())
 await p.getByText('Reset game').click()
 await p.locator('article').first().getByText('Lv 0').waitFor()
 await p.getByLabel('Settings').click()
 await p.locator('input[type=file]').setInputFiles(path)
 await p.getByText('Lv 1',{exact:true}).waitFor()
 await p.getByLabel('Settings').click()
 await p.getByText(/Offline ready/).waitFor()
 await p.context().setOffline(true);await p.reload();await p.waitForSelector('canvas')
 await p.getByText('Lv 1',{exact:true}).waitFor()
 }
 assert.deepEqual(errors,[]);console.log('PASS',url);await p.close()
 }
 }finally{await b.close()}
})().then(()=>process.exit(0),e=>{console.error(e);process.exit(1)})

