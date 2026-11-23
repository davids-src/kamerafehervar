'use client';

import { REFERENCE_FILTERS } from '@/lib/references';
import { cn } from '@/lib/utils';

export function ReferenceFilter({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2" role="tablist" aria-label="Referencia kategóriák">
      {REFERENCE_FILTERS.map((filter) => {
        const active = value === filter;
        return (
          <button
            key={filter}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(filter)}
            className={cn(
              'label rounded px-3 py-2 border transition-colors duration-150',
              active
                ? 'border-accent bg-[#1A6BE812] text-accent'
                : 'border-line text-muted hover:border-silver/50 hover:text-ink'
            )}
          >
            {filter}
          </button>
        );
      })}
    </div>
  );
}
