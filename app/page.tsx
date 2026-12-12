import { PageShell } from '@/components/PageShell';
import { Hero } from '@/components/Hero';
import { CostSection } from '@/components/CostSection';
import { About } from '@/components/About';
import { Services } from '@/components/Services';
import { ProofSection } from '@/components/ProofSection';
import { MethodPreview } from '@/components/MethodPreview';
import { FAQ } from '@/components/FAQ';
import { GuidesSection } from '@/components/GuidesSection';
import { GuidePopup } from '@/components/GuidePopup';

// Homepage, in the order a visitor decides: promise and prompt box (hero), what the problem
// costs, the chaos → order animation, what we build, proof (LegalOps), how we work, the usual
// doubts, free guides, and the closing call to action in the footer. Every block leads to /contact.
export default function Home() {
  return (
    <PageShell after={<GuidePopup />} stickyCta>
      <Hero />
      <CostSection />
      <About />
      <Services more />
      <ProofSection />
      <MethodPreview />
      <FAQ />
      <GuidesSection />
    </PageShell>
  );
}
