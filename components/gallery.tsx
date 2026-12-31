'use client'
import {useState} from 'react'
import {projects,brand} from '../lib/content'
import {ProjectVisual} from './experiences'
import {Arrow} from './brand'
import Link from 'next/link'
export default function Gallery(){
 const [current,select]=useState(0)
 const project=projects[current]
 return <section className="showcase light" data-tone="light" id="selected"><div className="wrap">
 <div className="indexrow"><div className="independent"><i/>Project index</div><Link href="/work">All work <Arrow diagonal/></Link></div>
 <h2>Selected work<span>.</span></h2>
 <div className="collection"><div className="contentsList">
 {projects.map((pr,i)=><button key={pr.slug} aria-pressed={current===i} onClick={()=>select(i)}><small>0{i+1}</small>{pr.name}<Arrow/></button>)}
 <p>{brand.attribution}</p></div>
 <Link key={project.slug} href={'/work/'+project.slug}><ProjectVisual project={project}/><div className="indexrow"><strong>{project.kind}</strong><span>See project <Arrow diagonal/></span></div></Link></div></div></section>
}
