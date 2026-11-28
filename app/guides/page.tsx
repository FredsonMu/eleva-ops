import type { Metadata } from 'next';
import { PageShell } from '@/components/PageShell';
import { GuidesLibrary } from '@/components/guides/GuidesLibrary';
import { LanguageProvider } from '@/lib/i18n';
import { GuideFont } from '@/components/guides/GuideFont';

export const metadata: Metadata = {
  title: 'Guias práticos para escritórios de advogados',
  description: 'Guias gratuitos para escritórios de advogados, com fontes verificadas e modelos prontos a usar. Enviados para o seu email.',
  alternates: { canonical: '/guides' },
};

export default function GuidesPage() {
  return (
    <LanguageProvider initialLanguage="pt" scoped>
      <GuideFont>
        <PageShell>
          <GuidesLibrary />
        </PageShell>
      </GuideFont>
    </LanguageProvider>
  );
}
