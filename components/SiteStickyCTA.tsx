'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { CONSENT_EVENT, getConsent, OPEN_CONSENT_EVENT } from '@/lib/consent';
import { useLanguage } from '@/lib/i18n';

// Phones only: a slim bar that keeps the one action of the site (ask for the free diagnosis)
// within reach. It appears after the first screen, and steps aside while the closing call to
// action (#fecho-cta) is on screen and while the cookie banner is open, so they never overlap.

export function SiteStickyCTA({ href = '/contact' }: { href?: string }) {
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [closingVisible, setClosingVisible] = useState(false);
  const [bannerOpen, setBannerOpen] = useState(true);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setBannerOpen(getConsent() === null));
    const onScroll = () => setScrolled(window.scrollY > 520);
    onScroll();
    const closed = () => setBannerOpen(false);
    const reopened = () => setBannerOpen(true);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener(CONSENT_EVENT, closed);
    window.addEventListener(OPEN_CONSENT_EVENT, reopened);
    const target = document.getElementById('fecho-cta');
    const observer = new IntersectionObserver(([entry]) => setClosingVisible(entry.isIntersecting), { threshold: 0.15 });
    if (target) observer.observe(target);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener(CONSENT_EVENT, closed);
      window.removeEventListener(OPEN_CONSENT_EVENT, reopened);
    };
  }, []);

  const show = scrolled && !closingVisible && !bannerOpen;

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 bg-[#3355FF] pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_30px_-12px_rgba(24,40,72,0.4)] transition-[transform,opacity] duration-200 md:hidden ${show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-full opacity-0'}`}
      aria-hidden={!show}
    >
      <Link
        href={href}
        tabIndex={show ? 0 : -1}
        className="flex h-[52px] w-full items-center justify-center text-[16px] font-semibold tracking-[-0.24px] text-white"
      >
        {t('sticky.cta')}
      </Link>
    </div>
  );
}
