export function CurrentFocusCard() {
  return (
    <div className="group relative flex h-full items-center justify-between gap-6 overflow-hidden rounded-2xl border bg-card p-5 shadow-md sm:p-6">
      <div className="space-y-2.5">
        <p className="font-mono text-xs font-medium tracking-widest text-primary">
          {"// Current Focus"}
        </p>
        <h2 className="max-w-[20ch] text-xl leading-snug font-bold sm:text-2xl">
          System Design, DevOps & Web Development.
        </h2>
      </div>

      <LayersIcon />
    </div>
  );
}

/**
 * Lucide's `layers` paths, split so the stack spreads apart when the
 * card is hovered. CSS-only: translations are in viewBox units, scaled
 * up with the rendered size.
 */
function LayersIcon() {
  const bounce = "transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]";
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={`relative size-20 shrink-0 overflow-visible text-primary/60 group-hover:text-primary sm:size-24 ${bounce} group-hover:scale-105 group-hover:-rotate-3`}
    >
      <path
        className={`${bounce} group-hover:-translate-y-[2px]`}
        d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"
      />
      <path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" />
      <path
        className={`${bounce} group-hover:translate-y-[2px]`}
        d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"
      />
    </svg>
  );
}
