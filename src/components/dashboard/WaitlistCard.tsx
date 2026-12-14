import { Badge, Button } from "@/components/outer-components";
import type { WaitlistEntry } from "@/types/dashboard";

interface WaitlistCardProps {
  entry: WaitlistEntry;
  isLeaving: boolean;
  onLeaveWaitlist: (waitlistId: string) => void;
  onOpenQr: (ticketCode: string) => void;
}

/** Pure presentational card displaying a live waitlist queue entry or promoted pass. */
export function WaitlistCard({
  entry,
  isLeaving,
  onLeaveWaitlist,
  onOpenQr,
}: WaitlistCardProps) {
  const isPromoted = entry.status === "PROMOTED";
  const borderClass = isPromoted ? "border-success/30" : "border-outline";
  const seatLabel =
    entry.requestedSeats === 1
      ? "Requested: 1 seat"
      : `Requested: ${entry.requestedSeats} seats`;

  return (
    <article
      className={`bg-surface border ${borderClass} rounded-md p-5 flex flex-col md:flex-row md:items-center justify-between gap-4`}
    >
      <div className="flex flex-col gap-1.5">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="font-title text-title-md-mobile sm:text-title-md text-on-surface">
            {entry.eventName}
          </h2>
          {isPromoted ? (
            <>
              <Badge
                role="status"
                variant="success"
                iconSrc="/icons/bolt.svg"
                uppercase
              >
                PROMOTED
              </Badge>
              <Badge variant="success">Auto-Promoted</Badge>
            </>
          ) : (
            <Badge role="status" variant="secondary" uppercase>
              WAITING
            </Badge>
          )}
        </div>

        {isPromoted && entry.issuedTicketCode ? (
          <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
            {entry.dateLabel} · Ticket{" "}
            <span className="font-mono text-on-surface">
              {entry.issuedTicketCode}
            </span>{" "}
            issued
          </p>
        ) : (
          <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
            {entry.dateLabel} · {entry.venueLabel}
          </p>
        )}

        {!isPromoted && entry.queuePosition !== null && (
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <Badge
              variant="secondary"
              iconSrc={
                entry.queuePosition === 1 ? "/icons/trending-up.svg" : undefined
              }
              tabularNums
            >
              {entry.queuePosition === 1
                ? "#1 in queue — Next in line"
                : `#${entry.queuePosition} in queue`}
            </Badge>
            <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
              {seatLabel}
            </span>
          </div>
        )}
      </div>

      {isPromoted && entry.issuedTicketCode ? (
        <Button
          variant="primary"
          size="md"
          onClick={() => onOpenQr(entry.issuedTicketCode as string)}
          className="self-start md:self-center"
        >
          View Ticket Pass
        </Button>
      ) : (
        <Button
          variant="outline"
          size="md"
          isLoading={isLeaving}
          loadingLabel="Leaving..."
          onClick={() => onLeaveWaitlist(entry.id)}
          className="self-start md:self-center font-medium"
        >
          Leave Waitlist
        </Button>
      )}
    </article>
  );
}

