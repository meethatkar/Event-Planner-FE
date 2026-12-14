"use client";

import {
  EventCard,
  EventCardSkeleton,
  EventFiltersBar,
} from "@/components/events";
import {
  AlertBanner,
  EmptyState,
  Navbar,
  PaginationBar,
} from "@/components/outer-components";
import { useExploreEvents } from "@/hooks/useExploreEvents";
import type { EventDiscoveryResponse } from "@/types/events";

interface ExploreEventsClientProps {
  initialData: EventDiscoveryResponse;
}

/** Client boundary orchestrating event discovery filters, search debounce, and pagination. */
export function ExploreEventsClient({
  initialData,
}: ExploreEventsClientProps) {
  const explore = useExploreEvents(initialData);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        activeRoute="explore"
        userShortName={explore.userShortName}
        unreadCount={2}
      />

      <main className="flex-1 w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
        <section
          aria-labelledby="discover-heading"
          className="flex flex-col gap-5"
        >
          <div className="flex flex-col gap-1.5">
            <h1
              id="discover-heading"
              className="font-headline text-headline-lg-mobile sm:text-headline-lg text-on-surface text-balance"
            >
              Discover upcoming events
            </h1>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Live seat counts, transparent pricing, and automatic FIFO waitlist
              protection.
            </p>
          </div>

          <EventFiltersBar
            filters={explore.filters}
            onQueryChange={explore.updateQuery}
            onClearSearch={explore.clearSearch}
            onSelectCategory={explore.selectCategory}
            onSelectCity={explore.selectCity}
            onToggleOpenOnly={explore.toggleOpenOnly}
            onSelectSort={explore.selectSort}
          />
        </section>

        <div className="flex items-center justify-between border-b border-outline pb-3">
          <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
            {explore.resultsSummaryText}
          </p>
        </div>

        {explore.error && (
          <AlertBanner variant="error">{explore.error}</AlertBanner>
        )}

        {explore.isLoading ? (
          <EventCardSkeleton />
        ) : explore.data.items.length === 0 ? (
          <EmptyState
            iconSrc="/icons/search-off.svg"
            title="No matching events found"
            description="Try adjusting your search keywords, switching cities, or clearing the active category filter."
            actionLabel="Reset Filters"
            onAction={explore.resetFilters}
          />
        ) : (
          <>
            <section
              aria-label="Events list"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
            >
              {explore.data.items.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </section>

            <PaginationBar
              page={explore.data.page}
              totalPages={explore.data.totalPages}
              onPageChange={explore.goToPage}
            />
          </>
        )}
      </main>
    </div>
  );
}

