import type { Metadata } from 'next';
import { EnquiryForm } from '../../components/forms';
import { Button, Kicker, PageHero, Section } from '../../components/layout';
import { services } from '../../lib/content';
import { leadEndpoint } from '../../lib/settings';

export const metadata: Metadata = { title: 'Project Planner', description: 'Plan a project with CodeOren and create a downloadable project brief.' };

export default async function Planner({ searchParams }: { searchParams: Promise<{ service?: string }> }) {
  const { service } = await searchParams;
  const selected = services.find(item => item.slug === service);
  return <>
    <PageHero label="Project planner" title="Let’s build something together."><p>Give shape to your idea in nine steps, then review or download your project brief.</p></PageHero>
    <Section className="form-section"><div className="form-grid"><aside><Kicker>Your project brief</Kicker><h2>Start with what you know.</h2><p>Use the options that best describe the work. You can revisit any answer from the review screen.</p><Button href="/demo" kind="secondary">Request a free demo</Button></aside>
      <EnquiryForm type="planner" service={selected?.name} configured={!!leadEndpoint}/>
    </div></Section>
  </>;
}
