export default function Loading() {
  return (
    <div className="relative flex min-h-[70vh] items-center justify-center overflow-hidden bg-forest-deep pt-24 text-paper">
      <div className="flex flex-col items-center gap-5 text-center">
        <div className="flex items-end gap-1.5" aria-hidden="true">
          <span className="h-6 w-1 animate-pulse rounded-pill bg-coral [animation-delay:-0.3s]" />
          <span className="h-9 w-1 animate-pulse rounded-pill bg-teal [animation-delay:-0.15s]" />
          <span className="h-4 w-1 animate-pulse rounded-pill bg-orange" />
        </div>
        <p className="text-label font-semibold uppercase text-paper/75" role="status" aria-live="polite">
          Loading Namilani Digital
        </p>
      </div>
    </div>
  );
}
