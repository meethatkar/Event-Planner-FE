import Image from "next/image";
import { Badge, EmptyState } from "@/components/outer-components";
import { formatInr } from "@/types/dashboard";
import type { OrganizerEventRow, OrganizerTab } from "@/types/organizer";

interface OrganizerEventsPanelProps {
  events: OrganizerEventRow[];
  onEditEvent: (event: OrganizerEventRow) => void;
  onJumpTab: (eventId: string, tab: OrganizerTab) => void;
  onCancelEvent: (event: OrganizerEventRow) => void;
  onCreateEvent: () => void;
}

/** Responsive My Events table (desktop) and stacked cards (mobile). */
export function OrganizerEventsPanel({
  events,
  onEditEvent,
  onJumpTab,
  onCancelEvent,
  onCreateEvent,
}: OrganizerEventsPanelProps) {
  if (events.length === 0) {
    return (
      <EmptyState
        iconSrc="/icons/ticket-muted.svg"
        title="No events published yet"
        description="Create your first capacity-managed event to start accepting bookings and waitlists."
        actionLabel="Create Event"
        onAction={onCreateEvent}
      />
    );
  }

  return (
    <section
      id="panel-events"
      role="tabpanel"
      aria-labelledby="tab-events"
      className="flex flex-col gap-4"
    >
      <div className="hidden md:block bg-surface border border-outline rounded-md overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-outline bg-background">
              <th
                scope="col"
                className="py-3.5 px-4 font-label text-label-sm uppercase tracking-wide text-on-surface-variant"
              >
                Event &amp; Date
              </th>
              <th
                scope="col"
                className="py-3.5 px-4 font-label text-label-sm uppercase tracking-wide text-on-surface-variant w-56"
              >
                Capacity
              </th>
              <th
                scope="col"
                className="py-3.5 px-4 font-label text-label-sm uppercase tracking-wide text-on-surface-variant"
              >
                Price
              </th>
              <th
                scope="col"
                className="py-3.5 px-4 font-label text-label-sm uppercase tracking-wide text-on-surface-variant"
              >
                Status
              </th>
              <th
                scope="col"
                className="py-3.5 px-4 font-label text-label-sm uppercase tracking-wide text-on-surface-variant text-right"
              >
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline">
            {events.map((ev) => {
              const isHighCapacity =
                ev.availableSeats === 0 || ev.fillPct >= 85;
              const textColor = isHighCapacity
                ? "text-on-secondary-container"
                : "text-on-surface-variant";
              const trackColor = isHighCapacity
                ? "bg-secondary-container"
                : "bg-outline";
              const fillColor = isHighCapacity ? "bg-secondary" : "bg-primary";

              return (
                <tr
                  key={ev.id}
                  className="hover:bg-background/60 transition-colors duration-[100ms] ease-state-change"
                >
                  <td className="py-4 px-4">
                    <div className="flex flex-col gap-0.5">
                      <span className="font-title text-title-md text-on-surface">
                        {ev.title}
                      </span>
                      <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
                        {ev.dateCityLabel}
                      </span>
                    </div>
                  </td>

                  <td className="py-4 px-4">
                    <div className="flex flex-col gap-1.5">
                      <div
                        className={`flex items-center justify-between font-label text-label-sm ${textColor} tabular-nums`}
                      >
                        <span>
                          {ev.bookedCount} / {ev.totalCapacity}
                        </span>
                        <span>{ev.fillPct}%</span>
                      </div>
                      <div
                        className={`w-full h-1.5 rounded-full ${trackColor} overflow-hidden`}
                      >
                        <div
                          className={`h-full rounded-full ${fillColor}`}
                          style={{ width: `${ev.fillPct}%` }}
                        />
                      </div>
                    </div>
                  </td>

                  <td className="py-4 px-4 font-body text-body-sm font-semibold text-on-surface tabular-nums">
                    {formatInr(ev.ticketPriceInr)}
                  </td>

                  <td className="py-4 px-4">
                    <Badge variant={ev.statusBadgeVariant} uppercase>
                      {ev.statusBadgeText}
                    </Badge>
                  </td>

                  <td className="py-4 px-4 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onEditEvent(ev)}
                        className="min-h-[44px] px-3 rounded-[8px] border border-outline bg-surface text-on-surface hover:bg-background font-body text-body-sm"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => onJumpTab(ev.id, "attendees")}
                        className="min-h-[44px] px-3 rounded-[8px] border border-outline bg-surface text-on-surface hover:bg-background font-body text-body-sm"
                      >
                        Roster
                      </button>
                      <button
                        type="button"
                        onClick={() => onJumpTab(ev.id, "promos")}
                        className="min-h-[44px] px-3 rounded-[8px] border border-outline bg-surface text-on-surface hover:bg-background font-body text-body-sm"
                      >
                        Promos
                      </button>
                      {ev.status !== "CANCELLED" && (
                        <button
                          type="button"
                          onClick={() => onCancelEvent(ev)}
                          aria-label={`Cancel ${ev.title}`}
                          className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-[8px] text-on-surface-variant hover:bg-background"
                        >
                          <Image
                            unoptimized
                            src="/icons/more-vert.svg"
                            alt=""
                            width={18}
                            height={18}
                          />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="md:hidden flex flex-col gap-3">
        {events.map((ev) => {
          const isHighCapacity = ev.availableSeats === 0 || ev.fillPct >= 85;
          const textColor = isHighCapacity
            ? "text-on-secondary-container"
            : "text-on-surface-variant";
          const trackColor = isHighCapacity
            ? "bg-secondary-container"
            : "bg-outline";
          const fillColor = isHighCapacity ? "bg-secondary" : "bg-primary";

          return (
            <article
              key={ev.id}
              className="bg-surface border border-outline rounded-md p-4 flex flex-col gap-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h2 className="font-title text-title-md-mobile text-on-surface">
                    {ev.title}
                  </h2>
                  <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
                    {ev.dateCityLabel}
                  </p>
                </div>
                <Badge variant={ev.statusBadgeVariant} uppercase>
                  {ev.statusBadgeText}
                </Badge>
              </div>

              <div className="flex flex-col gap-1.5">
                <div
                  className={`flex items-center justify-between font-label text-label-sm ${textColor} tabular-nums`}
                >
                  <span>
                    {ev.bookedCount} / {ev.totalCapacity} seats
                  </span>
                  <span>{ev.fillPct}%</span>
                </div>
                <div
                  className={`w-full h-1.5 rounded-full ${trackColor} overflow-hidden`}
                >
                  <div
                    className={`h-full rounded-full ${fillColor}`}
                    style={{ width: `${ev.fillPct}%` }}
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => onJumpTab(ev.id, "attendees")}
                  className="flex-1 min-h-[44px] px-3 rounded-[8px] border border-outline bg-surface text-on-surface font-body text-body-sm font-medium"
                >
                  View Roster
                </button>
                <button
                  type="button"
                  onClick={() => onEditEvent(ev)}
                  className="min-h-[44px] px-3 rounded-[8px] border border-outline bg-surface text-on-surface font-body text-body-sm"
                >
                  Edit
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

