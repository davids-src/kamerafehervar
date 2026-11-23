import { CheckCircle2 } from 'lucide-react';

export function TrustStrip({ items }: { items: string[] }) {
  return (
    <section className="py-8 bg-surface/50 border-y border-line/50">
      <div className="max-w-site mx-auto px-6">
        <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4 sm:gap-8 text-sm text-muted">
          {items.map((item) => (
            <span key={item} className="flex items-center gap-2">
              <CheckCircle2 size={14} className="text-accent shrink-0" aria-hidden="true" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
