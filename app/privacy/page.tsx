import type { Metadata } from 'next';
import { PageHero, Section } from '../../components/layout';
import { channels } from '../../lib/settings';

export const metadata: Metadata = { title: 'Privacy Policy', description: 'How CodeOren uses information provided through this website.' };

export default function Privacy() {
  return <><PageHero label="Privacy" title="Privacy policy."/><Section><div className="legal-copy">
    <h2>Information you provide</h2><p>The enquiry tools ask for contact details and information about your business or project. If you send your enquiry, CodeOren uses those details to respond, evaluate the work and discuss next steps with you.</p>
    <h2>Enquiry delivery</h2><p>When online delivery is available, our server forwards your enquiry to a configured delivery service. When you download an enquiry instead, the file is created on your device.</p>
    <h2>Browser storage and links</h2><p>This site uses session storage to remember whether the opening animation has played in your current tab. This build uses no advertising or analytics cookies. External links are governed by the destination’s privacy policy.</p>
    <h2>Security and retention</h2><p>Requests can be limited to prevent abuse. Information sent with an enquiry is kept for as long as needed to respond and manage the relationship, or to meet applicable obligations.</p>
    <h2>Questions and requests</h2><p>{channels.email ? <>Email <a href={'mailto:' + channels.email}>{channels.email}</a> with questions about your information.</> : <>Use the <a href="/contact">contact page</a> to prepare a request about your information.</>}</p>
  </div></Section></>;
}
