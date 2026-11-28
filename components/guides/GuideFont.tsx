import type { ReactNode } from 'react';
import { DM_Sans } from 'next/font/google';

// DM Sans (the typeface of factorialhr.pt/ebooks) for the guide pages only. It redefines
// --font-sans inside this wrapper, so the whole page (navbar and footer included) uses it,
// while every other page keeps the site font.
const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });

export function GuideFont({ children }: { children: ReactNode }) {
  return <div className={`${dmSans.variable} font-sans`}>{children}</div>;
}
