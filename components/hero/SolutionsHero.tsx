'use client';
import { ArrowDown } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';
import { SOLUTIONS_COPY } from '../SolutionsDetail';
import { HeroCopy, HeroSection, rise } from './HeroKit';
import { PixelField } from '../Deco';

// /solutions: the copy on the left and, on the right, an index of the three solutions that
// jumps to each one below. The product moments live only in the rows below, so nothing on the
// page is shown twice.

const COPY = {
  pt: { label: 'Soluções', title: 'Software à medida, automação e agentes de IA.', lead: 'Desenhado à volta do seu processo e ligado às ferramentas que já usa.', secondary: 'Ver o método', index: 'Três áreas, muitas vezes combinadas' },
  en: { label: 'Solutions', title: 'Custom software, automation and AI agents.', lead: 'Designed around your process and connected to the tools you already use.', secondary: 'See the method', index: 'Three areas, often combined' },
} as const;

export function SolutionsHero() {
  const { language } = useLanguage();
  const lang = language === 'pt' ? 'pt' : 'en';
  const c = COPY[lang];
  const s = SOLUTIONS_COPY[lang];
  const tones = ['bg-[#FFD23F] text-[#182848]', 'bg-[#3355FF] text-white', 'bg-[#88B8F0] text-[#182848]'];

  return (
    <HeroSection deco={<PixelField tone="blue" corner="tr" className="right-0 top-0 h-36 w-56 md:h-56 md:w-[22rem]" />}>
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <HeroCopy label={c.label} title={c.title} lead={c.lead} secondary={{ href: '/method', label: c.secondary }} />

        <nav aria-label={c.index} className="hero-rise" style={rise(280)}>
          <p className="text-[13px] font-semibold text-[#182848]/68 dark:text-white/62">{c.index}</p>
          <ol className="mt-4 flex flex-col gap-3">
            {s.services.map((sv, i) => (
              <li key={sv.id}>
                <a href={`#${sv.id}`} className="group flex items-center gap-4 rounded-2xl bg-white p-4 transition-shadow hover:shadow-[0_14px_30px_-18px_rgba(24,40,72,0.45)] dark:bg-white/[0.05] md:p-5">
                  <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl font-mono text-[14px] font-bold ${tones[i]}`}>0{i + 1}</span>
                  <span className="flex-1 text-[18px] font-semibold leading-[28px] tracking-[-0.36px] text-[#182848] dark:text-white">{sv.tag}</span>
                  <ArrowDown className="h-5 w-5 text-[#3355FF] transition-transform group-hover:translate-y-0.5 dark:text-[#88B8F0]" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </HeroSection>
  );
}
