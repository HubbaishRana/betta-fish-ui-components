/*! Bowl Progress · Next.js page · Motionmart · Betta pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put BowlProgress.tsx and bowl-progress.ts in components/betta/.
// BowlProgress starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import BowlProgress from '@/components/betta/BowlProgress';

export default function Page() {
  return (
    <main>
      <BowlProgress />
    </main>
  );
}
