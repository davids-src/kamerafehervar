'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Phone, X } from 'lucide-react';
import { Logo } from './Logo';
import { trackPhoneClick, trackCtaClick } from '@/lib/gtag';
import { navItems, PHONE_DISPLAY, PHONE_HREF } from '@/lib/routes';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-16 border-b border-line/70 bg-[#0B0D12]/90 backdrop-blur-xl">
      <div className="max-w-site mx-auto px-4 sm:px-6 h-full">
        <div className="flex items-center justify-between gap-3 h-full">
          <div className="shrink-0">
            <Logo />
          </div>

          <nav aria-label="Fő navigáció" className="hidden xl:flex items-center gap-3.5 text-[13px] text-muted">
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`transition-colors duration-150 py-1 whitespace-nowrap ${
                    active ? 'text-ink font-semibold' : 'hover:text-ink'
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href={PHONE_HREF}
              onClick={() => trackPhoneClick('header')}
              className="hidden 2xl:inline-flex items-center gap-1.5 font-medium text-xs text-ink hover:text-accent transition-colors duration-150 whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
              {PHONE_DISPLAY}
            </a>
            <Link
              href="/kapcsolat"
              onClick={() => trackCtaClick('header', 'Ajánlatot kérek')}
              className="inline-flex items-center bg-accent hover:bg-accent-hover text-white px-3.5 py-2 rounded-[4px] font-semibold text-xs sm:text-sm transition-transform duration-150 hover:scale-[1.02] shadow-[0_0_28px_-14px_#1A6BE8] whitespace-nowrap"
            >
              Ajánlatot kérek
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 rounded text-ink hover:bg-surface transition-colors"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileMenuOpen ? 'Menü bezárása' : 'Menü megnyitása'}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobil navigáció"
          className="xl:hidden bg-panel border-t border-line shadow-2xl"
        >
          <div className="max-w-site mx-auto px-6 py-4 space-y-1 max-h-[calc(100vh-4rem)] overflow-y-auto">
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-3 py-2.5 text-sm font-medium rounded transition-colors ${
                    active ? 'bg-surface text-accent font-semibold' : 'text-ink hover:bg-surface'
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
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
        </nav>
      )}
    </header>
  );
}
