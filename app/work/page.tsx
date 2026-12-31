import type { Metadata } from 'next';
import { PageHero, Section } from '../../components/layout';
import { ProjectList } from '../../components/work';

export const metadata: Metadata = { title: 'Work', description: 'Explore four projects from the CodeOren team’s experience through Codenia Technologies.' };

export default function Work() {
  return <><PageHero label="Selected experience" title="Work worth exploring."><p>Four products across retail, construction and logistics, interpreted through original interface concepts.</p></PageHero><Section className="work-section"><ProjectList/></Section></>;
}
