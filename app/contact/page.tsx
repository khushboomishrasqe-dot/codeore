import type { Metadata } from 'next';
import { EnquiryForm } from '../../components/forms';
import { Button, ContactChannels, Kicker, PageHero, Section } from '../../components/layout';
import { leadEndpoint } from '../../lib/settings';

export const metadata: Metadata = { title: 'Contact', description: 'Contact CodeOren to discuss a website, application, software project or QA engagement.' };

export default function Contact() {
  return <>
    <PageHero label="Contact · Hyderabad, India" title="Tell us what you’re imagining."><p>Tell us what you want to launch or where your current product needs work.</p></PageHero>
    <Section className="form-section"><div className="form-grid"><aside><Kicker>Start here</Kicker><h2>Make it concrete.</h2><p>Have a fuller brief in mind? The planner will walk you through the decisions that help us scope it.</p><Button href="/planner" kind="secondary">Open project planner</Button><Button href="/demo" kind="secondary">Request a free demo</Button><ContactChannels/></aside>
      <EnquiryForm type="contact" configured={!!leadEndpoint}/>
    </div></Section>
  </>;
}
