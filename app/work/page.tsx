import {Opener, Capabilities, Portfolio} from '../../components/editorial'
import type { Metadata } from 'next';
import { PageHero, Section } from '../../components/layout';
import { ProjectList } from '../../components/work';

export const metadata: Metadata = { title: 'Work', description: 'Explore four projects from the CodeOren team’s experience through Codenia Technologies.' };

export default function Work() {
  return <><Opener a="Different worlds. Real" b="challenges." pic="flow" text="Four products across retail, construction and logistics, drawn from our team’s experience through Codenia Technologies." href="#selected" cta="View projects"/><Portfolio/></>;
}

