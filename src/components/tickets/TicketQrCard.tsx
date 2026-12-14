import Link from "next/link";
import { Badge, Button } from "@/components/outer-components";
import { PassQrBlock } from "@/components/tickets/PassQrBlock";
import { formatInr } from "@/types/dashboard";
import type { TicketPassDetails } from "@/types/tickets";

interface TicketQrCardProps {
  pass: TicketPassDetails;
  titleId?: string;
  showInlineStatus?: boolean;
  onRequestCancel?: () => void;
  onClose?: () => void;
}

/** Shared venue QR ticket card used on /show-ticket-qr and inside dashboard modals. */
export function TicketQrCard({
  pass,
  titleId,
  showInlineStatus = false,
  onRequestCancel,
  onClose,
}: TicketQrCardProps) {
  const admitsLabel =
    pass.ticketCount === 1 ? "1 Guest" : `${pass.ticketCount} Guests`;
  const statusVariant = pass.status === "CANCELLED" ? "error" : "success";

  return (
    <article className="w-full max-w-md bg-surface border border-outline rounded-lg overflow-hidden mx-auto">
      <div className="p-6 border-b border-outline flex flex-col gap-1.5">
        <div className="flex items-center justify-between gap-2">
          <span className="font-label text-label-sm uppercase tracking-wide text-primary">
            Venue Entry Ticket
          </span>
          {showInlineStatus && (
            <Badge variant={statusVariant} uppercase>
              {pass.status}
            </Badge>
          )}
        </div>
        <h1
          id={titleId}
          className="font-headline text-headline-md-mobile sm:text-headline-md text-on-surface"
        >
          {pass.eventName}
        </h1>
        <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
          {pass.timeRangeLabel}
        </p>
        <p className="font-body text-body-sm text-on-surface-variant">
          {pass.venueLabel}
        </p>
      </div>

      <PassQrBlock
        ticketCode={pass.ticketCode}
        label="Confirmation Code"
        caption={`Present this screen to the organizer at ${pass.gateLabel}`}
        qrSize={176}
        framed
      />

      <div className="p-6 flex flex-col gap-4">
        <div className="grid grid-cols-3 gap-2 text-center bg-background border border-outline rounded-[8px] p-3">
          <div className="flex flex-col">
            <span className="font-label text-label-sm text-on-surface-variant">
              Holder
            </span>
            <span className="font-body text-body-sm font-semibold text-on-surface">
              {pass.holderName}
            </span>
          </div>
          <div className="flex flex-col">
            <span className="font-label text-label-sm text-on-surface-variant">
              Admits
            </span>
            <span className="font-body text-body-sm font-semibold text-on-surface tabular-nums">
              {admitsLabel}
            </span>
          </div>
          <div className="flex flex-col">
            <span className="font-label text-label-sm text-on-surface-variant">
              Paid
            </span>
            <span className="font-body text-body-sm font-semibold text-on-surface tabular-nums">
              {formatInr(pass.priceInr)}
            </span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-2.5">
          {pass.status !== "CANCELLED" &&
            !pass.isPastCancellationCutoff &&
            (onRequestCancel ? (
              <Button
                variant="danger-outline"
                size="lg"
                onClick={onRequestCancel}
                className="flex-1 text-body-sm font-medium"
              >
                Cancel Booking
              </Button>
            ) : (
              <Link
                href={`/cancel-booking?bookingId=${encodeURIComponent(pass.bookingId)}`}
                className="min-h-[48px] flex-1 inline-flex items-center justify-center rounded-[8px] border border-error text-error hover:bg-error-container font-body text-body-sm font-medium transition-colors duration-[100ms] ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-error"
              >
                Cancel Booking
              </Link>
            ))}

          {onClose ? (
            <Button
              variant="primary"
              size="lg"
              onClick={onClose}
              className="flex-1 text-body-sm"
            >
              Done
            </Button>
          ) : (
            <Link
              href="/dashboard"
              className="min-h-[48px] flex-1 inline-flex items-center justify-center rounded-[8px] bg-primary hover:bg-primary-hover text-on-primary font-body text-body-sm font-semibold transition-colors duration-[100ms] ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              Done
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}

