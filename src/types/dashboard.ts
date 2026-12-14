export type BookingStatus = "CONFIRMED" | "PROMOTED" | "CANCELLED";

export type WaitlistStatus = "WAITING" | "PROMOTED";

export type NotificationKind =
  | "PROMOTION"
  | "QUEUE_MOVE"
  | "BOOKING_CONFIRMED";

export type DashboardTab = "bookings" | "waitlists" | "notifications";

export interface BookingItem {
  id: string;
  eventId: string;
  eventName: string;
  dateLabel: string;
  eventDateIso: string;
  venueLabel: string;
  holderName: string;
  ticketCount: number;
  ticketCode: string;
  priceInr: number;
  status: BookingStatus;
  isAutoPromoted: boolean;
  cancellationCutoffLabel: string;
  isPastCancellationCutoff: boolean;
}

export interface WaitlistEntry {
  id: string;
  eventId: string;
  eventName: string;
  dateLabel: string;
  venueLabel: string;
  status: WaitlistStatus;
  queuePosition: number | null;
  requestedSeats: number;
  issuedTicketCode: string | null;
}

export interface NotificationItem {
  id: string;
  eventId: string;
  kind: NotificationKind;
  title: string;
  description: string;
  timestampLabel: string;
  isUnread: boolean;
  ticketCode?: string;
}

export interface AttendeeDashboardData {
  attendeeFirstName: string;
  attendeeShortName: string;
  bookings: BookingItem[];
  waitlists: WaitlistEntry[];
  notifications: NotificationItem[];
}

export interface CancelBookingResponse {
  bookingId: string;
  status: BookingStatus;
}

export interface LeaveWaitlistResponse {
  removedId: string;
}

export interface MarkNotificationsReadResponse {
  unreadCount: number;
}

export function formatInr(amount: number): string {
  return `₹${amount.toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;
}
