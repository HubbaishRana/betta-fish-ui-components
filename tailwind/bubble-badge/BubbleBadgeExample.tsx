/*! Bubble Badge · Tailwind CSS example · Motionmart · Betta pack · © 2026 Motionmart. MIT License. */
// Place and size it with utility classes; its own styles are scoped, so Tailwind's reset leaves it alone.
// The pack colours from betta.css work on your own markup too, so the rest of the page matches.
import BubbleBadge from './BubbleBadge';

export default function BubbleBadgeExample() {
  return (
    <section className="w-full">
      <BubbleBadge className="block w-full" />
      <p className="mx-auto mt-6 max-w-prose px-4 text-sm text-neutral-500">
        Same colour as the component: <span className="rounded-md bg-betta-accent px-2 py-0.5 text-betta-ink">Betta</span>
      </p>
    </section>
  );
}
