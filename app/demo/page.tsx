import type { Metadata } from 'next';
import { EnquiryForm } from '../../components/forms';
import { Kicker, PageHero, Section } from '../../components/layout';
import { leadEndpoint } from '../../lib/settings';

export const metadata: Metadata = { title: 'Free Homepage Demo', description: 'Request a free personalized homepage concept from CodeOren before committing to website development.' };

export default function Demo() {
  return <>
    <PageHero label="Free personalized homepage concept" title="See it before you commit."><p>Share a few details about your business and the homepage you have in mind.</p></PageHero>
    <Section className="form-section"><div className="form-grid"><aside><Kicker>What to expect</Kicker><h2>A direction you can see.</h2><p>We use the information you share to shape a homepage concept. You can review the direction before deciding how to proceed.</p></aside>
      <EnquiryForm type="demo" configured={!!leadEndpoint}/>
    </div></Section>
  </>;
}
