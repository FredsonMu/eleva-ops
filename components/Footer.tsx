'use client';
import Image from 'next/image';
import { ArrowUpRight, Instagram } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';
import Link from 'next/link';
import { BrandText } from './Brand';
import { Wordmark } from './Wordmark';
import { Reveal } from './Reveal';
import { Plus, Sparkle, ZigZag } from './Deco';
import { openConsentSettings } from '@/lib/consent';

// Closing call to action on an electric-blue panel (the page's last chance to convert), then a
// black bar with the links. `cta={false}` drops the panel on pages with a goal of their own.

export function Footer({ cta = true }: { cta?: boolean } = {}) {
  const { t } = useLanguage();
  const links = [
    { href: '/solutions', label: t('nav.expertise') },
    { href: '/method', label: t('nav.method') },
    { href: '/about', label: t('nav.about') },
    { href: '/guides', label: t('nav.guides') },
    { href: '/contact', label: t('nav.contactPage') },
    { href: '/privacy-policy', label: t('footer.privacy') },
  ];
  const points = t('footer.points').split('|');

  return (
    <footer className="relative bg-transparent pt-10 md:pt-16">
      {cta && (
        <div className="mx-auto max-w-6xl px-3 sm:px-5 md:px-6">
          <Reveal y={30} duration={0.8} className="relative overflow-hidden rounded-3xl bg-[#3355FF] px-6 py-14 text-center text-white sm:px-10 md:py-24">
            <Sparkle tone="yellow" className="left-6 top-6 h-8 w-8 md:left-14 md:top-12 md:h-12 md:w-12" />
            <Plus tone="white" className="right-8 top-10 h-4 w-4 md:right-20" />
            <ZigZag tone="coral" className="bottom-6 right-6 hidden h-4 w-20 md:block" />
            <div id="fecho-cta">
              <span className="text-[14px] font-medium uppercase tracking-[0.02em] text-white/80">{t('footer.label')}</span>
              <h2 className="mx-auto mt-3 max-w-3xl text-balance text-[32px] font-semibold leading-[36px] tracking-[-0.96px] md:text-[48px] md:leading-[52px] md:tracking-[-1.44px]">
                {t('footer.title1')} <span className="text-[#FFD23F]">{t('footer.title2')}</span>
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-pretty text-[18px] leading-[28px] tracking-[-0.36px] text-white/90">{t('footer.desc')}</p>
              <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
                <Link href="/contact" className="group inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-[#FFD23F] px-7 text-[16px] font-semibold tracking-[-0.24px] text-[#182848] transition-colors hover:bg-[#FFDB66]">
                  {t('footer.contact')}
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
                <a href="mailto:contact@elevaops.com" className="inline-flex min-h-[52px] items-center justify-center rounded-full border border-white/35 px-7 text-[16px] font-medium tracking-[-0.24px] text-white transition-colors hover:bg-white/10">
                  contact@elevaops.com
                </a>
              </div>
              <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-[14px] leading-[18px] text-white/85">
                {points.map(p => <li key={p}>{p}</li>)}
              </ul>
            </div>
          </Reveal>
        </div>
      )}

      {/* black bar */}
      <div className="mt-10 bg-[#0B0D14] text-white md:mt-16">
        <div className="mx-auto max-w-6xl px-5 pb-12 pt-10 md:px-6 md:pt-12">
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <span className="flex items-center gap-3">
              <Image src="/logo-mark-white.png" alt="" width={265} height={210} className="h-6 w-auto" />
              <Wordmark className="h-4 w-auto text-white" />
            </span>
            <nav className="flex flex-wrap gap-x-6 gap-y-2 text-[14px] text-white/70">
              {links.map(l => (
                <Link key={l.href} href={l.href} className="inline-flex min-h-8 items-center transition-colors hover:text-white">{l.label}</Link>
              ))}
              <button type="button" onClick={openConsentSettings} className="inline-flex min-h-8 items-center transition-colors hover:text-white">{t('footer.cookies')}</button>
              <a href="https://www.instagram.com/elevaops/" target="_blank" rel="noopener noreferrer" className="flex min-h-8 items-center gap-1.5 transition-colors hover:text-white">
                <Instagram className="h-4 w-4" aria-hidden="true" />Instagram
              </a>
            </nav>
          </div>
          <p className="mt-8 text-[14px] text-white/55"><BrandText text={t('footer.rights')} /></p>
        </div>
      </div>
    </footer>
  );
}
