'use client'
import {useEffect,useState,useRef} from 'react'
import Link from 'next/link'
import {Arrow} from './brand'
const questions=[
 ['cafe','Café owner','What if I spend money and hate my new website?','See it before you spend.','Get a personalized homepage concept free. Shape the design with us before committing to development.','Get my free demo','/demo'],
 ['shop','Retailer','How do I sell beyond my neighbourhood?','Take your store online.','Let shoppers browse, pay and track orders from their phones.','Explore e-commerce','/services/ecommerce'],
 ['food','Distributor','Why am I still copying every order into a spreadsheet?','Put busywork on autopilot.','Connect orders, stock and invoices so your team enters the details once.','Explore automation','/services/ai-automation'],
 ['team','Studio owner','Will customers find us when we go live?','Launch with a campaign.','Completed website projects include a Meta ad creative and a promotional Reel.','See the offer','#offer'],
 ['busy','Founder','Do I really need three different teams?','One team. One CodeOren.','Plan, design, build and test with the same people from the first call to launch.','Meet the studio','/about'],
 ['test','Product lead','What if checkout breaks on launch day?','Test the tricky moments.','See how a second tap, a slow connection or a missed field can change the outcome.','Try the QA lab','#qa']
]
const steps=[
 ['cafe','Discover','','Make the idea visible.','Start with the questions your customers ask before they buy.','Plan a project','/planner'],
 ['web','Design','','See your business online.','Review a homepage concept with your own name, services and priorities.','Get my free demo','/demo'],
 ['test','Build','','Make every click count.','We build the experience and test the details across devices.','Explore services','/services'],
 ['pour','Launch','','Give the world a reason to look.','Introduce your new site with creative work made for social feeds.','See the launch kit','#offer']
]
export default function Sequence({story=false}:{story?:boolean}){
 const list=story?steps:questions
 const [i,set]=useState(0),[paused,pause]=useState(false),[hover,over]=useState(false)
 const root=useRef<HTMLElement>(null),start=useRef(0)
 useEffect(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)pause(true)},[])
 useEffect(()=>{if(paused||hover)return
 const timer=setInterval(()=>{const r=root.current?.getBoundingClientRect();if(r&&r.top<innerHeight*.85&&r.bottom>100&&!document.hidden)set(v=>(v+1)%list.length)},story?4400:6500)
 return ()=>clearInterval(timer)},[paused,hover,list.length,i,story])
 const [pic,role,q,title,body,label,url]=list[i]
 const move=(n:number)=>set((i+n+list.length)%list.length)
 return <section id={story?"impact":"questions"} ref={root} data-tone={story?'light':'dark'} className={'sequence '+(story?'impact light':'dark')} aria-label={story?'Project stages':'Business questions'} onMouseEnter={()=>over(true)} onMouseLeave={()=>over(false)} onKeyDown={e=>{if(e.key==='ArrowRight')move(1);if(e.key==='ArrowLeft')move(-1)}}>
 <div className="wrap"><div className="seqhead"><h2>{story?<>From idea to <em>impact.</em></>:<>Big questions.<br/><em>One CodeOren.</em></>}</h2>{!story&&<Link href="/benefits">Why CodeOren ↗</Link>}</div>
 <div className="pair" onTouchStart={e=>start.current=e.touches[0].clientX} onTouchEnd={e=>{const d=start.current-e.changedTouches[0].clientX;if(Math.abs(d)>55)move(Math.sign(d))}}>
 <div key={pic} className="scene" style={{backgroundImage:'url(/stories/'+pic+'.webp)'}}>{q&&<div><small>{role}</small><blockquote>“{q}”</blockquote></div>}</div>
 <div className="answer" key={title} aria-live={paused?'polite':'off'}><small>{story?role:'The CodeOren solution'}</small><h3>{title}</h3><p>{body}</p><Link className="pill31" href={url}>{label}<Arrow diagonal/></Link></div></div>
 <div className="deck">{list.map(([photo,name],n)=><button type="button" key={name} aria-label={name} aria-pressed={n===i} onClick={()=>{set(n);pause(true)}} style={story?{}:{backgroundImage:'url(/stories/'+photo+'.webp)'}}>{story&&name}</button>)}
 <div><button onClick={()=>move(-1)} aria-label="Previous slide">←</button><button onClick={()=>move(1)} aria-label="Next slide">→</button><button onClick={()=>pause(!paused)}>{paused?'Play':'Pause'} scroll</button></div></div></div></section>
}
