'use client';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react';

// Team: three small portrait cards that keep rotating, slowly, like a turntable. The card in
// front is full size and the two behind sit smaller to each side; every ROTATE_MS they all move
// one place (spring motion, so it feels physical). It runs only while on screen, pauses on hover
// or touch, and a tap on a side card brings it to the front. The name and role of the card in
// front fade in below. Each portrait first resolves from brand-coloured pixels.

const ROTATE_MS = 3200;
const COLS = 6;
const ROWS = 8;
const PIXEL_COLORS = ['#3355FF', '#FFD23F', '#88B8F0', '#182848'];
const PIXELS = Array.from({ length: COLS * ROWS }, (_, i) => {
  const hash = ((i * 2654435761) >>> 0) % 1000;
  return { color: PIXEL_COLORS[hash % PIXEL_COLORS.length], delay: (hash / 1000) * 0.5 };
});

// slot -1 = left, 0 = front, 1 = right
const SLOT = {
  '-1': { x: '-68%', scale: 0.78, opacity: 0.55, zIndex: 1 },
  '0': { x: '0%', scale: 1, opacity: 1, zIndex: 3 },
  '1': { x: '68%', scale: 0.78, opacity: 0.55, zIndex: 1 },
} as const;

type Member = { name: string; role: string; focus: string; img: string };

export function TeamCards({ members }: { members: Member[] }) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const [front, setFront] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = members.length;

  useEffect(() => {
    if (!inView || paused || reduced) return;
    const id = window.setInterval(() => setFront(f => (f + 1) % n), ROTATE_MS);
    return () => window.clearInterval(id);
  }, [inView, paused, reduced, n]);

  const slotOf = (i: number) => {
    const d = (i - front + n) % n;
    return d === 0 ? 0 : d === 1 ? 1 : -1;
  };
  const m = members[front];

  return (
    <div ref={ref} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="relative mx-auto h-[300px] max-w-[560px] sm:h-[340px]">
        {members.map((mb, i) => {
          const slot = slotOf(i);
          return (
            <motion.button
              key={mb.name}
              type="button"
              onClick={() => setFront(i)}
              aria-label={`${mb.name}, ${mb.role}`}
              aria-pressed={slot === 0}
              initial={false}
              animate={SLOT[String(slot) as keyof typeof SLOT]}
              transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 90, damping: 18, mass: 0.9 }}
              className="absolute left-1/2 top-0 w-[46%] max-w-[230px] -translate-x-1/2 overflow-hidden rounded-3xl bg-[#FFD23F] shadow-[0_24px_40px_-24px_rgba(24,40,72,0.55)]"
            >
              <motion.span initial="cover" whileInView="clear" viewport={{ once: true, amount: 0.4 }} className="relative block">
                <Image src={mb.img} alt="" width={1122} height={1402} sizes="230px" className="block h-auto w-full" />
                {!reduced && (
                  <span className="pointer-events-none absolute inset-0 grid" style={{ gridTemplateColumns: `repeat(${COLS}, 1fr)`, gridTemplateRows: `repeat(${ROWS}, 1fr)` }} aria-hidden="true">
                    {PIXELS.map((p, k) => (
                      <motion.span key={k} variants={{ cover: { opacity: 1 }, clear: { opacity: 0, transition: { duration: 0.25, delay: 0.1 + i * 0.15 + p.delay } } }} style={{ backgroundColor: p.color }} />
                    ))}
                  </span>
                )}
              </motion.span>
            </motion.button>
          );
        })}
      </div>

      <div className="mt-5 h-14 text-center" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={m.name} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3 }}>
            <p className="text-[18px] font-semibold leading-[24px] tracking-[-0.36px] text-[#182848] dark:text-white">{m.name}</p>
            <p className="mt-0.5 text-[14px] leading-[18px] text-[#182848]/70 dark:text-white/65">{m.role}</p>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="mt-2 flex justify-center gap-1.5" aria-hidden="true">
        {members.map((mb, i) => (
          <span key={mb.name} className={`h-1.5 rounded-sm transition-all duration-500 ${front === i ? 'w-6 bg-[#3355FF]' : 'w-1.5 bg-[#182848]/25 dark:bg-white/25'}`}></span>
        ))}
      </div>
    </div>
  );
}
