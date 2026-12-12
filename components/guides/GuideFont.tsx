import type { ReactNode } from 'react';

// DM Sans is the site font now (app/layout.tsx), so this wrapper no longer loads anything.
// Kept so the pages that use it need no change.
export function GuideFont({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
