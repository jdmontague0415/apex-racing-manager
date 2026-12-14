import React,{useState} from 'react'
import {prestige,type Game} from './engine.ts'
import {facilities,fee,projects,researchPrice,canResearch,canModel,modelCost,models,entryCost,canEnter,market,rating,driverName,invest,achievements,deals,stripes,banner,rpRate,type Action} from './management.ts'
import {leagues} from './data.ts'
type Props={g:Game,save:()=>void,notify:(s:string)=>void}
const usd=(n:number)=>'$'+n.toLocaleString('en-US')
const gp=(i:number)=>'GP-0'+(i+1)
const pads=[[325,57],[195,110],[450,106],[76,173],[324,175],[573,170],[202,238]]
function Campus({g,select,current}:{g:Game,select:(i:number)=>void,current:number}){
 return <svg viewBox="0 0 650 320" className="campus" aria-label="Team headquarters map">
 <defs><linearGradient id="terrain" x2="0" y2="1"><stop stopColor="#142843"/><stop offset="1" stopColor="#22645e"/></linearGradient>
 <pattern id="lots" width="124" height="64" patternUnits="userSpaceOnUse"><path d="M0 32L62 0L124 32L62 64Z" stroke="#a2efce26" fill="none"/></pattern></defs>
 <rect width="650" height="320" fill="url(#terrain)"/><rect width="650" height="320" fill="url(#lots)"/>
 <path d="M-40 184L322 0L690 184M-40 228L230 364M700 211L377 374M-40 40L526 334M65 342L670 26" stroke="#112337" strokeWidth="18" fill="none"/>
 <path d="M-40 184L322 0L690 184M-40 228L230 364M700 211L377 374M-40 40L526 334M65 342L670 26" stroke="#fff8" strokeDasharray="9 8" fill="none"/>
 {Array.from({length:32},(_,i)=><g key={i} transform={'translate('+(i%2?630-i*3:18+i*3)+' '+(28+(i*17)%94)+')'}><ellipse rx="9" ry="4" fill="#091f2e"/><path d="M-7 0L0 -22L7 0Z" fill="#329979"/><path d="M0 -22L7 0L0 3Z" fill="#15574f"/></g>)}
 {pads.map(([x,y],i)=>{
 const lv=g.buildings[i],h=lv?12+lv*6:0,accent=current===i?'#ffba4d':'#73dafa'
 return <g key={i} onClick={()=>select(i)} style={{cursor:'pointer'}} transform={'translate('+x+' '+(y+17)+')'}>
 <title>{facilities[i][0]}</title>
 <path d="M-61 0L0 -31L61 0L0 31Z" fill={current===i?'#567680':'#3b5666'} stroke={accent} strokeWidth={current===i?3:1} strokeDasharray={lv?'':'5 4'}/>
 {lv>0&&<><path d={`M-49 0v-${h}l49 24v${h}Z`} fill="#aec3d0"/><path d={`M0 24v-${h}l49 -24v${h}Z`} fill="#355779"/>
 {Array.from({length:lv},(_,j)=><path key={j} d={'M-47 '+(-6-j*6)+'l45 22m5 0l44 -22'} stroke="#153041" strokeWidth="4" strokeDasharray="6 2"/>)}
 <g transform={'translate(0 '+(-h)+')'}><path d="M-49 0L0 -24L49 0L0 24Z" fill="#edf5fa"/><path d="M-42 0L0 -20L42 0L0 20Z" fill={accent}/><path d="M-31 1L-4 -12L20 0L-7 13Z" fill="#244775"/><path d="M-22 -3l23 12m-14 -17l23 12" stroke="#84a3cb"/></g></>}
 <circle cy={-h} r="12" fill="#0d1d38" stroke={accent}/><text y={6-h} textAnchor="middle" fontSize="16" fontWeight="bold" fill="white">{i+1}</text>
 </g>})}
 <g transform="translate(449 258)"><path d="M-78 0L0 -39L78 0L0 39Z" fill="#243950"/><path d="M-65 -15v23L0 40V17Z" fill="#92afb9"/><path d="M65 -15v23L0 40V17Z" fill="#1761bb"/><path d="M-65 -15L0 -47L65 -15L0 17Z" fill="#fcfcff"/><text transform="matrix(1 -.48 1 .48 -22 -1)" fontWeight="900" fontSize="20" fill="#193969">APEX</text></g>
 </svg>
}
export function Showcar({g}:{g:Game}){
 const wing=34+g.model*4
 return <svg className="showcar" viewBox="0 0 560 178" aria-label={gp(g.model)+' team livery'}>
 <defs><linearGradient id="floor"><stop stopColor="#102039"/><stop offset="1" stopColor="#264266"/></linearGradient></defs>
 <rect width="560" height="178" fill="url(#floor)"/>
 <text x="26" y="152" fill="#ffffff09" fontSize="164" fontWeight="1000" fontStyle="italic">{gp(g.model)}</text>
 <g transform="translate(270 87)"><ellipse rx="215" ry="54" fill="#03091566" cy="8"/>
 {[-1,1].map(m=><g key={m} transform={'scale(1 '+m+')'}>
 <path d="M-146 55L-64 2H36L145 55L110 0H-125Z" fill="#071020" stroke="#8391a6"/>
 {[-143,133].map(x=><g key={x}><rect x={x-31} y="36" width="62" height="35" rx="8" fill="#070c15" stroke="#586679"/><path d={'M'+(x-28)+' 43h56m-56 20h56'} stroke="#3e4755" strokeWidth="2"/><path d={'M'+(x-25)+' 38h50'} stroke="#ffca4a" strokeWidth="2"/></g>)}
 <path d={`M-184 0L-69 -1L-96 ${wing}L26 ${wing}L59 15L176 8L176 0Z`} fill={g.color}/>
 <path d={`M-99 25L-71 ${wing-3}H23L42 24Z`} fill={g.trim}/>
 <path d="M168 0L158 52L172 64L199 59L212 12L211 0Z" fill={g.color} stroke="#111b2a"/>
 <path d="M190 4L179 56M199 6L189 56" stroke={g.trim} strokeWidth="4"/>
 </g>)}
 {g.model>=1&&<path d="M-115 -28L-65 -35M-115 28L-65 35" stroke={g.trim} strokeWidth="5"/>}
 {g.model>=2&&<path d="M-175 -42L-107 -29L-72 -33M-175 42L-107 29L-72 33" stroke={g.color} fill="none" strokeWidth="7"/>}
 {g.model>=3&&<path d="M55 -23L92 -32L115 -24L74 -13ZM55 23L92 32L115 24L74 13Z" fill={g.trim}/>}
 {g.model===4&&<path d="M157 -65L201 -70L216 -46M157 65L201 70L216 46" stroke="#efb74e" strokeWidth="6" fill="none"/>}
 <rect x="-197" y="-56" width="29" height="112" rx="3" fill={g.color} stroke={g.trim} strokeWidth="4"/>
 <path d="M-164 0L-98 -24H4L185 -10L201 0L185 10L4 24H-98Z" fill={g.color}/>
 <path d={['M-167 0H196','M-140 -17L-55 0L-140 17M45 -17L132 0L45 17','M-169 -8H189M-169 8H189'][g.stripe]} fill="none" stroke={g.trim} strokeWidth="7"/>
 <ellipse rx="37" ry="21" fill="#0c172a" stroke="#839cb4" strokeWidth="3"/><circle r="15" fill="#ffcc51"/><path d="M5 -14V14" stroke="#202b3a" strokeWidth="8"/>
 <rect x="-137" y="-11" width="94" height="22" rx="4" fill="#101b2c"/><text x="-90" y="5" textAnchor="middle" fill="white" fontSize="11" fontWeight="bold" textLength="82" lengthAdjust="spacingAndGlyphs">{banner(g).slice(0,15)}</text>
 <circle cx="83" r="14" fill="white"/><text x="83" y="6" textAnchor="middle" fontSize="17" fontWeight="bold">{g.number}</text></g></svg>
}
export function Office({g,save,notify}:Props){
 const [page,P]=useState(0),[chosen,C]=useState(4),[slot,S]=useState(0)
 const seat=g.entry&&slot?1:0
 function act(k:Action,i=0,s=0){
  if(invest(g,k,i,s)){save();notify(({build:'Facility upgraded',research:'Research complete',model:'New chassis in service',enter:'Second entry secured',sign:'Driver signed',sponsor:'Contract signed',paint:'Livery saved'})[k])}
 }
 const level=g.buildings[chosen]
 const cost=fee(g,chosen)
 const tabs=['Campus','Research','Chassis','Drivers','Sponsors','Museum']
 const seats=<div className="seg">{[0,1].map(i=><button key={i} disabled={!!i&&!g.entry} className={seat===i?'on':''} onClick={()=>S(i)}>Car {i+1}</button>)}</div>
 return <div className="office"><div className="row"><h1>Headquarters</h1><b className="rp">{Math.floor(g.rp).toLocaleString()} RP · +{rpRate(g).toFixed(2)}/s</b></div>
 <div className="tabs">{tabs.map((t,i)=><button key={t} aria-pressed={page===i} onClick={()=>P(i)}>{t}</button>)}</div>
 {page===0&&<><Campus g={g} select={C} current={chosen}/>
 <section className="focus"><div className="row"><h2>{facilities[chosen][0]}</h2><b>{level}/5</b></div>
 <p>{facilities[chosen][2]} per level</p><button disabled={level>=5||cost>g.cash} onClick={()=>act('build',chosen)}>{level>=5?'Fully built':(level?'Expand':'Build')+' · '+usd(cost)}</button></section>
 <div className="plots">{facilities.map(([name],i)=><button key={name} onClick={()=>C(i)} aria-pressed={chosen===i}><b>{i+1}</b>{name}<small>{g.buildings[i]}/5</small></button>)}</div>
 <p>Start with the engineering office to earn research points. Every race also earns at least 10 RP.</p></>}
 {page===1&&<><p>Follow each column down. Complete a row to unlock the next chassis. RP comes from engineers, races and achievements.</p>
 <div className="tree">{projects.map(([name,desc],i)=><section key={name} className={g.tech[i]?'built':''}><small>GP-0{Math.floor(i/3)+2}</small><strong>{name}</strong><p>{desc}</p><button disabled={!canResearch(g,i)} onClick={()=>act('research',i)}>{g.tech[i]?'✓ Done':i>=3&&!g.tech[i-3]?'↑ Locked':researchPrice(i)+' RP'}</button></section>)}</div>
 <button onClick={()=>P(2)}>View chassis →</button></>}
 {page===2&&<><Showcar g={g}/><section className="focus"><h2>{gp(g.model)} · {models[g.model]}</h2>
 <div className="seg">{stripes.map((s,i)=><button key={s} className={g.stripe===i?'on':''} onClick={()=>act('paint',i)}>{s}</button>)}</div>
 {(['color','trim'] as const).map(k=><label key={k}>{k==='color'?'Primary paint':'Accent paint'}<input type="color" value={g[k]} onChange={e=>{g[k]=e.target.value;save()}}/></label>)}</section>
 {models.map((name,i)=><section key={i}><div className="row"><strong>{gp(i)} · {name}</strong><b>{i<=g.model?i===g.model?'Active':'Retired':usd(modelCost[i-1])}</b></div>
 {i>g.model&&<><p>+1.2% base speed and grip, +2 performance levels. Complete {projects.slice(3*i-3,3*i).map(x=>x[0]).join(', ')}.</p>
 <button disabled={i!==g.model+1||!canModel(g)} onClick={()=>act('model')}>Develop {gp(i)}</button></>}</section>)}</>}
 {page===3&&<><section><div className="row"><h2>Driver market</h2>{seats}</div>
 <p>Signings take effect next season. Each driver earns experience from races. Ratings stop at potential. No recurring fees.</p>
 <b>{seat&&!g.dual?'New entry':driverName(g,9-seat)} · {rating(g,g.roster[seat],seat)} rating</b>
 {g.assigned[seat]!==g.roster[seat]&&<p>Next season · {market[g.assigned[seat]][0]}</p>}</section>
 {!g.entry?<section><h2>Second car</h2><p>Requires GP-02 and engine workshop level 2. Both cars share upgrades, earn prizes and score constructors’ points.</p><button disabled={!canEnter(g)} onClick={()=>act('enter')}>Enter second car · {usd(entryCost)}</button></section>:!g.dual&&<p>Car 2 joins next season. Sign its driver now or keep the academy driver.</p>}
 {market.map(([name,,max,price,trait],i)=><section key={i}><div className="row"><strong>{name} · {trait}</strong><b>{rating(g,i,seat)} / {max}</b></div>
 <progress value={rating(g,i,seat)} max={max}/><div className="row"><small>Rating / potential · {Math.floor(!i&&seat?g.reserveXP:g.xp[i])} XP</small>
 <button disabled={g.assigned[seat]!==g.roster[seat]||!!i&&g.assigned.includes(i)||g.assigned[seat]===i||g.cash<price} onClick={()=>act('sign',i,seat)}>{g.assigned[seat]===i?'Signed':i&&g.assigned.includes(i)?'Other car':'Sign · '+usd(price)}</button></div></section>)}</>}
 {page===4&&<><section><div className="row"><h2>Commercial deals</h2>{seats}</div><p>Eight finishes per contract. Base income scales with sponsor upgrades. Bonuses apply to the signed driver.</p>
 <b>{seat&&!g.dual?'Available next season':deals[g.deals[seat]][0]+' · '+g.terms[seat]+' races left'}</b>{g.payout>0&&<p>Last race bonus · {usd(g.payout)}</p>}</section>
 {deals.map(([name,fans,rate,bonus,goal,color],i)=>i>0&&<section key={name} style={{borderLeft:'6px solid '+color}}><div className="row"><h2>{name}</h2><b>+${rate}/s</b></div>
 <p>{usd(bonus)} per {goal}</p><button disabled={!!g.terms[seat]||g.fans<fans||!!seat&&!g.dual} onClick={()=>act('sponsor',i,seat)}>{g.deals[seat]===i?'Active':g.fans<fans?fans+' fans needed':'Sign for 8 races'}</button></section>)}</>}
 {page===5&&<><section><h2>Trophy room</h2><div className="trophies">{leagues.map((name,i)=><div key={i} className={g.cups[i]?'gold':''}><svg viewBox="0 0 60 60" width="44"><path fill="currentColor" d="M14 6h32q0 28-13 31v10h10v6H17v-6h10V37Q14 33 14 6"/><path d="M15 11H5Q5 28 21 28M45 11H55Q55 28 39 28" stroke="currentColor" strokeWidth="4" fill="none"/></svg><b>{g.cups[i]}</b><small>{name}</small></div>)}</div>{g.titles>g.cups.reduce((a,b)=>a+b,0)&&<p>Pre-v2 titles · {g.titles-g.cups.reduce((a,b)=>a+b,0)} (league unrecorded)</p>}<p>{g.wins} wins · {g.titles} driver titles · {g.teamTitles} constructors’ titles</p></section>
 <section><h2>Achievements · {g.medals.filter(Boolean).length}/10</h2><p>Each first unlock earns 15 RP.</p>{achievements.map((name,i)=><div className="line" key={i}>{name}<b>{g.medals[i]?'✓ Earned':'15 RP'}</b></div>)}</section>
 <section><h2>Prestige · {g.legacy}</h2><p>Win the World Championship to start a new career with another permanent 25% income bonus. Keep your team identity, paint, achievements and preferences. Cash, cars, hires, facilities, records, trophies and research reset. Export a backup in Settings first.</p>
 <button disabled={!g.world} onClick={()=>{if(confirm('Reset this career for a permanent income bonus? This clears racing progress and trophies.')&&prestige(g)){S(0);P(0);save();notify('New career started')}}}>Start new career · +25% income</button></section></>}
 </div>
}

