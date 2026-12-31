import type { Metadata } from 'next';
import { ServiceExplorer } from '../../components/experiences';
import { Button, FAQs, PageHero, Section } from '../../components/layout';
import { faq } from '../../lib/content';

export const metadata: Metadata = { title: 'Services', description: 'Explore CodeOren’s website, app, software, design, AI automation, quality assurance and launch creative services.' };

export default function Services() {
  return <>
    <PageHero label="Capabilities" title="Built around your business."><p>From first impressions to the systems your team uses every day, we connect design, engineering and quality assurance.</p><Button href="/planner">Plan your project</Button></PageHero>
    <Section tone="dark" className="services-section route-block"><ServiceExplorer/></Section>
    <Section><div className="editorial-grid"><h2>Before we start.</h2><FAQs items={faq}/></div></Section>
  </>;
}
