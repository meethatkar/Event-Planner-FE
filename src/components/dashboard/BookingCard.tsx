import Image from "next/image";
import { Badge, Button, type BadgeVariant } from "@/components/outer-components";
import {
  formatInr,
  type BookingItem,
  type BookingStatus,
} from "@/types/dashboard";

interface BookingCardProps {
  booking: BookingItem;
  onOpenQr: (ticketCode: string) => void;
  onRequestCancel: (booking: BookingItem) => void;
}

const BOOKING_STATUS_VARIANTS: Record<BookingStatus, BadgeVariant> = {
  CONFIRMED: "success",
  PROMOTED: "success",
  CANCELLED: "error",
};

/** Pure presentational card displaying an attendee booking, code, QR pass CTA, and cancel trigger. */
export function BookingCard({
  booking,
  onOpenQr,
  onRequestCancel,
}: BookingCardProps) {
  const ticketLabel = booking.ticketCount === 1 ? "1 Ticket" : `${booking.ticketCount} Tickets`;

  return (
    <article className="bg-surface border border-outline rounded-md p-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start lg:items-center">
      <div className="lg:col-span-5 flex flex-col gap-1">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="font-title text-title-md-mobile sm:text-title-md text-on-surface">
            {booking.eventName}
          </h2>
          {booking.isAutoPromoted && (
            <Badge variant="success" iconSrc="/icons/bolt.svg" uppercase>
              Auto-Promoted
            </Badge>
          )}
        </div>
        <p className="font-body text-body-sm text-primary tabular-nums">
          {booking.dateLabel}
        </p>
        <p className="font-body text-body-sm text-on-surface-variant">
          {booking.venueLabel} · {ticketLabel}
        </p>
      </div>

      <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center gap-3">
        <div className="px-3.5 py-2 rounded-[8px] bg-background border border-outline flex flex-col">
          <span className="font-label text-label-sm text-on-surface-variant uppercase tracking-wide">
            Ticket Code
          </span>
          <span className="font-mono text-title-md text-on-surface tracking-wider">
            {booking.ticketCode}
          </span>
        </div>
        <Button
          variant="primary"
          size="lg"
          onClick={() => onOpenQr(booking.ticketCode)}
          className="px-4 text-body-sm"
        >
          <span className="inline-flex items-center gap-2">
            <Image
              unoptimized
              src="/icons/qr-code.svg"
              alt=""
              width={18}
              height={18}
            />
            <span>Show Ticket / QR Pass</span>
          </span>
        </Button>
      </div>

      <div className="lg:col-span-3 flex flex-row lg:flex-col items-center lg:items-end justify-between gap-2 pt-3 lg:pt-0 border-t lg:border-t-0 border-outline">
        <div className="flex items-center gap-2.5">
          <span className="font-title text-title-md-mobile sm:text-title-md text-on-surface tabular-nums">
            {formatInr(booking.priceInr)}
          </span>
          <Badge
            role="status"
            variant={BOOKING_STATUS_VARIANTS[booking.status]}
            uppercase
          >
            {booking.status}
          </Badge>
        </div>

        {booking.status !== "CANCELLED" && (
          <Button
            variant={
              booking.isPastCancellationCutoff ? "outline" : "danger-outline"
            }
            size="md"
            onClick={() => onRequestCancel(booking)}
            className={
              booking.isPastCancellationCutoff
                ? "text-on-surface-variant font-medium"
                : "font-medium"
            }
          >
            {booking.isPastCancellationCutoff
              ? "Cancel Cutoff Passed"
              : "Cancel Booking"}
          </Button>
        )}
      </div>
    </article>
  );
}

