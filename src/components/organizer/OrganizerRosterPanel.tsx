import {
  Badge,
  SearchInput,
  SelectField,
  type SelectOption,
} from "@/components/outer-components";
import type {
  OrganizerEventRoster,
  OrganizerEventRow,
  RosterAttendeeRow,
} from "@/types/organizer";

interface OrganizerRosterPanelProps {
  events: OrganizerEventRow[];
  selectedEventId: string;
  roster: OrganizerEventRoster | null;
  attendees: RosterAttendeeRow[];
  searchQuery: string;
  isLoading: boolean;
  checkinError: string | null;
  onSelectEvent: (eventId: string) => void;
  onSearchChange: (value: string) => void;
  onDismissCheckinError: () => void;
  onToggleCheckin: (bookingId: string) => void;
}

/** Attendees & Gate Check-In table/cards paired with the read-only FIFO waitlist queue. */
export function OrganizerRosterPanel({
  events,
  selectedEventId,
  roster,
  attendees,
  searchQuery,
  isLoading,
  checkinError,
  onSelectEvent,
  onSearchChange,
  onDismissCheckinError,
  onToggleCheckin,
}: OrganizerRosterPanelProps) {
  const eventOptions: SelectOption[] = events.map((ev) => ({
    value: ev.id,
    label: `${ev.title} (${ev.bookedCount} booked)`,
  }));

  return (
    <section
      id="panel-attendees"
      role="tabpanel"
      aria-labelledby="tab-attendees"
      className="flex flex-col gap-5"
    >
      <div className="bg-surface border border-outline rounded-md p-4 flex flex-col md:flex-row items-stretch md:items-center gap-3">
        {eventOptions.length > 0 && (
          <SelectField
            id="roster-event-select"
            label="Select event roster"
            value={selectedEventId}
            options={eventOptions}
            onChange={onSelectEvent}
          />
        )}

        <div className="flex-1">
          <SearchInput
            id="roster-search"
            value={searchQuery}
            placeholder="Search attendee name, email, or ticket code (e.g. EVT-2026-8F4A2)..."
            ariaLabel="Search attendee roster"
            onChange={onSearchChange}
            onClear={() => onSearchChange("")}
          />
        </div>
      </div>

      {checkinError && (
        <div
          role="alert"
          className="p-3.5 rounded-[8px] bg-error-container text-on-error-container font-body text-body-sm flex items-center justify-between gap-2"
        >
          <span>{checkinError}</span>
          <button
            type="button"
            onClick={onDismissCheckinError}
            className="font-semibold underline"
          >
            Dismiss
          </button>
        </div>
      )}

      {isLoading ? (
        <div className="h-64 bg-surface border border-outline rounded-md animate-pulse" />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 flex flex-col gap-3">
            {attendees.length === 0 ? (
              <div className="bg-surface border border-outline rounded-md p-8 text-center font-body text-body-sm text-on-surface-variant">
                No matching attendees found for this event.
              </div>
            ) : (
              <>
                <div className="hidden md:block bg-surface border border-outline rounded-md overflow-hidden">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-outline bg-background">
                        <th
                          scope="col"
                          className="py-3 px-4 font-label text-label-sm uppercase tracking-wide text-on-surface-variant"
                        >
                          Attendee
                        </th>
                        <th
                          scope="col"
                          className="py-3 px-4 font-label text-label-sm uppercase tracking-wide text-on-surface-variant"
                        >
                          Ticket Code
                        </th>
                        <th
                          scope="col"
                          className="py-3 px-4 font-label text-label-sm uppercase tracking-wide text-on-surface-variant"
                        >
                          Seats
                        </th>
                        <th
                          scope="col"
                          className="py-3 px-4 font-label text-label-sm uppercase tracking-wide text-on-surface-variant text-right"
                        >
                          Gate Check-In
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-outline">
                      {attendees.map((row) => (
                        <tr key={row.bookingId}>
                          <td className="py-3.5 px-4">
                            <div className="flex flex-col">
                              <span className="font-body text-body-sm font-semibold text-on-surface">
                                {row.attendeeName}
                              </span>
                              <span className="font-label text-label-sm text-on-surface-variant">
                                {row.attendeeEmail}
                              </span>
                            </div>
                          </td>
                          <td className="py-3.5 px-4 font-mono text-body-sm text-on-surface">
                            {row.confirmationCode}
                          </td>
                          <td className="py-3.5 px-4 font-body text-body-sm text-on-surface-variant tabular-nums">
                            {row.quantity}
                          </td>
                          <td className="py-3.5 px-4 text-right">
                            <button
                              type="button"
                              onClick={() => onToggleCheckin(row.bookingId)}
                              className={`min-h-[44px] px-4 rounded-[8px] font-body text-body-sm font-semibold transition-colors duration-[100ms] ease-state-change ${
                                row.checkedIn
                                  ? "bg-success-container text-on-success-container"
                                  : "bg-primary hover:bg-primary-hover text-on-primary"
                              }`}
                            >
                              {row.checkedIn ? "Checked In" : "Check In"}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="md:hidden flex flex-col gap-3">
                  {attendees.map((row) => {
                    const seatText =
                      row.quantity === 1 ? "1 seat" : `${row.quantity} seats`;
                    return (
                      <article
                        key={row.bookingId}
                        className="bg-surface border border-outline rounded-md p-4 flex items-center justify-between gap-3"
                      >
                        <div className="flex flex-col gap-0.5 min-w-0">
                          <span className="font-body text-body-md font-semibold text-on-surface">
                            {row.attendeeName}
                          </span>
                          <span className="font-mono text-label-sm text-on-surface-variant">
                            {row.confirmationCode} · {seatText}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => onToggleCheckin(row.bookingId)}
                          className={`shrink-0 h-12 px-5 rounded-[8px] font-body text-body-sm font-semibold ${
                            row.checkedIn
                              ? "bg-success-container text-on-success-container"
                              : "bg-primary text-on-primary"
                          }`}
                        >
                          {row.checkedIn ? "Checked In" : "Check In"}
                        </button>
                      </article>
                    );
                  })}
                </div>
              </>
            )}
          </div>

          <aside
            aria-label="FIFO Waitlist Queue"
            className="lg:col-span-4 bg-surface border border-outline rounded-md p-5 flex flex-col gap-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-title text-title-md-mobile sm:text-title-md text-on-surface">
                FIFO Waitlist Queue
              </h2>
              <Badge variant="secondary">Read-only</Badge>
            </div>
            <p className="font-label text-label-sm text-on-surface-variant">
              Ordered strictly by join timestamp. Auto-promotes #1 when a seat
              cancels.
            </p>

            {!roster || roster.waitlist.length === 0 ? (
              <p className="font-body text-body-sm text-on-surface-variant py-4 text-center">
                No attendees currently waiting for this event.
              </p>
            ) : (
              <ol className="flex flex-col divide-y divide-outline">
                {roster.waitlist.map((entry) => (
                  <li
                    key={entry.id}
                    className="py-3 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm tabular-nums">
                        #{entry.position}
                      </span>
                      <div className="flex flex-col">
                        <span className="font-body text-body-sm font-semibold text-on-surface">
                          {entry.attendeeName}
                        </span>
                        <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
                          {entry.timestampLabel}
                        </span>
                      </div>
                    </div>
                    <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
                      {entry.requestedQuantity === 1
                        ? "1 seat"
                        : `${entry.requestedQuantity} seats`}
                    </span>
                  </li>
                ))}
              </ol>
            )}
          </aside>
        </div>
      )}
    </section>
  );
}

