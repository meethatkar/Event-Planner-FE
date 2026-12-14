import { Button } from "@/components/outer-components";
import { formatInr } from "@/types/dashboard";

interface MobileCheckoutBarProps {
  availableSeats: number;
  isPastEvent: boolean;
  isSoldOut: boolean;
  finalTotalInr: number;
  isSubmitting: boolean;
  onSubmit: () => void;
}

/** Sticky bottom booking/waitlist bar visible on mobile viewports (< 768px). */
export function MobileCheckoutBar({
  availableSeats,
  isPastEvent,
  isSoldOut,
  finalTotalInr,
  isSubmitting,
  onSubmit,
}: MobileCheckoutBarProps) {
  const statusLabel = isPastEvent
    ? "Event Ended"
    : isSoldOut
      ? "Waitlist Open"
      : availableSeats <= 5
        ? `Only ${availableSeats} ${availableSeats === 1 ? "seat" : "seats"} left`
        : `${availableSeats} seats left`;

  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-surface border-t border-outline px-4 py-3 flex items-center justify-between gap-4">
      <div className="flex flex-col">
        <span className="font-label text-label-sm text-on-secondary-container tabular-nums">
          {statusLabel}
        </span>
        <span className="font-title text-title-md-mobile text-on-surface tabular-nums">
          {isPastEvent
            ? "Bookings Closed"
            : isSoldOut
              ? "Auto-Waitlist"
              : formatInr(finalTotalInr)}
        </span>
      </div>
      <Button
        variant={isSoldOut ? "secondary" : "primary"}
        size="lg"
        disabled={isSubmitting || isPastEvent}
        onClick={onSubmit}
        className="flex-1 max-w-[220px]"
      >
        {isPastEvent ? "Event Ended" : isSoldOut ? "Join Waitlist" : "Book Now"}
      </Button>
    </div>
  );
}

