'use client';
import { useEffect, useState } from 'react';
import { CONSENT_EVENT, getConsent, OPEN_CONSENT_EVENT } from '@/lib/consent';
import { GUIDE_FORM_DONE } from './GuideForm';
import { LEAD_EVENT } from '../guide/GuideLeadForm';

// Phones only: a slim bar to the form once the hero button has scrolled away. Hidden while the
// form is on screen, after a successful request, and while the cookie banner is open (so the two
// never overlap). Reads the banner's state through the consent events; it doesn't change them.

export function GuideStickyBar({ heroCtaId, formId, label = 'Receber o guia gratuito' }: { heroCtaId: string; formId: string; label?: string }) {
  const [pastHero, setPastHero] = useState(false);
  const [formVisible, setFormVisible] = useState(false);
  const [bannerOpen, setBannerOpen] = useState(true);
  const [done, setDone] = useState(false);

  useEffect(() => {
    // Read in the next frame: the stored choice only exists on the device.
    const frame = requestAnimationFrame(() => setBannerOpen(getConsent() === null));
    const closed = () => setBannerOpen(false);
    const reopened = () => setBannerOpen(true);
    const finished = () => setDone(true);
    window.addEventListener(CONSENT_EVENT, closed);
    window.addEventListener(OPEN_CONSENT_EVENT, reopened);
    window.addEventListener(GUIDE_FORM_DONE, finished);
    window.addEventListener(LEAD_EVENT, finished);

    const hero = document.getElementById(heroCtaId);
    const form = document.getElementById(formId);
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.target === hero) setPastHero(!entry.isIntersecting && entry.boundingClientRect.top < 0);
        if (entry.target === form) setFormVisible(entry.isIntersecting);
      }
    });
    if (hero) observer.observe(hero);
    if (form) observer.observe(form);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener(CONSENT_EVENT, closed);
      window.removeEventListener(OPEN_CONSENT_EVENT, reopened);
      window.removeEventListener(GUIDE_FORM_DONE, finished);
      window.removeEventListener(LEAD_EVENT, finished);
    };
  }, [heroCtaId, formId]);

  const show = pastHero && !formVisible && !bannerOpen && !done;

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#182848] pb-[env(safe-area-inset-bottom)] transition-[transform,opacity] duration-200 md:hidden ${show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-full opacity-0'}`}
      aria-hidden={!show}
    >
      <a
        href={'#' + formId}
        tabIndex={show ? 0 : -1}
        className="flex h-[52px] w-full items-center justify-center text-[16px] font-semibold text-white"
      >
        {label}
      </a>
    </div>
  );
}
