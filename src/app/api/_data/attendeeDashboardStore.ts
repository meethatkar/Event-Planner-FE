import type {
  AttendeeDashboardData,
  BookingItem,
  NotificationItem,
  WaitlistEntry,
} from "@/types/dashboard";
import {
  buildTicketPassDetails,
  type TicketPassDetails,
} from "@/types/tickets";

const INITIAL_BOOKINGS: readonly BookingItem[] = [
  {
    id: "bk-1",
    eventName: "React Conf Mumbai 2026",
    dateLabel: "Sat, Dec 19, 2026 · 9:30 AM IST",
    venueLabel: "Jio World Convention Centre, Mumbai",
    ticketCount: 1,
    ticketCode: "EVT-2026-8F4A2",
    priceInr: 1499,
    status: "CONFIRMED",
    isAutoPromoted: false,
    cancellationCutoffLabel: "Dec 18, 9:30 AM IST (24h before event)",
    isPastCancellationCutoff: false,
  },
  {
    id: "bk-2",
    eventName: "Design Systems & Tokens Sprint",
    dateLabel: "Tue, Dec 22, 2026 · 2:00 PM IST",
    venueLabel: "Koregaon Park Studio, Pune",
    ticketCount: 1,
    ticketCode: "EVT-2026-4C9B1",
    priceInr: 899,
    status: "PROMOTED",
    isAutoPromoted: true,
    cancellationCutoffLabel: "Dec 21, 2:00 PM IST (24h before event)",
    isPastCancellationCutoff: false,
  },
  {
    id: "bk-3",
    eventName: "Distributed Systems & AI Meetup",
    dateLabel: "Today, Dec 14, 2026 · 6:00 PM IST",
    venueLabel: "T-Hub Phase 2, Hyderabad",
    ticketCount: 2,
    ticketCode: "EVT-2026-1D7E9",
    priceInr: 998,
    status: "CONFIRMED",
    isAutoPromoted: false,
    cancellationCutoffLabel: "Past 24h cancellation cutoff",
    isPastCancellationCutoff: true,
  },
];

const INITIAL_WAITLISTS: readonly WaitlistEntry[] = [
  {
    id: "wl-1",
    eventName: "Indie Rooftop Acoustic Sessions",
    dateLabel: "Sun, Dec 20, 2026 · 7:00 PM IST",
    venueLabel: "Skydeck Indiranagar, Bengaluru",
    status: "WAITING",
    queuePosition: 1,
    requestedSeats: 1,
    issuedTicketCode: null,
  },
  {
    id: "wl-2",
    eventName: "Product Analytics & Growth Clinic",
    dateLabel: "Wed, Jan 6, 2027 · 4:00 PM IST",
    venueLabel: "Baner Innovation Hub, Pune",
    status: "WAITING",
    queuePosition: 3,
    requestedSeats: 2,
    issuedTicketCode: null,
  },
  {
    id: "wl-3",
    eventName: "Design Systems & Tokens Sprint",
    dateLabel: "Tue, Dec 22, 2026 · 2:00 PM IST",
    venueLabel: "Koregaon Park Studio, Pune",
    status: "PROMOTED",
    queuePosition: null,
    requestedSeats: 1,
    issuedTicketCode: "EVT-2026-4C9B1",
  },
];

const INITIAL_NOTIFICATIONS: readonly NotificationItem[] = [
  {
    id: "notif-1",
    kind: "PROMOTION",
    title: "You were auto-promoted for Design Systems & Tokens Sprint",
    description:
      "A cancelled seat triggered FIFO auto-promotion. Ticket EVT-2026-4C9B1 is now active.",
    timestampLabel: "12 mins ago",
    isUnread: true,
    ticketCode: "EVT-2026-4C9B1",
  },
  {
    id: "notif-2",
    kind: "QUEUE_MOVE",
    title: "Waitlist position moved up: #2 → #1 in line",
    description:
      "You are next in line for Indie Rooftop Acoustic Sessions.",
    timestampLabel: "2 hours ago",
    isUnread: true,
  },
  {
    id: "notif-3",
    kind: "BOOKING_CONFIRMED",
    title: "Booking confirmed for React Conf Mumbai 2026",
    description: "Yesterday · 4:15 PM",
    timestampLabel: "Yesterday · 4:15 PM",
    isUnread: false,
    ticketCode: "EVT-2026-8F4A2",
  },
];

const bookingsState: BookingItem[] = INITIAL_BOOKINGS.map((item) => ({
  ...item,
}));
let waitlistsState: WaitlistEntry[] = INITIAL_WAITLISTS.map((item) => ({
  ...item,
}));
let notificationsState: NotificationItem[] = INITIAL_NOTIFICATIONS.map(
  (item) => ({ ...item }),
);

export function getDashboardSnapshot(): AttendeeDashboardData {
  return {
    attendeeFirstName: "Priya",
    attendeeShortName: "Priya N.",
    bookings: bookingsState.map((item) => ({ ...item })),
    waitlists: waitlistsState.map((item) => ({ ...item })),
    notifications: notificationsState.map((item) => ({ ...item })),
  };
}

export type CancelBookingOutcome =
  | { kind: "ok"; booking: BookingItem }
  | { kind: "not_found" }
  | { kind: "past_cutoff" };

export function cancelBookingById(bookingId: string): CancelBookingOutcome {
  const target = bookingsState.find((booking) => booking.id === bookingId);
  if (!target) {
    return { kind: "not_found" };
  }
  if (target.isPastCancellationCutoff) {
    return { kind: "past_cutoff" };
  }

  target.status = "CANCELLED";
  return { kind: "ok", booking: { ...target } };
}

export function removeWaitlistEntryById(waitlistId: string): boolean {
  const initialLength = waitlistsState.length;
  waitlistsState = waitlistsState.filter((entry) => entry.id !== waitlistId);
  return waitlistsState.length < initialLength;
}

export function markAllNotificationsAsRead(): number {
  notificationsState = notificationsState.map((item) => ({
    ...item,
    isUnread: false,
  }));
  return 0;
}

export function recordBookedTicket(booking: BookingItem): void {
  bookingsState.unshift(booking);
}

export function recordWaitlistJoin(entry: WaitlistEntry): void {
  waitlistsState.unshift(entry);
}

export function getTicketPassDetails(options: {
  code?: string | null;
  bookingId?: string | null;
  defaultCode: string;
}): TicketPassDetails {
  const matchedById = options.bookingId
    ? bookingsState.find((item) => item.id === options.bookingId)
    : undefined;
  const matchedByCode = options.code
    ? bookingsState.find((item) => item.ticketCode === options.code)
    : undefined;
  const fallbackBooking =
    bookingsState.find((item) => item.ticketCode === options.defaultCode) ??
    bookingsState[0];

  const booking = matchedById ?? matchedByCode ?? fallbackBooking;
  return buildTicketPassDetails(booking);
}
