import { ArrowRight, Phone } from 'lucide-react';
import { Reveal } from './Reveal';
import { PrimaryButton } from './PrimaryButton';
import { SecondaryButton } from './SecondaryButton';

export function FinalCta({
  eyebrow = 'AJÁNLAT',
  title,
  description,
  primary,
  secondary,
  location = 'final_cta',
}: {
  eyebrow?: string;
  title: string;
  description: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
  location?: string;
}) {
  return (
    <section className="py-28 bg-bg">
      <div className="max-w-site mx-auto px-6">
        <Reveal>
          <div
            className="relative overflow-hidden rounded-lg border p-8 sm:p-12 lg:p-16"
            style={{ borderColor: 'rgba(26,107,232,0.25)', boxShadow: '0 0 80px -20px #1A6BE8' }}
          >
            <div
              className="absolute inset-0 pointer-events-none"
              aria-hidden="true"
              style={{ background: 'radial-gradient(ellipse 60% 40% at 50% 50%, rgba(26,107,232,0.10) 0%, transparent 70%)' }}
            />
            <div className="relative z-10">
              <span className="eyebrow-chip mb-6 inline-block">{eyebrow}</span>
              <h2 className="font-display text-[30px] lg:text-[36px] font-bold text-ink tracking-[-0.02em] leading-[1.15] mb-5">
                {title}
              </h2>
              <p className="text-muted text-lg leading-[1.7] mb-9 max-w-xl">{description}</p>
              <div className="flex flex-col sm:flex-row gap-4">
                <PrimaryButton href={primary.href} location={location} label={primary.label}>
                  {primary.label}
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-150" />
                </PrimaryButton>
                {secondary ? (
                  <SecondaryButton href={secondary.href} location={location} label={secondary.label}>
                    {secondary.href.startsWith('tel:') ? <Phone size={16} aria-hidden="true" /> : null}
                    {secondary.label}
                  </SecondaryButton>
                ) : null}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
