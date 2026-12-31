import {Opener, Capabilities, Portfolio} from '../../components/editorial'
import {Offer} from '../../components/experiences'
import type { Metadata } from 'next';
import { ServiceExplorer } from '../../components/experiences';
import { Button, FAQs, PageHero, Section } from '../../components/layout';
import { faq } from '../../lib/content';

export const metadata: Metadata = { title: 'Services', description: 'Explore CodeOren’s website, app, software, design, AI automation, quality assurance and launch creative services.' };

export default function Services() {
  return <>
    <Opener a="What’s your next" b="move?" pic="web" text="From the first customer visit to the tools your team uses, we build the experience around your business." /><Capabilities/><Section id="offer" className="kit31"><Offer/></Section>
    <Section tone="dark" className="services-section route-block"><ServiceExplorer/></Section>
    <Section><div className="editorial-grid"><h2>Before we start.</h2><FAQs items={faq}/></div></Section>
  </>;
}

