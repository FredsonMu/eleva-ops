import type { ReactNode } from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { SiteStickyCTA } from './SiteStickyCTA';

// Common frame for every page: background, navbar, content and footer.
// `footerCta={false}` drops the closing "free diagnosis" panel, for pages with one goal of their own.
// `stickyCta` adds the phone-only bar with the same action (pages that sell the diagnosis).
export function PageShell({ children, after, footerCta = true, stickyCta = false }: { children: ReactNode; after?: ReactNode; footerCta?: boolean; stickyCta?: boolean }) {
  return (
    <div className="bg-[#EDEDF0] dark:bg-[#0A1020] text-[#182848] dark:text-white selection:bg-[#3355FF] selection:text-white min-h-screen relative overflow-clip">
      <div className="relative z-10 flex flex-col min-h-screen overflow-x-clip">
        <Navbar />
        <main>{children}</main>
        <Footer cta={footerCta} />
        {after}
        {stickyCta && <SiteStickyCTA />}
      </div>
    </div>
  );
}
