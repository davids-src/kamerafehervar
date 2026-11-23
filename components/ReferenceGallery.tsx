'use client';

import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ReferenceCard } from './ReferenceCard';
import { ReferenceFilter } from './ReferenceFilter';
import { REFERENCE_PROJECTS } from '@/lib/references';
import { trackReferenceFilter } from '@/lib/gtag';

export function ReferenceGallery() {
  const [filter, setFilter] = useState('Összes');
  const reduce = useReducedMotion();

  const projects = useMemo(
    () =>
      filter === 'Összes' ? REFERENCE_PROJECTS : REFERENCE_PROJECTS.filter((project) => project.category === filter),
    [filter]
  );

  return (
    <div>
      <div className="mb-10">
        <ReferenceFilter
          value={filter}
          onChange={(next) => {
            setFilter(next);
            trackReferenceFilter(next);
          }}
        />
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              layout={!reduce}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: 8 }}
              transition={{ duration: 0.35, delay: index * 0.04 }}
              className="h-full"
            >
              <ReferenceCard project={project} index={0} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
