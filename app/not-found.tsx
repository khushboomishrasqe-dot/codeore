import { Button, PageHero } from '../components/layout';

export default function NotFound() {
  return <PageHero label="404 · Page missing" title="This page slipped out of orbit."><p>Find your way back to CodeOren or explore what we build.</p><div className="hero-actions"><Button href="/">Back home</Button><Button href="/services" kind="secondary">See services</Button></div></PageHero>;
}
