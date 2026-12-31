'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { process as stages, projects, services } from '../lib/content';
import { Arrow, Mark } from './brand';
import { Button, Kicker } from './ui';

const sample = 'Morning Roast';

export function Offer() {
  const [name, setName] = useState('');
  const [reel, setReel] = useState(false);
  const clip=useRef<HTMLVideoElement>(null)
  useEffect(()=>{
   const video=clip.current!
   const observer=new IntersectionObserver(([e])=>{if(!e.isIntersecting) video.pause()})
   observer.observe(video)
   return ()=>observer.disconnect()
  },[])
  const example = name.trim() || sample;
  return <>
    <div className="section-head offer-head"><div><Kicker>The CodeOren offer</Kicker><h2>Your website.<br/><em>Your launch campaign.</em></h2></div>
      <div><h3>One website. Two free launch creatives.</h3><p>Start with a free personalized homepage concept. With a completed website development project, we also create your Meta ad and Instagram promotional Reel.</p></div>
    </div>
    <div className="offer-control"><label htmlFor="business-preview">See your business in the concept</label><input id="business-preview" maxLength={36} placeholder={sample} value={name} onChange={event => setName(event.target.value)}/></div>
    <div className="offer-layout">
      <figure className="offer-main">
        <div className="offer-browser">
          <div className="mock-top"><span>● ● ●</span><span>Homepage concept</span><span>↗</span></div>
          <div className="sample-web"><span className="sample-brand">{example}</span><b>Make mornings<br/>memorable.</b><span className="sample-chip">Explore the collection →</span></div>
        </div>
        <figcaption><span>01 /</span> Free personalized demo</figcaption>
      </figure>
      <figure className="offer-ad">
        <div className="ad-card"><div><Mark size={21}/><span><span>{example}</span><small>Illustrative Meta ad</small></span></div><div className="ad-art"><b>Find your<br/>daily roast.</b></div><div>Discover the collection <span>↗</span></div></div>
        <figcaption><span>02 /</span> Meta ad creative</figcaption>
      </figure>
      <figure className="offer-reel">
        <div className={'reel-card' + (reel ? ' playing' : '')}>
          <video ref={clip} playsInline muted preload="none" onEnded={()=>setReel(false)} onPause={()=>setReel(false)}><source src="/film/citrus.mp4" type="video/mp4"/></video><span className="reel-name">{example}</span>{!reel&&<b>Good<br/>things<br/>grow.</b>}
          <button type="button" onClick={()=>{if(reel){clip.current?.pause();setReel(false)}else{setReel(true);clip.current?.play().catch(()=>setReel(false))}}}>{reel ? 'Pause preview' : 'Play preview'}</button>
        </div>
        <figcaption><span>03 /</span> Promotional Reel</figcaption>
      </figure>
    </div>
    <div className="offer-end"><Link href="/demo" className="button primary" onClick={()=>{try{sessionStorage.setItem('demo-brand', name.trim())}catch{}}}>Get My Free Homepage Demo <Arrow diagonal/></Link><p>Illustrative creative previews. Ad spend and campaign management are separate.</p></div>
  </>;
}

export function ServiceStage({ service }: { service: typeof services[number] }) {
  const [ran, setRan] = useState(false);
  const [, heading, action] = service.demo;
  const result: Record<string,string> = {
    'website-development': 'Responsive preview assembled', ecommerce: 'Item added. Bag restored.', 'mobile-apps': 'Update saved on this device.',
    'custom-software': 'Request approved. Activity recorded.', 'ui-ux': 'Accessible states applied.',
    'ai-automation': 'Enquiry received, reviewed and routed.', 'quality-assurance': 'Duplicate order prevented. Retest passed.',
    'launch-creatives': 'Creative preview playing.',
  };
  return <div className={'service-visual visual-' + service.slug + (ran ? ' completed' : '')}>
    <div className="visual-grid" aria-hidden="true"/>
    <div className="visual-ui">
      <div className="mock-top"><span>● ● ●</span><span>{service.demo[0]}</span><span>↗</span></div>
      <div className="service-demo-body">
        <div className="service-demo-art" aria-hidden="true"><i/><i/><i/><i/><i/></div>
        <b>{heading}</b><button type="button" onClick={() => setRan(!ran)}>{ran ? 'Reset preview' : action} <Arrow diagonal/></button>
        <small role="status">{ran ? result[service.slug] : 'Illustrative preview'}</small>
      </div>
    </div>
  </div>;
}

export function ServiceExplorer() {
  const [active, setActive] = useState(0);
  return <div className="service-explorer">
    <div className="service-list">{services.map((service, i) => <div className={i === active ? 'current' : ''} key={service.slug}>
      <button type="button" onPointerEnter={(event) => { if (event.pointerType === 'mouse') setActive(i); }} onFocus={() => setActive(i)} onClick={() => setActive(i)} aria-pressed={i === active}>
        <span>{String(i + 1).padStart(2, '0')}</span>{service.name}
      </button>
      <Link href={'/services/' + service.slug} aria-label={'Explore ' + service.name} onFocus={() => setActive(i)}><Arrow diagonal/></Link>
    </div>)}</div>
    <div className="service-preview" id="service-preview"><ServiceStage key={active} service={services[active]}/><div><p>{services[active].pitch}</p><Link className="plain-link" href={'/services/' + services[active].slug}>Service details ↗</Link></div></div>
  </div>;
}

export function ProjectVisual({ project, interactive = false }: { project: typeof projects[number]; interactive?: boolean }) {
  const [item, setItem] = useState(0);
  return <div className={'project-visual theme-' + project.theme}>
    <Image src={project.image} alt="" fill sizes="(max-width: 760px) 94vw, 65vw" className="project-photo"/>
    <div className="project-ui">
      <div className="mock-top"><strong>{project.name}</strong><span>● ● ●</span></div>
      <div className="project-ui-body"><b>{item === 0 ? project.screen[0] : project.screen[item]}</b>
        <div className="project-ui-actions">{project.screen.slice(1).map((label, i) => interactive ?
          <button key={label} aria-pressed={item === i + 1} onClick={() => setItem(item === i + 1 ? 0 : i + 1)}>{label}</button> : <span key={label}>{label}</span>)}</div>
        <div className="project-ui-lines" aria-hidden="true"><span/><span/><span/></div>
      </div>
    </div>
    <span className="concept-label">Concept visualization</span>
  </div>;
}

export function Manifesto() {
  const paragraph = useRef<HTMLParagraphElement>(null);
  const words = 'Good technology should make life easier.'.split(' ');
  useEffect(() => {
    if (innerWidth <= 670 || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const update = () => {
      const top = paragraph.current?.getBoundingClientRect().top;
      if (top === undefined) return;
      paragraph.current?.style.setProperty('--word', String(Math.min(words.length, Math.max(0, (innerHeight * .86 - top) / (innerHeight * .34) * words.length))));
    };
    update();
    addEventListener('scroll', update, { passive: true });
    return () => removeEventListener('scroll', update);
  }, [words.length]);
  return <div className="manifesto"><Kicker>What we believe</Kicker>
    <h2 className="screen-reader">{words.join(' ')}</h2>
    <p className="manifesto-title" aria-hidden="true" ref={paragraph}>
      {words.map((word, i) => <span key={word} style={{ '--order': i } as React.CSSProperties}>{word}{' '}</span>)}
    </p>
    <div><p>Every business begins with an idea. Turning it into something people can use takes thoughtful design, dependable engineering and attention to detail.</p><p>We bring those disciplines together to build products your customers enjoy and your team can grow with.</p><Button href="/about" kind="secondary">Our story</Button></div>
  </div>;
}

export function Process() {
  const items = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  useEffect(() => {
    const update = () => {
      const rows = Array.from(items.current?.children || []);
      const threshold = innerHeight * .67;
      let current = 0;
      rows.forEach((row, index) => { if (row.getBoundingClientRect().top < threshold) current = index; });
      setActive(current);
    };
    const list = items.current;
    if (!list) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        update();
        addEventListener('scroll', update, { passive: true });
      } else removeEventListener('scroll', update);
    }, { rootMargin: '150px 0px' });
    observer.observe(list);
    return () => {
      observer.disconnect();
      removeEventListener('scroll', update);
    };
  }, []);
  return <div className="process-layout">
    <div className="process-intro"><Kicker>How we work</Kicker><h2>From first<br/>question to<br/>launch.</h2><div className="process-glyph" aria-hidden="true">{stages[active][2]}</div></div>
    <ol className="process-list" ref={items} style={{ '--stage': (active + 1) / stages.length } as React.CSSProperties}>
      {stages.map(([name, description, glyph], index) => <li key={name} className={index === active ? 'current' : ''}><span>{String(index + 1).padStart(2, '0')}</span><div><h3>{name}</h3><p>{description}</p></div><span aria-hidden="true">{glyph}</span></li>)}
    </ol>
  </div>;
}





