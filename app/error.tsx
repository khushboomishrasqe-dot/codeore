'use client';

export default function ErrorPage({ reset }: { reset: () => void }) {
  return <section className="page-hero dark" data-tone="dark"><div className="wrap"><h1>Something didn’t load.</h1><p>Try loading this page again.</p><button type="button" className="button primary" onClick={reset}>Try again</button></div></section>;
}
