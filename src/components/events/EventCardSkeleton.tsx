/** Six skeleton placeholder cards displayed during search debounce and loading. */
export function EventCardSkeleton() {
  return (
    <section
      aria-label="Loading events"
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
    >
      {[0, 1, 2, 3, 4, 5].map((index) => (
        <div
          key={index}
          aria-hidden="true"
          className="flex flex-col bg-surface border border-outline rounded-md overflow-hidden animate-pulse"
        >
          <div className="aspect-video bg-outline/60" />
          <div className="p-4 flex flex-col gap-3">
            <div className="h-4 w-36 rounded-[6px] bg-outline/70" />
            <div className="h-5 w-4/5 rounded-[6px] bg-outline/80" />
            <div className="h-4 w-1/2 rounded-[6px] bg-outline/60" />
            <div className="pt-2 flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <div className="h-5 w-16 rounded-[6px] bg-outline/80" />
                <div className="h-3 w-28 rounded-[6px] bg-outline/60" />
              </div>
              <div className="w-full h-1.5 rounded-full bg-outline/60" />
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}

