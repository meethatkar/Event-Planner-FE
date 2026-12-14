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

const PASS_METADATA_BY_CODE: Record<
  string,
  Pick<
    TicketPassDetails,
    "timeRangeLabel" | "venueLabel" | "promotedDateLabel" | "gateLabel"
  >
> = {
  "EVT-2026-8F4A2": {
    timeRangeLabel: "Sat, Dec 19, 2026 · 9:30 AM IST",
    venueLabel: "Jio World Convention Centre, BKC, Mumbai",
    promotedDateLabel: null,
    gateLabel: "Gate A",
  },
  "EVT-2026-4C9B1": {
    timeRangeLabel: "Tue, Dec 22, 2026 · 2:00 PM – 6:00 PM IST",
    venueLabel: "Koregaon Park Studio, Pune",
    promotedDateLabel: "Promoted from Waitlist · Dec 14",
    gateLabel: "Main Gate",
  },
  "EVT-2026-1D7E9": {
    timeRangeLabel: "Today, Dec 14, 2026 · 6:00 PM IST",
    venueLabel: "T-Hub Phase 2, Hyderabad",
    promotedDateLabel: null,
    gateLabel: "Gate B",
  },
};

export function buildTicketPassDetails(
  booking: BookingItem,
  holderName = "Priya Nair",
): TicketPassDetails {
  const meta = PASS_METADATA_BY_CODE[booking.ticketCode];

  return {
    bookingId: booking.id,
    eventName: booking.eventName,
    dateLabel: booking.dateLabel,
    timeRangeLabel: meta?.timeRangeLabel ?? booking.dateLabel,
    venueLabel: meta?.venueLabel ?? booking.venueLabel,
    ticketCode: booking.ticketCode,
    holderName,
    ticketCount: booking.ticketCount,
    priceInr: booking.priceInr,
    status: booking.status,
    isAutoPromoted: booking.isAutoPromoted,
    promotedDateLabel: meta?.promotedDateLabel ?? null,
    gateLabel: meta?.gateLabel ?? "Gate A",
    cancellationCutoffLabel: booking.cancellationCutoffLabel,
    isPastCancellationCutoff: booking.isPastCancellationCutoff,
    bannerImageSrc: "/images/event-sprint-banner.svg",
  };
}

