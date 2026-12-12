'use client';
import { useLanguage } from '@/lib/i18n';
import { Reveal, useInView } from './Reveal';
import { TeamCards } from './TeamCards';
import { PixelField } from './Deco';

// /about, in the spirit of fynk's about page: a short opening with a moving line of words,
// the vision as one paragraph whose key words light up, the team (three portraits on desktop,
// one swipeable portrait at a time on mobile) and the principles as a numbered list.
// Motion is CSS only (marquee, highlight, hover), so the page stays light.

const COPY = {
  en: {
    visionLabel: 'Why we exist',
    vision: [
      'In most companies we visit, managers spend part of the week ',
      { h: 'copying data' }, ', ', { h: 'chasing documents' }, ' and answering the same questions. ',
      'We build the internal systems, automations and AI agents that handle that work, ',
      'so the time goes back to ', { h: 'clients' }, ', ', { h: 'the team' }, ' and ', { h: 'planning' }, '.',
    ],
    teamLabel: 'The team',
    teamTitle: 'Who works on your project',
    teamLead: 'From the first call to launch, you talk to the people who design and build the system.',
    valuesLabel: 'What we stand for',
    values: [
      ['We start by listening', 'Before proposing anything, we map how you work today and where time is really lost.'],
      ['The simplest thing that works', 'We build what solves the real problem, without over-engineering.'],
      ['Your team stays in control', 'People approve what matters, and we switch over only when you are ready.'],
      ['No surprises on price', 'The scope and the price are written down and agreed before we start, so you know what you are signing.'],
    ],
  },
  pt: {
    visionLabel: 'Porque existimos',
    vision: [
      'Na maioria das empresas que visitamos, quem gere passa parte da semana ',
      { h: 'a copiar dados' }, ', ', { h: 'a procurar documentos' }, ' e a responder às mesmas perguntas. ',
      'Construímos os sistemas internos, as automações e os agentes de IA que tratam desse trabalho, ',
      'para que o tempo volte aos ', { h: 'clientes' }, ', à ', { h: 'equipa' }, ' e ao ', { h: 'planeamento' }, '.',
    ],
    teamLabel: 'A equipa',
    teamTitle: 'Quem trabalha no seu projeto',
    teamLead: 'Da primeira chamada ao arranque, falará sempre com quem desenha e constrói o sistema.',
    valuesLabel: 'O que defendemos',
    values: [
      ['Começamos por ouvir', 'Antes de propor seja o que for, mapeamos como trabalha hoje e onde se perde tempo de verdade.'],
      ['O mais simples que funciona', 'Construímos o que resolve o problema real, sem complicar.'],
      ['A sua equipa mantém o controlo', 'As pessoas aprovam o que importa, e só mudamos quando estiver pronto.'],
      ['Sem surpresas no preço', 'O âmbito e o preço ficam escritos e acordados antes de começarmos, para saber exatamente o que está a assinar.'],
    ],
  },
} as const;

export function AboutView() {
  const { language, t } = useLanguage();
  const c = COPY[language === 'pt' ? 'pt' : 'en'];
  const [visionRef, visionIn] = useInView<HTMLParagraphElement>('0px 0px -20% 0px');

  const members = [
    { name: 'Eduardo', role: t('team.m1.role'), focus: t('team.m1.focus'), img: '/team/eduardo.webp' },
    { name: 'Fredson', role: t('team.m2.role'), focus: t('team.m2.focus'), img: '/team/fredson.webp' },
    { name: 'Miguel', role: t('team.m3.role'), focus: t('team.m3.focus'), img: '/team/miguel.webp' },
  ];

  let hi = 0;
  return (
    <>
      {/* vision: key words light up as the paragraph comes into view (the opening is AboutHero) */}
      <section className="pt-20 pb-16 md:pt-28 md:pb-24">
        <div className="mx-auto max-w-4xl px-5 md:px-6">
          <span className="text-[13px] font-semibold text-[#182848]/68 dark:text-white/62">{c.visionLabel}</span>
          <p ref={visionRef} className={`mt-4 font-sans text-[clamp(1.4rem,2.8vw,2.2rem)] leading-[1.35] tracking-tight font-semibold text-[#182848]/68 dark:text-white/62 ${visionIn ? 'is-lit' : ''}`}>
            {c.vision.map((part, i) =>
              typeof part === 'string'
                ? <span key={i}>{part}</span>
                : <span key={i} className="about-hi" style={{ transitionDelay: `${300 + hi++ * 160}ms` }}>{part.h}</span>,
            )}
          </p>
        </div>
      </section>

      {/* team */}
      <section id="equipa" className="relative overflow-x-clip py-12 md:py-20">
        <PixelField tone="yellow" corner="tl" className="left-0 top-0 h-28 w-44 md:h-44 md:w-72" />
        <div className="relative mx-auto max-w-6xl px-5 md:px-6">
          <Reveal y={24} className="mb-8 md:mb-12">
            <span className="text-[13px] font-semibold text-[#182848]/68 dark:text-white/62">{c.teamLabel}</span>
            <h2 className="mt-3 font-sans text-[clamp(1.75rem,3.4vw,2.6rem)] leading-[1.15] tracking-tight font-semibold text-[#182848] dark:text-white">{c.teamTitle}</h2>
          </Reveal>
          <TeamCards members={members} />
        </div>
      </section>

      {/* principles as a numbered list, no cards */}
      <section className="py-12 md:py-20">
        <div className="max-w-6xl mx-auto px-5 md:px-6">
          <Reveal y={24}>
            <span className="text-[13px] font-semibold text-[#182848]/68 dark:text-white/62">{c.valuesLabel}</span>
          </Reveal>
          <ol className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-x-12">
            {c.values.map(([title, text], i) => (
              <li key={title}>
                <Reveal y={20} delay={(i % 2) * 0.08} className="group flex gap-5 border-t border-black/[0.08] dark:border-white/10 py-7">
                  <span className="font-mono text-sm font-bold text-brand transition-transform duration-500 group-hover:-translate-y-0.5">0{i + 1}</span>
                  <span>
                    <span className="block text-xl font-semibold tracking-tight text-[#182848] dark:text-white">{title}</span>
                    <span className="mt-2 block text-[15px] leading-relaxed text-[#182848]/68 dark:text-white/60">{text}</span>
                  </span>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
