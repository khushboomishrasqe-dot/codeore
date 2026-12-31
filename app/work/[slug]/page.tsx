import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ProjectVisual } from '../../../components/experiences';
import { Button, Kicker, PageHero, Section } from '../../../components/layout';
import { brand, projects } from '../../../lib/content';

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return projects.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find(entry => entry.slug === slug);
  return project ? { title: project.name, description: project.summary, openGraph: { images: [project.image] } } : {};
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex(entry => entry.slug === slug);
  if (index < 0) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  return <>
    <PageHero label={project.kind} title={project.name}><p>{project.summary}</p><p className="attribution">{brand.attribution} <a href={project.source}>Case study source ↗</a></p></PageHero>
    <Section className="project-feature"><ProjectVisual project={project} interactive/><p className="caption">{project.details} Select a label in the mockup to explore the concept.</p></Section>
    <Section><div className="editorial-grid"><div><Kicker>Product experience</Kicker><h2>The user journey.</h2></div><ol className="editorial-list numbered">{project.journey.map(item => <li key={item}>{item}</li>)}</ol></div></Section>
    <Section tone="dark"><div className="editorial-grid"><div><Kicker>Quality considerations</Kicker><h2>What to test.</h2></div><ul className="editorial-list">{project.qa.map(item => <li key={item}>{item}</li>)}</ul></div></Section>
    <Section className="next-project"><Kicker>Next project</Kicker><h2>{next.name}</h2><Button href={'/work/' + next.slug}>Explore project</Button></Section>
  </>;
}
