import Link from 'next/link';
import type { ReactNode } from 'react';
import { brand, navigation, services } from '../lib/content';
import { channels } from '../lib/settings';

import { BackToTop, FooterWordmark, Location } from './chrome';

export { Button, Kicker } from './ui';
import { Button, Kicker } from './ui';

export function Section({ children, tone = 'light', id, className = '' }: { children: ReactNode; tone?: 'dark' | 'light'; id?: string; className?: string }) {
  return <section data-tone={tone} id={id} className={'section ' + tone + ' ' + className}><div className="wrap">{children}</div></section>;
}

export function PageHero({ label, title, children, visual }: { label: string; title: string; children?: ReactNode; visual?: ReactNode }) {
  return <section className={'page-hero dark' + (visual ? ' with-visual' : '')} data-tone="dark">
    <div className="wrap page-hero-grid"><div><Kicker>{label}</Kicker><h1>{title}</h1>{children}</div>{visual}</div>
  </section>;
}

export function FAQs({ items }: { items: string[][] }) {
  return <div className="faq-list">{items.map(([question, answer]) => <details key={question}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>)}</div>;
}

export function ContactChannels() {
  return <div className="channel-links">
    {channels.email && <a href={'mailto:' + channels.email}>{channels.email}</a>}
    {channels.whatsapp && <a href={channels.whatsapp}>WhatsApp ↗</a>}
    {channels.instagram && <a href={channels.instagram}>Instagram ↗</a>}
    {channels.linkedin && <a href={channels.linkedin}>LinkedIn ↗</a>}
  </div>;
}

export function Footer() {
  return <footer className="footer dark" data-tone="dark">
    <div className="wrap">
      <div className="footer-head"><div><Kicker>Start a conversation</Kicker><h2>Let’s make<br/><em>something happen.</em></h2></div><Button href="/contact">Let’s talk</Button></div>
      <div className="footer-links">
        <div><Location/><ContactChannels/></div>
        <nav aria-label="Footer navigation">{navigation.filter(([,href]) => href !== '/').map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}</nav>
        <nav aria-label="Footer service links">{services.slice(0, 4).map(service => <Link key={service.slug} href={'/services/' + service.slug}>{service.name}</Link>)}</nav>
        <div><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><BackToTop/></div>
      </div>
      <FooterWordmark/>
      <div className="footnote"><span>© {new Date().getFullYear()} {brand.name}</span><span>Design. Engineering. Quality.</span></div>
    </div>
  </footer>;
}


