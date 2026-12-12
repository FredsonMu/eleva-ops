'use client';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react';
import { siGmail, siGooglecalendar, siGooglesheets, siStripe, siWhatsapp, type SimpleIcon } from 'simple-icons';
import { useLanguage } from '@/lib/i18n';
import { SOLUTIONS_COPY } from '../SolutionsDetail';
import { HeroCopy, HeroSection, rise, stagePanel } from './HeroKit';
import { GridLines } from '../Deco';
import { BrandMark } from '../BrandMark';

// /solutions: copy on the left; on the right a blue panel where a working day goes by as a feed.
// Each line is one thing the systems did on their own, tagged with the solution that did it,
// and a new one slides in from the top every few seconds while the panel is on screen. Below it,
// three plain links jump to each solution. A fine grid replaces the pixel corner used elsewhere.

const TICK_MS = 2600;
const VISIBLE = 4;

type Event = { icon: SimpleIcon; text: string; area: 0 | 1 | 2; time: string };

const COPY = {
  pt: {
    label: 'Soluções', title: 'Software à medida, automação e agentes de IA.',
    lead: 'Desenhado à volta do seu processo e ligado às ferramentas que já usa.', secondary: 'Ver o método',
    panel: 'Hoje, sem ninguém mexer', jump: 'Ir para',
    events: [
      { icon: siGmail, text: 'Fatura do mês enviada ao cliente', area: 0, time: '09:02' },
      { icon: siWhatsapp, text: 'Pergunta sobre horários respondida', area: 2, time: '09:14' },
      { icon: siGooglesheets, text: 'Mapa de projetos atualizado', area: 1, time: '09:31' },
      { icon: siGooglecalendar, text: 'Reunião marcada para quinta, 15:00', area: 2, time: '10:05' },
      { icon: siStripe, text: 'Pagamento recebido e registado', area: 0, time: '10:48' },
      { icon: siGmail, text: 'Documentos pedidos ao novo cliente', area: 0, time: '11:20' },
    ] as Event[],
  },
  en: {
    label: 'Solutions', title: 'Custom software, automation and AI agents.',
    lead: 'Designed around your process and connected to the tools you already use.', secondary: 'See the method',
    panel: 'Today, with no one touching it', jump: 'Go to',
    events: [
      { icon: siGmail, text: 'Monthly invoice sent to the client', area: 0, time: '09:02' },
      { icon: siWhatsapp, text: 'Question about opening hours answered', area: 2, time: '09:14' },
      { icon: siGooglesheets, text: 'Project board updated', area: 1, time: '09:31' },
      { icon: siGooglecalendar, text: 'Meeting booked for Thursday, 3 pm', area: 2, time: '10:05' },
      { icon: siStripe, text: 'Payment received and recorded', area: 0, time: '10:48' },
      { icon: siGmail, text: 'Documents requested from new client', area: 0, time: '11:20' },
    ] as Event[],
  },
} as const;

const AREA_TONE = ['bg-[#FFD23F] text-[#182848]', 'bg-white text-[#3355FF]', 'bg-[#88B8F0] text-[#182848]'];

export function SolutionsHero() {
  const { language } = useLanguage();
  const lang = language === 'pt' ? 'pt' : 'en';
  const c = COPY[lang];
  const s = SOLUTIONS_COPY[lang];
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const [head, setHead] = useState(VISIBLE - 1);

  useEffect(() => {
    if (!inView || reduced) return;
    const id = window.setInterval(() => setHead(h => h + 1), TICK_MS);
    return () => window.clearInterval(id);
  }, [inView, reduced]);

  // newest first; `head` keeps growing so every row gets a fresh key when it enters
  const rows = Array.from({ length: VISIBLE }, (_, k) => {
    const n = head - k;
    return { n, ev: c.events[((n % c.events.length) + c.events.length) % c.events.length] };
  });

  return (
    <HeroSection>
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <HeroCopy label={c.label} title={c.title} lead={c.lead} secondary={{ href: '/method', label: c.secondary }} />

        <div className="hero-rise" style={rise(280)}>
          <div ref={ref} className={`relative overflow-hidden p-5 md:p-7 ${stagePanel}`}>
            <GridLines tone="white" fade="center" />
            <p className="relative flex items-center gap-2 text-[14px] font-medium text-white/85">
              <span className="relative flex h-2 w-2">
                {!reduced && <span className="absolute inline-flex h-full w-full animate-ping rounded-[2px] bg-[#FFD23F] opacity-70"></span>}
                <span className="relative inline-flex h-2 w-2 rounded-[2px] bg-[#FFD23F]"></span>
              </span>
              {c.panel}
            </p>
            <ul className="relative mt-5 flex h-[19rem] flex-col gap-2.5 overflow-hidden md:h-[20rem]" aria-live="off">
              <AnimatePresence initial={false}>
                {rows.map(({ n, ev }) => (
                  <motion.li
                    key={n}
                    layout={!reduced}
                    initial={{ opacity: 0, y: -24, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, transition: { duration: 0.2 } }}
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3.5 shadow-[0_12px_24px_-16px_rgba(0,20,80,0.55)]"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EDEDF0]">
                      <BrandMark icon={ev.icon} className="h-[18px] w-[18px]" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[15px] font-medium leading-[20px] text-[#182848]">{ev.text}</span>
                      <span className="mt-0.5 block text-[12px] leading-[16px] text-[#182848]/60">{ev.time}</span>
                    </span>
                    <span className={`shrink-0 rounded-md px-2 py-1 text-[11px] font-semibold ${AREA_TONE[ev.area]} ${ev.area === 1 ? 'ring-1 ring-[#3355FF]/30' : ''}`}>
                      {s.services[ev.area].tag}
                    </span>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
          </div>

          <nav aria-label={c.jump} className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
            {s.services.map(sv => (
              <a key={sv.id} href={`#${sv.id}`} className="inline-flex min-h-11 items-center text-[15px] font-semibold text-[#3355FF] underline-offset-4 hover:underline dark:text-[#88B8F0]">
                {sv.tag} ↓
              </a>
            ))}
          </nav>
        </div>
      </div>
    </HeroSection>
  );
}
