'use client';
import Image from 'next/image';
import { useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Plus } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';

// Team: three portraits. Each one "resolves" from a grid of brand-coloured pixels when it comes
// into view, and a tap on the card opens one short line about what the person does. On phones
// the row is a native swipe carousel (scroll-snap, so it follows the finger without any script);
// from md up it is a three-column grid. No timers, nothing moves unless the visitor does.

const COLS = 8;
const ROWS = 10;
const PIXEL_COLORS = ['#3355FF', '#FFD23F', '#88B8F0', '#182848'];
// deterministic, so the server and the browser render the same cells
const PIXELS = Array.from({ length: COLS * ROWS }, (_, i) => {
  const hash = ((i * 2654435761) >>> 0) % 1000;
  return { color: PIXEL_COLORS[hash % PIXEL_COLORS.length], delay: (hash / 1000) * 0.55 + (i % COLS) * 0.02 };
});

type Member = { name: string; role: string; focus: string; img: string };

function Card({ m, index }: { m: Member; index: number }) {
  const reduced = useReducedMotion();
  const [open, setOpen] = useState(false);
  return (
    <motion.li
      initial={reduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="w-[74%] shrink-0 snap-center sm:w-[60%] md:w-auto"
    >
      <motion.div
        initial="cover"
        whileInView="clear"
        viewport={{ once: true, amount: 0.4 }}
        className="relative overflow-hidden rounded-3xl bg-[#FFD23F]"
      >
        <Image src={m.img} alt={`${m.name}, ${m.role}`} width={1122} height={1402} quality={85} sizes="(max-width: 768px) 74vw, 380px" className="block h-auto w-full" />
        {!reduced && (
          <span className="pointer-events-none absolute inset-0 grid" style={{ gridTemplateColumns: `repeat(${COLS}, 1fr)`, gridTemplateRows: `repeat(${ROWS}, 1fr)` }} aria-hidden="true">
            {PIXELS.map((p, i) => (
              <motion.span
                key={i}
                variants={{ cover: { opacity: 1 }, clear: { opacity: 0, transition: { duration: 0.25, delay: 0.15 + p.delay } } }}
                style={{ backgroundColor: p.color }}
              />
            ))}
          </span>
        )}
      </motion.div>

      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        aria-expanded={open}
        className="mt-3 flex min-h-12 w-full items-center justify-between gap-3 rounded-2xl bg-white px-4 py-2 text-left dark:bg-white/[0.06]"
      >
        <span>
          <span className="block text-[18px] font-semibold leading-[24px] tracking-[-0.36px] text-[#182848] dark:text-white">{m.name}</span>
          <span className="block text-[14px] leading-[18px] text-[#182848]/70 dark:text-white/65">{m.role}</span>
        </span>
        <motion.span animate={{ rotate: open ? 45 : 0 }} transition={{ duration: 0.2 }} className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#3355FF] text-white">
          <Plus className="h-4 w-4" aria-hidden="true" />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.p
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="overflow-hidden px-1 pt-2 text-[15px] leading-[22px] text-[#182848]/80 dark:text-white/75"
          >
            {m.focus}
          </motion.p>
        )}
      </AnimatePresence>
    </motion.li>
  );
}

export function TeamCards({ members }: { members: Member[] }) {
  const { t } = useLanguage();
  const rowRef = useRef<HTMLUListElement>(null);
  const [slide, setSlide] = useState(0);
  const onScroll = () => {
    const row = rowRef.current;
    const first = row?.firstElementChild as HTMLElement | null;
    if (row && first) setSlide(Math.min(members.length - 1, Math.round(row.scrollLeft / (first.offsetWidth + 12))));
  };
  return (
    <div>
      <ul
        ref={rowRef}
        onScroll={onScroll}
        aria-label={t('team.short')}
        className="-mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 no-scrollbar md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0"
      >
        {members.map((m, i) => <Card key={m.name} m={m} index={i} />)}
      </ul>
      <div className="mt-4 flex justify-center gap-1.5 md:hidden" aria-hidden="true">
        {members.map((m, i) => (
          <span key={m.name} className={`h-1.5 rounded-sm transition-all duration-300 ${slide === i ? 'w-6 bg-[#3355FF]' : 'w-1.5 bg-[#182848]/25 dark:bg-white/25'}`}></span>
        ))}
      </div>
    </div>
  );
}
