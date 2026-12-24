/*! Feed Button · Next.js page · Motionmart · Betta pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put FeedButton.tsx and feed-button.ts in components/betta/.
// FeedButton starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import FeedButton from '@/components/betta/FeedButton';

export default function Page() {
  return (
    <main>
      <FeedButton />
    </main>
  );
}
