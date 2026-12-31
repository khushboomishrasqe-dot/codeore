import {Opener, Capabilities, Portfolio} from '../../components/editorial'
import Sequence from '../../components/sequence'
import type { Metadata } from 'next';
import { Manifesto, Process } from '../../components/experiences';
import { Button, Kicker, PageHero, Section } from '../../components/layout';
import { Mark } from '../../components/brand';

export const metadata: Metadata = { title: 'About', description: 'Why CodeOren brings design, software engineering and quality assurance together.' };

const story = [
  ['Why we exist', 'Good ideas deserve a way forward.', 'Starting a digital project can mean making expensive decisions before you’ve seen what you’re buying. We want you to understand what the product could be, what it will take to build and how each milestone moves it forward.'],
  ['Our approach', 'Make it clear. Make it work.', 'Our mission is to make technology easier to commission, use and maintain. We start with the people using it, demonstrate an idea early, then build and test in visible milestones. The free homepage concept gives both sides something concrete to discuss.'],
  ['Quality and launch', 'The work continues past the first impression.', 'A page that looks beautiful still has to work when a customer misses a field or opens it on a smaller screen. We test those moments in development. We also prepare launch creatives for completed website projects so clients can introduce the product with a coherent message.'],
  ['Where we want to go', 'Build products people can grow with.', 'Our vision is to bring the craft of a creative studio and the practical rigor of a QA team to businesses at different stages. We want each product to leave the people who run it better equipped to make their next decision.'],
];
export default function About() {
  return <>
    <Opener a="Every idea deserves a" b="chance." pic="team" text="CodeOren began with the belief that good businesses should be able to bring their ideas to life with a team that understands the journey." href="/founder" cta="Meet our founder"/><Sequence story/>
    {story.map(([label, title, description], i) => <Section key={label} tone={i === 2 ? 'dark' : 'light'} className="story-editorial"><div className="editorial-grid"><div><Kicker>{label}</Kicker><h2>{title}</h2></div><p className="lede">{description}</p></div></Section>)}
    <Section tone="dark"><Manifesto/></Section><Section><Process/></Section>
  </>;
}

