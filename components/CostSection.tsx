'use client';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';
import { Reveal } from './Reveal';

// Right after the hero: what manual work costs, in numbers the reader can check. Electric-blue
// block, yellow only as the highlight. The figures come from Factorial (2025) and Eurostat (2025).

const COPY = {
  pt: {
    label: 'O custo do trabalho manual',
    title: 'Cada pessoa perde cerca de 7 horas por semana em tarefas repetitivas.',
    stats: [
      ['7 h', 'por semana, por pessoa, em tarefas que um sistema podia fazer'],
      ['320 h', 'por ano, por pessoa, a copiar, procurar e confirmar informação'],
      ['≈ 6 000 €', 'por pessoa e por ano, ao custo médio da hora de trabalho na UE'],
    ],
    source: 'Fontes: Factorial (2025), Eurostat (2025). Estimativa: 7 h × 47 semanas × 19,4 €/h.',
    cta: 'Ver quanto poupa a sua equipa',
  },
  en: {
    label: 'The cost of manual work',
    title: 'Each person loses about 7 hours a week to repetitive tasks.',
    stats: [
      ['7 h', 'a week, per person, on tasks a system could do'],
      ['320 h', 'a year, per person, copying, searching and confirming information'],
      ['≈ €6,000', 'per person per year, at the average EU hourly labour cost'],
    ],
    source: 'Sources: Factorial (2025), Eurostat (2025). Estimate: 7 h × 47 weeks × €19.4/h.',
    cta: 'See what your team would save',
  },
} as const;

export function CostSection() {
  const { language } = useLanguage();
  const c = COPY[language === 'pt' ? 'pt' : 'en'];
  return (
    <section className="py-6 md:py-10">
      <div className="mx-auto max-w-6xl px-3 sm:px-5 md:px-6">
        <Reveal y={30} duration={0.8} className="rounded-3xl bg-[#3355FF] px-6 py-12 text-white sm:px-10 md:px-14 md:py-20">
          <span className="text-[14px] font-medium uppercase tracking-[0.02em] text-white/80">{c.label}</span>
          <h2 className="mt-3 max-w-3xl text-balance text-[24px] font-semibold leading-[32px] tracking-[-0.48px] md:text-[40px] md:leading-[44px] md:tracking-[-1.2px]">{c.title}</h2>
          <dl className="mt-10 grid grid-cols-1 gap-8 md:mt-14 md:grid-cols-3 md:gap-10">
            {c.stats.map(([n, d]) => (
              <div key={n} className="border-t border-white/30 pt-5">
                <dt className="text-[44px] font-semibold leading-[48px] tracking-[-1.32px] text-[#FFD23F] md:text-[56px] md:leading-[60px]">{n}</dt>
                <dd className="mt-2 max-w-[18rem] text-[16px] leading-[24px] text-white/90">{d}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-10 text-[14px] leading-[18px] text-white/75">{c.source}</p>
          <Link href="/contact" className="group mt-6 inline-flex min-h-[52px] items-center gap-2 rounded-full bg-[#FFD23F] px-7 text-[16px] font-semibold tracking-[-0.24px] text-[#182848] transition-colors hover:bg-[#FFDB66]">
            {c.cta}<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
