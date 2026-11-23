'use client';

import Link from 'next/link';
import { trackCtaClick } from '@/lib/gtag';

interface CtaLinkProps {
  href: string;
  location: string;
  label: string;
  className?: string;
  children: React.ReactNode;
}

export function CtaLink({ href, location, label, className, children }: CtaLinkProps) {
  const isExternal = href.startsWith('tel:') || href.startsWith('mailto:') || href.startsWith('http');

  if (isExternal) {
    return (
      <a href={href} onClick={() => trackCtaClick(location, label)} className={className}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} onClick={() => trackCtaClick(location, label)} className={className}>
      {children}
    </Link>
  );
}
