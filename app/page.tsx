import { ScrollStory } from '../components/hero';
import { Offer, ServiceExplorer, Manifesto, Process } from '../components/experiences';
import Portal from '../components/portal';

import { Button, FAQs, Kicker, Section } from '../components/layout';
import { QAPlayground } from '../components/qa';
import Gallery from '../components/gallery';
import { faq } from '../lib/content';
import Link from 'next/link';

export default function Home() {
  return <>
    <Portal/><Gallery/>
    <Section id="offer" className="offer-section"><Offer/></Section>
    <ScrollStory/>
    <Section className="manifesto-section"><Manifesto/></Section>
    <Section tone="dark" className="services-section">
      <div className="section-head"><div><Kicker>Capabilities</Kicker><h2>Our expertise.</h2></div><Button href="/services" kind="secondary">View all services</Button></div>
      <ServiceExplorer/>
    </Section>
    <Section tone="dark" className="qa-section" id="qa"><QAPlayground/></Section>
    <Section className="process-section"><Process/></Section>
    <section className="letter dark" data-tone="dark"><div className="wrap"><Kicker>From our founder</Kicker><blockquote>“I always ask what happens on the <em>second tap.</em>”</blockquote><Link href="/founder">Meet Khushboo Mishra ↗</Link></div></section>
    <Section className="faq-section"><div className="editorial-grid"><div><Kicker>Questions</Kicker><h2>Common questions.</h2></div><FAQs items={faq}/></div></Section>
  </>;
}



