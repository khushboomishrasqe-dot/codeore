import type { Metadata } from 'next';
import { PageHero, Section } from '../../components/layout';

export const metadata: Metadata = { title: 'Terms and Conditions', description: 'Terms for using the CodeOren website, concept previews and project enquiry tools.' };

export default function Terms() {
  return <><PageHero label="Terms" title="Terms and conditions."/><Section><div className="legal-copy">
    <h2>Using the website</h2><p>The site introduces CodeOren’s services and provides interactive examples and tools to prepare enquiries. Use the tools for lawful purposes and only submit information you have permission to share.</p>
    <h2>Concepts and project scope</h2><p>The free homepage demo is a concept for discussion. Production work starts with a separate agreement covering deliverables, fees, milestones, responsibilities and support.</p>
    <h2>Launch creatives</h2><p>Completed website development projects include a complimentary Meta advertisement creative and Instagram promotional Reel. Ad spend and campaign management are separate.</p>
    <h2>Prior team experience</h2><p>The portfolio identifies team experience through Codenia Technologies. Concept visualizations and interactive examples illustrate possible product experiences.</p>
    <h2>Enquiries and downloads</h2><p>An enquiry or downloaded project brief records your initial requirements. Any engagement begins once both parties agree on project terms.</p>
  </div></Section></>;
}
