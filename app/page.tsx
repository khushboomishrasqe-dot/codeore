import Portal from '../components/portal'
import Sequence from '../components/sequence'
import {Portfolio,Capabilities} from '../components/editorial'
import {Offer,Process} from '../components/experiences'
import {Section,FAQs} from '../components/layout'
import {QAPlayground} from '../components/qa'
import {faq} from '../lib/content'
import Link from 'next/link'
export default function Home(){return <><Portal/><Sequence/><Section id="offer" className="kit31"><Offer/></Section><Portfolio/><Sequence story/><Capabilities/><Section className="lab31" id="qa"><QAPlayground/></Section><Section className="process-section"><Process/></Section>
<section className="quote31 dark" data-tone="dark"><div className="wrap"><small>From our founder</small><h2>“Big dreams deserve a<br/><em>bold beginning.</em>”</h2><Link href="/founder">Meet Khushboo Mishra ↗</Link></div></section>
<Section className="faq-section"><div className="editorial-grid"><h2>Common<br/>questions.</h2><FAQs items={faq}/></div></Section></>}
