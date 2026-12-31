'use client'
import {useEffect,useRef,useState} from 'react'
import Link from 'next/link'
import {Arrow} from './brand'

export default function Horizon(){
 const ref=useRef<HTMLVideoElement>(null)
 const [playing,setPlaying]=useState(false)
 useEffect(()=>{
 const v=ref.current!, hero=v.parentElement!, media=matchMedia('(prefers-reduced-motion: reduce)')
 let manual=false
 function sync(){
  const showing=hero.getBoundingClientRect().bottom>0&&!document.hidden
  if(!showing||manual||media.matches)v.pause()
  else if(v.paused)v.play().catch(()=>{})
 }
 function scroll(){
  const p=Math.min(1,window.scrollY/hero.offsetHeight)
  hero.style.setProperty('--drift',String(media.matches?0:p))
  document.querySelector('header')?.classList.toggle('clear',p<.08)
 }
 function toggle(){manual=!v.paused;if(manual)v.pause();else v.play().catch(()=>{})}
 const control=hero.querySelector('button')!
 control.addEventListener('click',toggle)
 const observer=new IntersectionObserver(sync);observer.observe(hero)
 document.addEventListener('visibilitychange',sync)
 window.addEventListener('scroll',scroll,{passive:true})
 media.addEventListener('change',sync);sync();scroll()
 return ()=>{observer.disconnect();control.removeEventListener('click',toggle);window.removeEventListener('scroll',scroll);media.removeEventListener('change',sync);document.removeEventListener('visibilitychange',sync);document.querySelector('header')?.classList.remove('clear')}
 },[])
 return <section className="summit dark" data-tone="dark" aria-labelledby="summit-title">
 <video ref={ref} aria-hidden muted playsInline loop preload="metadata" poster="/film/horizon.webp" src="/film/horizon.mp4" onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)} onTimeUpdate={e=>e.currentTarget.parentElement?.style.setProperty('--time',String(e.currentTarget.currentTime/10))}/>
 <div className="wrap ascent">
 <div className="independent"><i/> Software design & development</div>
 <h1 id="summit-title">Built for<br/>what’s next<span>.</span></h1>
 <p>We design, build and test websites, apps and AI workflows for growing businesses.</p>
 <div className="paths"><Link href="/demo">Get a free demo <Arrow diagonal/></Link><a href="#selected">View work <Arrow/></a></div>
 </div>
 <div className="wrap filmbar"><a href="#questions"><Arrow/>Scroll to explore</a>
 <div><span>01 &nbsp; / &nbsp; Horizon</span><i/><button type="button" aria-label={playing?'Pause background video':'Play background video'}><svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden><path d={playing?'M3 2H6V14H3ZM10 2H13V14H10Z':'M3 1L15 8 3 15Z'}/></svg></button></div></div>
 </section>
}

