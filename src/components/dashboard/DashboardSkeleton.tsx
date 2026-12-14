/** Pulse skeleton placeholders shown briefly when switching dashboard tabs. */
export function DashboardSkeleton() {
  return (
    <section aria-label="Loading section" className="flex flex-col gap-4">
      {[0, 1].map((rowIndex) => (
        <div
          key={rowIndex}
          className="bg-surface border border-outline rounded-md p-5 animate-pulse flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="flex flex-col gap-2 w-full sm:w-1/3">
            <div className="h-5 w-3/4 rounded-[6px] bg-outline/80" />
            <div className="h-4 w-1/2 rounded-[6px] bg-outline/60" />
          </div>
          <div className="h-10 w-40 rounded-[6px] bg-outline/70" />
          <div className="h-10 w-32 rounded-[6px] bg-outline/70" />
        </div>
      ))}
    </section>
  );
}

