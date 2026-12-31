'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import type { PointerEvent } from 'react';
import { brand, navigation, services } from '../lib/content';
import { Arrow, Mark, Wordmark } from './brand';

export function Header() {
  const path = usePathname();
  const [mega, setMega] = useState(false);
  const [theme, setTheme] = useState('dark');
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    const update = () => {
      const underlying = document.elementFromPoint(innerWidth / 2, (header.current?.offsetHeight || 92) + 3)?.closest('[data-tone]');
      setTheme(underlying?.getAttribute('data-tone') ?? 'dark');
      const max = document.documentElement.scrollHeight - innerHeight;
      header.current?.style.setProperty('--progress', max ? String(scrollY / max) : '0');
    };
    update();
    addEventListener('scroll', update, { passive: true });
    addEventListener('resize', update);
    return () => { removeEventListener('scroll', update); removeEventListener('resize', update); };
  }, [path]);

  function magnetic(event: PointerEvent<HTMLAnchorElement>) {
    if (event.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--mx', String((event.clientX - rect.x - rect.width / 2) * .12) + 'px');
    event.currentTarget.style.setProperty('--my', String((event.clientY - rect.y - rect.height / 2) * .23) + 'px');
  }

  return <header ref={header} className={'site-header ' + theme} onKeyDown={(event) => { if (event.key === 'Escape' && mega) { setMega(false); trigger.current?.focus(); } }}>
    <a className="skip" href="#main">Skip to content</a>
    <div className="header-inner">
      <Link href="/" className="brand-link" onClick={() => setMega(false)} aria-label="CodeOren home"><Wordmark/></Link>
      <nav className="desktop-nav" aria-label="Main navigation">
        {navigation.map(([label, href]) => <div key={href} className="nav-item">
          <Link href={href} prefetch={false} onClick={() => setMega(false)} aria-current={(href === '/' ? path === href : path.startsWith(href)) ? 'page' : undefined}>{label}</Link>
          {href === '/services' && <button type="button" ref={trigger} className="mega-toggle" aria-label="Toggle services menu" aria-expanded={mega} aria-controls="services-menu" onClick={() => setMega(!mega)}>⌄</button>}
        </div>)}
      </nav>
      <Link className="header-cta magnetic" href="/contact" prefetch={false} onClick={() => setMega(false)} onPointerMove={magnetic} onPointerLeave={(event) => { event.currentTarget.style.removeProperty('--mx'); event.currentTarget.style.removeProperty('--my'); }}>Let’s talk <Arrow diagonal/></Link>
      <button className="menu-trigger" type="button" onClick={() => { setMega(false); dialog.current?.showModal(); }}>Menu <span aria-hidden="true">☰</span></button>
    </div>
    <div className="page-progress" aria-hidden="true"/>
    <div className="mega-menu" id="services-menu" hidden={!mega} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget) && event.relatedTarget !== trigger.current) setMega(false); }}>
      <p className="eyebrow"><span/> What we do</p>
      <div>{services.map(service => <Link onClick={() => setMega(false)} key={service.slug} href={'/services/' + service.slug}>{service.name}<Arrow diagonal/></Link>)}</div>
    </div>
    <dialog ref={dialog} className="mobile-menu" aria-label="Main navigation">
      <div className="mobile-top"><Wordmark/><button className="menu-trigger" onClick={() => dialog.current?.close()}>Close ×</button></div>
      <nav aria-label="Mobile navigation">{navigation.map(([label, href], index) => <Link style={{ "--i": index } as React.CSSProperties} onClick={() => dialog.current?.close()} key={href} href={href} aria-current={path === href ? 'page' : undefined}>{label}<Arrow diagonal/></Link>)}</nav>
      <Link className="button primary" href="/demo" prefetch={false} onClick={() => dialog.current?.close()}>Get a Free Demo <Arrow diagonal/></Link>
    </dialog>
  </header>;
}

export function FooterWordmark() {
  const word = useRef<HTMLDivElement>(null);
  return <div className="footer-word" ref={word} onPointerMove={(event) => {
    if (event.pointerType !== 'mouse') return;
    const bounds = event.currentTarget.getBoundingClientRect();
    word.current?.style.setProperty('--orb-x', ((event.clientX - bounds.left) / bounds.width - .56) * 100 + 'px');
    word.current?.style.setProperty('--orb-y', ((event.clientY - bounds.top) / bounds.height - .5) * 55 + 'px');
  }} onPointerLeave={() => { word.current?.style.removeProperty('--orb-x'); word.current?.style.removeProperty('--orb-y'); }}>
    <Wordmark/><i aria-hidden="true"/>
  </div>;
}

export function Intro() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    try {
      if (sessionStorage.getItem('codeoren-intro')) return;
      sessionStorage.setItem('codeoren-intro', '1');
      const element = ref.current;
      element?.classList.add('playing');
      const timeout = window.setTimeout(() => element?.classList.remove('playing'), 1450);
      return () => clearTimeout(timeout);
    } catch {}
  }, []);
  return <div className="intro" ref={ref} aria-hidden="true">
    <svg className="intro-orbit" viewBox="0 0 64 64"><path d="M47 18A21 21 0 1 0 52 31" fill="none" stroke="currentColor" strokeWidth="5"/><circle cx="53" cy="22" r="4"/></svg>
    <Wordmark/>
  </div>;
}

export function BackToTop() {
  return <a href="#top" className="plain-link" onClick={(event) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    document.querySelector<HTMLElement>('.brand-link')?.focus({ preventScroll: true });
  }}>Back to top ↑</a>;
}

export function Location() {
  return <span className="location"><Mark size={18}/>{brand.location}</span>;
}



