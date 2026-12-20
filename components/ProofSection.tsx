'use client';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';
import { Reveal } from './Reveal';
import { DemoVideo } from './waitlist/DemoVideo';

// Proof of work: LegalOps, our own product (in development, not in use yet), with its demo.
const COPY = {
  pt: {
    label: 'Um produto nosso, em desenvolvimento',
    title: 'LegalOps: a gestão de um escritório de advogados num só sistema.',
    lead: 'Estamos a desenhar e a programar o LegalOps de raiz, com o mesmo método que usamos nos projetos à medida. Veja no vídeo como funciona.',
    points: ['Processos, prazos e documentos num só sítio', 'Automação dos passos repetidos', 'Tarefas com responsável e estado à vista'],
    cta: 'Conhecer o LegalOps',
    talk: 'Quer algo parecido para a sua empresa?',
    talkCta: 'Falar connosco',
  },
  en: {
    label: 'Our own product, in development',
    title: 'LegalOps: running a law firm from one system.',
    lead: 'We are designing and building LegalOps from scratch, with the same method we use in custom projects. Watch the video to see how it works.',
    points: ['Cases, deadlines and documents in one place', 'Repeated steps automated', 'Tasks with an owner and a visible status'],
    cta: 'Meet LegalOps',
    talk: 'Want something similar for your company?',
    talkCta: 'Talk to us',
  },
} as const;

export function ProofSection() {
  const { language } = useLanguage();
  const c = COPY[language === 'pt' ? 'pt' : 'en'];
  return (
    <section className="py-12 md:py-20">
      <div className="mx-auto max-w-6xl px-5 md:px-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal y={24} className="lg:col-span-5">
            <span className="text-[14px] font-medium uppercase tracking-[0.02em] text-[#3355FF] dark:text-[#88B8F0]">{c.label}</span>
            <h2 className="mt-3 text-balance text-[24px] font-semibold leading-[32px] tracking-[-0.48px] text-[#182848] dark:text-white md:text-[32px] md:leading-[40px] md:tracking-[-0.96px]">{c.title}</h2>
            <p className="mt-4 text-[18px] leading-[28px] tracking-[-0.36px] text-[#182848]/80 dark:text-white/75">{c.lead}</p>
            <ul className="mt-6 flex flex-col gap-2.5">
              {c.points.map(p => (
                <li key={p} className="flex gap-3 text-[16px] leading-[24px] text-[#182848] dark:text-white">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-[3px] bg-[#FFD23F] ring-1 ring-[#182848]/20 dark:ring-0" aria-hidden="true"></span>{p}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link href="/legalops" className="group inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-[#3355FF] px-7 text-[16px] font-semibold tracking-[-0.24px] text-white transition-colors hover:bg-[#2443E6]">
                {c.cta}<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
              <Link href="/contact" className="inline-flex min-h-[52px] items-center justify-center rounded-full border border-[#182848]/25 px-7 text-[16px] font-medium text-[#182848] transition-colors hover:bg-[#182848]/[0.05] dark:border-white/25 dark:text-white dark:hover:bg-white/10">
                {c.talkCta}
              </Link>
            </div>
          </Reveal>
          <Reveal y={30} delay={0.1} className="lg:col-span-7">
            <div className="rounded-3xl bg-[#3355FF] p-3 md:p-5">
              <DemoVideo />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
