import { cn } from '@/lib/utils';

export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
  as = 'h2',
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
  as?: 'h1' | 'h2';
}) {
  const TitleTag = as;

  return (
    <div className={cn('max-w-3xl', className)}>
      {eyebrow ? <span className="eyebrow-chip">{eyebrow}</span> : null}
      <TitleTag
        className={cn(
          'font-display text-ink tracking-[-0.02em] leading-[1.15] font-semibold',
          as === 'h1'
            ? 'text-[36px] sm:text-[48px] lg:text-[60px] tracking-[-0.04em] leading-[1.05] font-bold'
            : 'text-[30px] lg:text-[36px]',
          eyebrow ? 'mt-6' : ''
        )}
      >
        {title}
      </TitleTag>
      {description ? <p className="mt-5 text-base text-muted leading-[1.7]">{description}</p> : null}
    </div>
  );
}
