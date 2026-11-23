'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, Phone, X } from 'lucide-react';
import { Logo } from './Logo';
import { trackPhoneClick, trackCtaClick } from '@/lib/gtag';
import { navItems, PHONE_DISPLAY, PHONE_HREF } from '@/lib/routes';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-16 border-b border-line/60 bg-[#0A0A0C]/85 backdrop-blur-xl">
      <div className="max-w-site mx-auto px-6 h-full">
        <div className="flex items-center justify-between gap-4 h-full">
          <Logo />

          <nav className="hidden lg:flex items-center gap-5 text-sm text-muted">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="hover:text-ink transition-colors duration-150 py-1 whitespace-nowrap">
                {item.name}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={PHONE_HREF}
              onClick={() => trackPhoneClick('header')}
              className="hidden xl:inline-flex items-center gap-2 font-medium text-sm text-ink hover:text-accent transition-colors duration-150"
            >
              <Phone className="w-4 h-4 text-accent" aria-hidden="true" />
              {PHONE_DISPLAY}
            </a>
            <Link
              href="/kapcsolat"
              onClick={() => trackCtaClick('header', 'Ajánlatot kérek')}
              className="inline-flex items-center bg-accent hover:bg-accent-hover text-white px-4 py-2 rounded-[4px] font-semibold text-xs sm:text-sm transition-transform duration-150 hover:scale-[1.02] shadow-[0_0_28px_-14px_#1A6BE8]"
            >
              Ajánlatot kérek
            </Link>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded text-ink hover:bg-surface transition-colors"
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Menü bezárása' : 'Menü megnyitása'}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden bg-panel border-t border-line">
          <div className="max-w-site mx-auto px-6 py-4 space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2.5 text-sm font-medium text-ink hover:bg-surface rounded transition-colors"
              >
                {item.name}
              </Link>
            ))}
            <a
              href={PHONE_HREF}
              onClick={() => {
                trackPhoneClick('header_mobile_menu');
                setMobileMenuOpen(false);
              }}
              className="flex items-center gap-2 px-3 py-2.5 text-sm font-semibold text-accent hover:bg-surface rounded"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              Hívás: {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
