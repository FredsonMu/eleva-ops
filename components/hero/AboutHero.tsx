'use client';
import { useLanguage } from '@/lib/i18n';
import { HeroCopy } from './HeroKit';
import { Mark, Plus, Sparkle, Squiggle } from '../Deco';

// /about: the homepage hero, simplified. Centred on the page background, a two-tone title
// (the second half in grey, like the homepage's typed line), one line of context and actions.

const COPY = {
  pt: {
    label: 'Sobre nós',
    title: ['Uma equipa pequena.', 'Contacto direto.'],
    lead: 'Quem constrói o seu sistema é quem fala consigo.',
    secondary: 'Conhecer a equipa',
  },
  en: {
    label: 'About us',
    title: ['A small team.', 'Direct contact.'],
    lead: 'The people who build your system are the ones you talk to.',
    secondary: 'Meet the team',
  },
} as const;

export function AboutHero() {
  const { language } = useLanguage();
  const c = COPY[language === 'pt' ? 'pt' : 'en'];

  return (
    <section className="relative flex min-h-[64vh] items-center overflow-x-clip bg-transparent pt-32 pb-16 md:pt-40 md:pb-24">
      <Sparkle tone="blue" className="left-[8%] top-36 h-9 w-9 md:left-[14%] md:h-12 md:w-12" />
      <Plus tone="coral" className="right-[10%] top-44 h-5 w-5 md:right-[16%]" />
      <Squiggle tone="blue" className="bottom-16 left-[12%] hidden h-5 w-24 md:block" />
      <Sparkle tone="yellow" className="bottom-20 right-[8%] h-8 w-8 md:right-[14%] md:h-11 md:w-11" />
      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 md:px-6">
        <HeroCopy
          align="center"
          label={c.label}
          title={<>{c.title[0]}<br /><Mark>{c.title[1]}</Mark></>}
          lead={c.lead}
          secondary={{ href: '#equipa', label: c.secondary }}
          titleSize="text-[clamp(2.75rem,7vw,5.5rem)]"
        />
      </div>
    </section>
  );
}
