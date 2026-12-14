export const leagues=['Regional','Club','National','Continental','International','World Championship']
export const sponsors=['Summit Oil','Vector','Orion','Helix','Strata','Meridian']
export const points=[25,18,15,12,10,8,6,4,2,1], prizes=[250,200,160,130,110,90,75,60,50,40]
export const rivals=[
['A. Morgan','Volt Racing','#ffd333'],['J. Hayes','Nova GP','#ed3b48'],['R. Bennett','Atlas Sport','#00d7bf'],['M. Carter','Violet Works','#b98aff'],['S. Park','Polar Motorsport','#fafafa'],['L. Rossi','Coral GP','#ff87be'],['T. Silva','Forest Autosport','#7ed83a'],['K. Tan','Ion Racing','#41caff'],['D. Cruz','Copperline','#ff862e']]
export const parts=['Overtaking','Slipstream','Engine','Transmission','Aerodynamics','Brakes','Driver training','Reliability','Sponsorship','Bleachers','Merchandise','Marketing','Hospitality','Team headquarters']
export const effects=['Pass chance','Draft boost','Top speed','Acceleration','Curve speed','Brake force','Consistency','Fault resistance','Contract bonus','Seats','Sales per fan','Fan growth','VIP revenue','All revenue']
export const base=[40,55,100,90,120,80,150,100,25,30,250,500,1500,5000]
export const fansNeeded=[0,0,110,120,130,140,160,180,0,0,200,300,500,800]
export const growth=base.map((_,i)=>i<8?1.2:1.24)
export const cap=(i:number,l:number)=>i<8?25+l*8:45+l*4
export function effect(i:number,n:number){
 return i<8?[.55,.12,.62,.9,.62,1,.8,.95][i]*(1-Math.exp(-n/32)):
 [n*.18,50+n*35,n*.002,n*.08,n*.12,n*.05][i-8]
}
export const names=['Red Rock Speedway','Desert Ridge Raceway','Pine Valley Circuit','Harbor Street Circuit','Alpine Motorsport Park','Grand Meridian Circuit','Coral Bay Circuit','Neon Quay Circuit','Copper Mesa Park']
export const character=['Oval','Long straights','Flowing bends','Street course','High speed','Mixed sectors','Coastal sweepers','Night streets','Desert switchbacks']
const paths=[
[[400,78],[591,78],[685,113],[722,210],[685,307],[591,342],[400,342],[209,342],[115,307],[78,210],[115,113],[209,78]],
[[400,75],[675,75],[720,150],[657,336],[460,290],[127,348],[78,254],[124,80]],
[[400,78],[653,80],[714,232],[591,340],[435,204],[253,338],[80,286],[118,130],[240,160]],
[[400,76],[705,76],[710,190],[527,190],[513,341],[91,335],[90,210],[300,204],[308,80]],
[[400,90],[655,70],[710,280],[588,336],[340,256],[135,335],[80,187],[192,75]],
[[400,75],[630,75],[719,180],[615,320],[484,312],[493,189],[309,204],[236,339],[78,277],[125,83]],
[[400,80],[658,80],[724,156],[636,302],[509,343],[388,308],[295,190],[182,322],[79,298],[102,110],[238,76]],
[[400,73],[694,73],[703,320],[567,329],[570,194],[399,195],[381,329],[102,332],[78,212],[222,191],[228,78]],
[[400,84],[585,78],[720,169],[679,326],[586,274],[477,329],[351,236],[216,330],[79,247],[168,84],[283,149]]]
// Sample a periodic Catmull-Rom spline, then re-index by arc length.
export const tracks=paths.map((path,id)=>{
 let raw:number[][]=[],sum=0
 for(let j=0;j<=path.length*100;j++){
  const k=Math.floor(j/100),t=j/100-k
  const xy=[0,1].map(axis=>{
   const [a,b,c,d]=[-1,0,1,2].map(i=>path[(k+i+path.length)%path.length][axis])
   return b+.5*t*(c-a+t*(2*a-5*b+4*c-d+t*(3*b-3*c+d-a)))
  })
  if(j)sum+=Math.hypot(xy[0]-raw[j-1][0],xy[1]-raw[j-1][1])
  raw.push([...xy,sum])
 }
 let k=1
 const p=Array.from({length:1024},(_,i)=>{
  const s=sum*i/1024
  while(raw[k][2]<s)k++
  const a=raw[k-1],b=raw[k]
  return [0,1].map(j=>a[j]+(b[j]-a[j])*(s-a[2])/(b[2]-a[2]))
 })
 const angle=p.map((_,i)=>Math.atan2(p[(i+4)%1024][1]-p[(i+1020)%1024][1],p[(i+4)%1024][0]-p[(i+1020)%1024][0]))
 const curve=angle.map((_,i)=>Math.min(1,Math.abs(Math.sin(angle[(i+13)%1024]-angle[(i+1011)%1024]))*1.7))
 return {p,angle,curve,width:id===3?38:46,length:[1000,1160,1060,950,1240,1130,1080,980,1060][id],laps:4}
})




// Each hire is a permanent contract. Promotions require department investment.
export const staff=[
 {name:'Race engineer',bonus:'Acceleration',pct:4,fee:150},
 {name:'Commercial lead',bonus:'Sponsor income',pct:12,fee:250},
 {name:'Driver coach',bonus:'Passing chance',pct:6,fee:450},
 {name:'Fan coordinator',bonus:'Fans per race',pct:15,fee:600},
 {name:'Aero specialist',bonus:'Corner speed',pct:1.5,fee:1800},
 {name:'Sales director',bonus:'Tickets & merchandise',pct:20,fee:2400}
]
