'use client';
import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { BadgeCheck, Inbox, Workflow } from 'lucide-react';

// "How it works" for one solution: three steps in the landing page's card language (white card,
// coloured tiles, plain type). A small square travels along the line from input to result while
// the card is on screen, so the flow reads at a glance. Vertical on phones, horizontal from md.

const TILES = [
  { Icon: Inbox, tile: 'bg-[#FFD23F] text-[#182848]' },
  { Icon: Workflow, tile: 'bg-[#3355FF] text-white' },
  { Icon: BadgeCheck, tile: 'bg-[#88B8F0] text-[#182848]' },
];

export function HowItWorks({ title, stages, steps }: { title: string; stages: readonly string[]; steps: readonly string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.5 });
  const reduced = useReducedMotion();
  const moving = inView && !reduced;

  return (
    <div ref={ref} className="rounded-3xl bg-white p-6 dark:bg-white/[0.05] md:p-8">
      <p className="text-[14px] font-medium uppercase tracking-[0.02em] text-[#3355FF] dark:text-[#88B8F0]">{title}</p>
      <ol className="relative mt-6 grid grid-cols-1 gap-7 md:grid-cols-3 md:gap-8">
        {/* the line and the travelling square: left edge on phones, across the tiles from md */}
        <span className="absolute bottom-6 left-[21px] top-6 w-[2px] bg-[#182848]/10 dark:bg-white/15 md:bottom-auto md:left-6 md:right-6 md:top-[21px] md:h-[2px] md:w-auto" aria-hidden="true">
          {moving && (
            <>
              <motion.span
                className="absolute left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-[2px] bg-[#3355FF] md:hidden"
                initial={{ top: '0%' }}
                animate={{ top: ['0%', '100%'] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut', repeatDelay: 0.4 }}
              />
              <motion.span
                className="absolute top-1/2 hidden h-2.5 w-2.5 -translate-y-1/2 rounded-[2px] bg-[#3355FF] md:block"
                initial={{ left: '0%' }}
                animate={{ left: ['0%', '100%'] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut', repeatDelay: 0.4 }}
              />
            </>
          )}
        </span>
        {steps.map((step, k) => {
          const { Icon, tile } = TILES[k];
          return (
            <li key={step} className="relative flex gap-4 md:block">
              <span className={`relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${tile}`}>
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="md:mt-4 md:block">
                <span className="block text-[14px] font-medium leading-[18px] text-[#182848]/70 dark:text-white/65">{stages[k]}</span>
                <span className="mt-1 block text-[16px] leading-[24px] text-[#182848] dark:text-white">{step}</span>
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
