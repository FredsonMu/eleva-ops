import type { CSSProperties, ReactNode } from 'react';

// Flat decorative marks in the brand colours (no circles, no gradients, no texture): a
// four-point sparkle, a squiggle, a plus, a zig-zag, and a highlighter mark behind a word.
// All are aria-hidden and sit behind the content.

export const DECO = { blue: '#3355FF', yellow: '#FFD23F', coral: '#FF7A5C', navy: '#182848', sky: '#88B8F0', white: '#FFFFFF' } as const;
type Tone = keyof typeof DECO;

type P = { tone?: Tone; className?: string; style?: CSSProperties };

export function Sparkle({ tone = 'yellow', className = '', style }: P) {
  return (
    <svg viewBox="0 0 40 40" className={`pointer-events-none absolute ${className}`} style={style} aria-hidden="true">
      <path d="M20 0 C21.5 11 29 18.5 40 20 C29 21.5 21.5 29 20 40 C18.5 29 11 21.5 0 20 C11 18.5 18.5 11 20 0Z" fill={DECO[tone]} />
    </svg>
  );
}

export function Squiggle({ tone = 'coral', className = '', style }: P) {
  return (
    <svg viewBox="0 0 120 24" className={`pointer-events-none absolute ${className}`} style={style} aria-hidden="true" fill="none">
      <path d="M3 12 C13 0 23 0 33 12 S53 24 63 12 S83 0 93 12 S113 24 117 12" stroke={DECO[tone]} strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}

export function Plus({ tone = 'blue', className = '', style }: P) {
  return (
    <svg viewBox="0 0 32 32" className={`pointer-events-none absolute ${className}`} style={style} aria-hidden="true">
      <path d="M12 0h8v12h12v8H20v12h-8V20H0v-8h12z" fill={DECO[tone]} />
    </svg>
  );
}

export function ZigZag({ tone = 'blue', className = '', style }: P) {
  return (
    <svg viewBox="0 0 96 20" className={`pointer-events-none absolute ${className}`} style={style} aria-hidden="true" fill="none">
      <path d="M3 16 L19 4 L35 16 L51 4 L67 16 L83 4 L93 12" stroke={DECO[tone]} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Highlighter stroke behind a word (the text keeps its own colour and stays above the mark).
export function Mark({ children, tone = 'yellow' }: { children: ReactNode; tone?: 'yellow' | 'coral' | 'sky' }) {
  const bg = { yellow: 'bg-[#FFD23F]', coral: 'bg-[#FF7A5C]', sky: 'bg-[#BBD0FF]' }[tone];
  return (
    <span className="relative inline-block whitespace-nowrap">
      <span className={`absolute inset-x-[-0.12em] bottom-[0.04em] top-[0.42em] -rotate-1 rounded-[0.15em] ${bg} dark:opacity-90`} aria-hidden="true"></span>
      <span className="relative text-[#182848]">{children}</span>
    </span>
  );
}
