'use client';

import { useState, useEffect } from 'react';

export function CookieBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('kf_cookie_consent');
    if (!consent) {
      setShow(true);
    } else if (consent === 'granted' && typeof window !== 'undefined' && window.gtag) {
      window.gtag('consent', 'update', {
        analytics_storage: 'granted',
        ad_storage: 'denied',
      });
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('kf_cookie_consent', 'granted');
    setShow(false);
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('consent', 'update', {
        analytics_storage: 'granted',
        ad_storage: 'denied',
      });
    }
  };

  const handleDecline = () => {
    localStorage.setItem('kf_cookie_consent', 'denied');
    setShow(false);
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('consent', 'update', {
        analytics_storage: 'denied',
        ad_storage: 'denied',
      });
    }
  };

  if (!show) return null;

  return (
    <div className="fixed bottom-0 inset-x-0 z-50 p-4 sm:p-6 bg-panel text-ink border-t border-line shadow-[0_-12px_40px_rgba(0,0,0,0.45)]">
      <div className="max-w-site mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="text-xs sm:text-sm text-muted leading-relaxed max-w-3xl">
          <strong className="text-ink">Sütiket használunk</strong> a látogatottság mérésére (Google Analytics), csak
          az Ön hozzájárulása után. Személyes adatot (név, telefon, e-mail) a mérőkódok nem továbbítanak.{' '}
          <a href="/adatvedelem" className="text-accent underline underline-offset-2 hover:no-underline">
            Adatvédelmi tájékoztató
          </a>
        </div>
        <div className="flex items-center gap-3 shrink-0 w-full sm:w-auto">
          <button
            onClick={handleDecline}
            className="w-1/2 sm:w-auto px-4 py-2 text-xs font-medium border border-line text-ink rounded-[4px] hover:border-silver/50 transition-colors text-center"
          >
            Elutasítom
          </button>
          <button
            onClick={handleAccept}
            className="w-1/2 sm:w-auto px-5 py-2 text-xs font-semibold bg-accent hover:bg-accent-hover text-white rounded-[4px] transition-colors text-center"
          >
            Elfogadom
          </button>
        </div>
      </div>
    </div>
  );
}
