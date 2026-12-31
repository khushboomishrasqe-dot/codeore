import type { Metadata } from 'next';
import { Button, ContactChannels, Kicker, PageHero, Section } from '../../components/layout';
import { Mark } from '../../components/brand';

export const metadata: Metadata = { title: 'Founder', description: 'Meet Khushboo Mishra (Khushi), founder of CodeOren, and learn how her background in game and software QA shaped the studio.' };

export default function Founder() {
  return <>
    <PageHero label="Khushboo Mishra · Founder, CodeOren" title="I believe the smallest details can make the biggest difference."
      visual={<div className="founder-monogram" aria-label="Khushboo Mishra monogram"><div aria-hidden="true">KM<span>.<Mark size={45}/></span></div><small>Khushboo Mishra / Khushi</small></div>}>
      <p>Game and software QA taught me to look at the little moments that tell people whether they can trust a product.</p>
    </PageHero>
    <Section className="founder-letter"><div className="editorial-grid">
      <div><Kicker>A note from Khushi</Kicker><h2>Look beyond the screen.</h2></div>
      <div className="founder-copy"><p>Working in quality assurance taught me to look beyond what appears on the screen.</p>
        <blockquote>What happens when someone taps twice?<br/>What happens when the connection slows down?<br/>What happens when a customer changes languages?</blockquote>
        <p>These small moments shape the way people experience technology. Looking for bugs and usability issues in games and software made me curious about what would happen if that attention to detail guided the way products were built from the beginning.</p>
        <p>I started CodeOren with the belief that every business deserves thoughtful design, dependable development and the confidence to launch something they believe in.</p>
      </div></div></Section>
    <Section tone="dark"><div className="editorial-grid"><div><Kicker>My vision</Kicker><h2>Make good work feel collaborative.</h2></div>
      <div className="founder-copy"><p>I want clients to feel comfortable asking questions, see progress they can understand and know which decisions are coming next. A prototype invites honest feedback. Working milestones keep the conversation grounded. Testing gives us a chance to catch the details together.</p><p>Thank you for taking a look at what we’re building.</p><p className="signature">Khushi</p><Button href="/contact">Connect with the Founder</Button><ContactChannels/></div>
    </div></Section>
  </>;
}
