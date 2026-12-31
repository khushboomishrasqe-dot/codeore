export function Mark({ size = 32 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
    <path d="M46 15A23 23 0 1 0 55 30" stroke="currentColor" strokeWidth="8"/>
    <circle cx="52" cy="21" r="4.5" fill="var(--orange)"/>
  </svg>;
}

export function Wordmark() {
  return <span className="wordmark" aria-label="CodeOren"><svg aria-hidden="true" viewBox="0 0 40 36" fill="var(--orange)"><path d="M0 32 17 3H26L9 32ZM14 32 31 3H40L23 32ZM28 32 34 21 40 32Z"/></svg>CodeOren</span>;
}

export function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
    {diagonal ? <path d="M5 19 19 5M6 5h13v13"/> : <path d="M3 12h17m-7-7 7 7-7 7"/>}
  </svg>;
}
