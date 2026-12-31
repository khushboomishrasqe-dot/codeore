import { GameCheck } from '../../../components/game-check';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ServiceStage } from '../../../components/experiences';
import { Button, FAQs, Kicker, PageHero, Section } from '../../../components/layout';
import { services } from '../../../lib/content';

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return services.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find(entry => entry.slug === slug);
  return service ? { title: service.label, description: service.description } : {};
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = services.find(entry => entry.slug === slug);
  if (!service) notFound();
  const planner = '/planner?service=' + encodeURIComponent(service.slug);
  return <>
    <PageHero label={service.label} title={service.pitch} visual={<ServiceStage service={service}/>}>
      <p>{service.description}</p><div className="hero-actions"><Button href={planner}>Plan this project</Button>{slug === 'website-development' && <Button href="/demo" kind="secondary">Request a free demo</Button>}</div>
    </PageHero>
    <Section><div className="editorial-grid">
      <div><Kicker>Scope</Kicker><h2>What we deliver.</h2></div><ul className="editorial-list">{service.deliverables.map(item => <li key={item}>{item}</li>)}</ul>
    </div><div className="capability-tags">{service.capabilities.map(item => <span key={item}>{item}</span>)}</div></Section>
    <Section tone="dark"><div className="editorial-grid"><div><Kicker>Process</Kicker><h2>How we get there.</h2></div><ol className="editorial-list numbered">{service.stages.map(item => <li key={item}>{item}</li>)}</ol></div></Section>
    <Section><div className="editorial-grid"><div><Kicker>In practice</Kicker><h2>Example project.</h2></div><div><p className="lede">{service.example}</p><FAQs items={[[service.question, service.answer], ['How is the work scoped?', 'We agree on the deliverables, milestones and what needs to be tested before work begins.']]}/></div></div></Section>
    {slug === 'quality-assurance' && <Section tone="dark"><GameCheck/><Button href="/#qa" kind="secondary">Try the QA playground</Button></Section>}
  </>;
}

