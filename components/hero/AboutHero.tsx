'use client';
import { useLanguage } from '@/lib/i18n';
import { HeroCopy } from './HeroKit';
import { PixelField } from '../Deco';

// /about: the homepage hero, simplified. Centred on the page background, a two-tone title
// (the second half in grey, like the homepage's typed line), one line of context and actions.

const COPY = {
  pt: {
    label: 'Sobre nós',
    title: ['Quem vai construir', 'o seu sistema.'],
    lead: 'Conheça as pessoas que vão perceber o seu processo e construir a solução consigo.',
    secondary: 'Conhecer a equipa',
  },
  en: {
    label: 'About us',
    title: ['Who will build', 'your system.'],
    lead: 'Meet the people who will learn your process and build the solution with you.',
    secondary: 'Meet the team',
  },
} as const;

export function AboutHero() {
  const { language } = useLanguage();
  const c = COPY[language === 'pt' ? 'pt' : 'en'];

  return (
    <section className="relative flex min-h-[64vh] items-center overflow-x-clip bg-transparent pt-32 pb-16 md:pt-40 md:pb-24">
      <PixelField tone="blue" corner="br" className="bottom-0 right-0 h-32 w-48 md:h-56 md:w-[22rem]" />
      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 md:px-6">
        <HeroCopy
          align="center"
          label={c.label}
          title={<>{c.title[0]}<br /><span className="text-[#3355FF] dark:text-[#88B8F0]">{c.title[1]}</span></>}
          lead={c.lead}
          secondary={{ href: '#equipa', label: c.secondary }}
          titleSize="text-[clamp(2.75rem,7vw,5.5rem)]"
        />
      </div>
    </section>
  );
}
