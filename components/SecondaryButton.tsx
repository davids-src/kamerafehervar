'use client';

import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';
import { CtaLink } from './CtaLink';
import { cn } from '@/lib/utils';

const baseClass =
  'inline-flex items-center justify-center gap-2 bg-transparent text-ink font-semibold text-sm px-6 py-3 rounded-[4px] border border-line hover:border-silver/70 transition-colors duration-150';

export function SecondaryButton({
  href,
  location,
  label,
  children,
  className,
  onClick,
}: {
  href?: string;
  location?: string;
  label?: string;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  const reduce = useReducedMotion();
  const classes = cn(baseClass, className);
  const inner = (
    <motion.span
      className="inline-flex items-center gap-2"
      whileHover={reduce ? undefined : { scale: 1.02 }}
      transition={{ duration: 0.15 }}
    >
      {children}
    </motion.span>
  );

  if (href) {
    return (
      <CtaLink href={href} location={location || 'secondary'} label={label || String(children)} className={classes}>
        {inner}
      </CtaLink>
    );
  }

  return (
    <button type="button" onClick={onClick} className={classes}>
      {inner}
    </button>
  );
}
