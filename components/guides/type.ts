// Type scale of the guide pages: DM Sans with the sizes, weights, line heights and letter
// spacing measured on factorialhr.pt/ebooks (phone first, desktop from md/lg).

export const type = {
  /** Title of a guide page. 32/36 → 44/48, semibold. */
  h1: 'text-[32px] leading-[36px] font-semibold tracking-[-0.96px] md:text-[44px] md:leading-[48px] md:tracking-[-1.32px]',
  /** Title of the /guides library. 32/36 → 64/68, medium. */
  h1Library: 'text-[32px] leading-[36px] font-medium tracking-[-0.96px] lg:text-[64px] lg:leading-[68px] lg:tracking-[-1.92px]',
  /** Section titles. 24/32 → 32/40. */
  h2: 'text-[24px] leading-[32px] font-semibold tracking-[-0.6px] md:text-[32px] md:leading-[40px] md:tracking-[-0.96px]',
  /** Item and card titles. 18/28. */
  h3: 'text-[18px] leading-[28px] font-semibold tracking-[-0.36px]',
  /** Subtitle under a title. 18/28. */
  lead: 'text-[18px] leading-[28px] font-normal tracking-[-0.36px]',
  leadLibrary: 'text-[18px] leading-[28px] font-normal tracking-[-0.36px] lg:text-[20px] lg:tracking-[-0.4px]',
  /** Running text. 16/24. */
  body: 'text-[16px] leading-[24px] font-normal tracking-[-0.24px]',
  /** Notes, meta lines and tags. 14/18. */
  small: 'text-[14px] leading-[18px] font-normal tracking-[-0.14px]',
  /** Label above a title. 14/18, medium. */
  eyebrow: 'text-[14px] leading-[18px] font-medium uppercase tracking-[0.02em]',
  /** Buttons. 16/24, semibold. */
  button: 'text-[16px] leading-[24px] font-semibold tracking-[-0.24px]',
} as const;
