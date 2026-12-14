import { formatInr } from "@/types/dashboard";
import type { OrganizerAnalytics } from "@/types/organizer";

interface OrganizerKpiStripProps {
  analytics: OrganizerAnalytics;
  waitlistedCount: number;
}

/** Pure presentational 4-card KPI strip for organizer analytics. */
export function OrganizerKpiStrip({
  analytics,
  waitlistedCount,
}: OrganizerKpiStripProps) {
  return (
    <section
      aria-label="Organizer KPIs"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
    >
      <article className="bg-surface border border-outline rounded-md p-5 flex flex-col gap-1.5">
        <span className="font-label text-label-sm text-on-surface-variant uppercase tracking-wide">
          Total Events
        </span>
        <span className="font-headline text-headline-lg-mobile sm:text-headline-lg text-on-surface tabular-nums">
          {analytics.totalEvents}
        </span>
        <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
          {analytics.openEventsCount} open · {analytics.soldOutEventsCount} sold
          out
        </span>
      </article>

      <article className="bg-surface border border-outline rounded-md p-5 flex flex-col gap-1.5">
        <span className="font-label text-label-sm text-on-surface-variant uppercase tracking-wide">
          Tickets Sold
        </span>
        <span className="font-headline text-headline-lg-mobile sm:text-headline-lg text-on-surface tabular-nums">
          {analytics.totalTicketsSold.toLocaleString("en-IN")}
        </span>
        <span className="font-label text-label-sm text-on-success-container tabular-nums">
          Confirmed bookings
        </span>
      </article>

      <article className="bg-surface border border-outline rounded-md p-5 flex flex-col gap-1.5">
        <span className="font-label text-label-sm text-on-surface-variant uppercase tracking-wide">
          Gross Revenue
        </span>
        <span className="font-headline text-headline-lg-mobile sm:text-headline-lg text-on-surface tabular-nums">
          {formatInr(analytics.grossRevenueInr)}
        </span>
        <span className="font-label text-label-sm text-on-surface-variant">
          Across active events
        </span>
      </article>

      <article className="bg-surface border border-outline rounded-md p-5 flex flex-col gap-1.5">
        <span className="font-label text-label-sm text-on-surface-variant uppercase tracking-wide">
          Average Fill Rate
        </span>
        <span className="font-headline text-headline-lg-mobile sm:text-headline-lg text-on-surface tabular-nums">
          {analytics.averageFillRatePct}%
        </span>
        <span className="font-label text-label-sm text-on-secondary-container tabular-nums">
          {waitlistedCount} waitlisted in selected event
        </span>
      </article>
    </section>
  );
}

