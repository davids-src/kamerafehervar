'use client';

import { Building2, CheckCircle2, Home, Store, Warehouse } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';
import type { ReferenceIcon, ReferenceProject } from '@/lib/references';
import { reveal } from '@/lib/motion';

const ICONS: Record<ReferenceIcon, LucideIcon> = {
  home: Home,
  store: Store,
  building: Building2,
  warehouse: Warehouse,
};

export function ReferenceCard({ project, index = 0 }: { project: ReferenceProject; index?: number }) {
  const Icon = ICONS[project.icon];
  const reduce = useReducedMotion();

  return (
    <motion.article
      className="rounded-lg border border-line bg-surface overflow-hidden flex flex-col h-full"
      initial={reduce ? false : 'hidden'}
      whileInView={reduce ? undefined : 'visible'}
      viewport={{ once: true, margin: '-80px' }}
      custom={index * 0.06}
      variants={reveal}
      whileHover={
        reduce
          ? undefined
          : {
              borderColor: 'rgba(26,107,232,0.25)',
              boxShadow: '0 0 28px -14px #1A6BE8',
              scale: 1.02,
              transition: { duration: 0.15 },
            }
      }
    >
      <div className="p-5 border-b border-line" style={{ background: 'rgba(26,107,232,0.063)' }}>
        <div className="flex items-center gap-3 mb-3">
          <div
            className="rounded p-2"
            style={{ background: 'rgba(26,107,232,0.125)', border: '1px solid rgba(26,107,232,0.25)' }}
          >
            <Icon size={16} className="text-accent" strokeWidth={1.5} aria-hidden="true" />
          </div>
          <span className="label text-muted">{project.category}</span>
        </div>
        <h3 className="font-display font-semibold text-ink text-base leading-snug">{project.title}</h3>
        <p className="text-sm mt-1 text-accent">{project.summary}</p>
      </div>
      <div className="p-5 flex-1 flex flex-col">
        <ul className="space-y-2 flex-1">
          {project.details.map((detail) => (
            <li key={detail} className="flex items-start gap-2 text-sm text-muted">
              <CheckCircle2 size={14} className="text-accent shrink-0 mt-0.5" aria-hidden="true" />
              {detail}
            </li>
          ))}
        </ul>
        <div className="mt-4 pt-4 border-t border-line/50 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span key={tag} className="label text-accent">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}
