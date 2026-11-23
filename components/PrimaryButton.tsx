'use client';

import { motion, useReducedMotion } from 'framer-motion';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { CtaLink } from './CtaLink';
import { cn } from '@/lib/utils';

const baseClass =
  'inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover text-white font-semibold text-sm px-6 py-3 rounded-[4px] shadow-[0_0_28px_-14px_#1A6BE8] disabled:opacity-60';

export function PrimaryButton({
  href,
  location,
  label,
  children,
  className,
  type = 'button',
  disabled,
  onClick,
}: {
  href?: string;
  location?: string;
  label?: string;
  children: ReactNode;
  className?: string;
  type?: ButtonHTMLAttributes<HTMLButtonElement>['type'];
  disabled?: boolean;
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
      <CtaLink href={href} location={location || 'primary'} label={label || String(children)} className={classes}>
        {inner}
      </CtaLink>
    );
  }

  return (
    <button type={type} disabled={disabled} onClick={onClick} className={classes}>
      {inner}
    </button>
  );
}
