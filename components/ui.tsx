import Link from 'next/link';
import type { ReactNode } from 'react';
import { Arrow } from './brand';

export function Button({ href, children, kind = 'primary' }: { href: string; children: ReactNode; kind?: string }) {
  return <Link href={href} prefetch={false} className={'button ' + kind}>{children}<Arrow diagonal={kind !== 'secondary'}/></Link>;
}

export function Kicker({ children }: { children: ReactNode }) {
  return <p className="eyebrow"><span/>{children}</p>;
}

