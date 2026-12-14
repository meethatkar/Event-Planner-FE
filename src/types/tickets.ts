import type { BookingItem, BookingStatus } from "@/types/dashboard";

export type CancellationReason =
  | "schedule_conflict"
  | "travel_changed"
  | "wrong_quantity"
  | "other";

export interface CancellationReasonOption {
  value: CancellationReason;
  label: string;
}

export const CANCELLATION_REASON_OPTIONS: readonly CancellationReasonOption[] = [
  { value: "schedule_conflict", label: "Schedule conflict" },
  { value: "travel_changed", label: "Travel plans changed" },
  { value: "wrong_quantity", label: "Booked wrong quantity or event" },
  { value: "other", label: "Other" },
];

export interface CancelBookingPayload {
  reason?: CancellationReason;
  notes?: string;
}

export interface TicketPassDetails {
  bookingId: string;
  eventName: string;
  dateLabel: string;
  timeRangeLabel: string;
  venueLabel: string;
  ticketCode: string;
  holderName: string;
  ticketCount: number;
  priceInr: number;
  status: BookingStatus;
  isAutoPromoted: boolean;
  promotedDateLabel: string | null;
  gateLabel: string;
  cancellationCutoffLabel: string;
  isPastCancellationCutoff: boolean;
  bannerImageSrc: string;
}

export function isCancellationReason(
  value: unknown,
): value is CancellationReason {
  return (
    value === "schedule_conflict" ||
    value === "travel_changed" ||
    value === "wrong_quantity" ||
    value === "other"
  );
}

export function buildTicketPassDetails(
  booking: BookingItem,
  fallbackHolderName = "Attendee",
): TicketPassDetails {
  return {
    bookingId: booking.id,
    eventName: booking.eventName,
    dateLabel: booking.dateLabel,
    timeRangeLabel: booking.dateLabel,
    venueLabel: booking.venueLabel,
    ticketCode: booking.ticketCode,
    holderName: booking.holderName || fallbackHolderName,
    ticketCount: booking.ticketCount,
    priceInr: booking.priceInr,
    status: booking.status,
    isAutoPromoted: booking.isAutoPromoted,
    promotedDateLabel: booking.isAutoPromoted ? "Promoted from Waitlist" : null,
    gateLabel: "Gate A",
    cancellationCutoffLabel: booking.cancellationCutoffLabel,
    isPastCancellationCutoff: booking.isPastCancellationCutoff,
    bannerImageSrc: "/images/event-sprint-banner.svg",
  };
}
