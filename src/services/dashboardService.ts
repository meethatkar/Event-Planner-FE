import {
  deleteRequest,
  getJson,
  patchJson,
  postJson,
} from "@/services/httpClient";
import type {
  AttendeeDashboardData,
  BookingItem,
  BookingStatus,
  CancelBookingResponse,
  LeaveWaitlistResponse,
  MarkNotificationsReadResponse,
  NotificationItem,
  NotificationKind,
  WaitlistEntry,
} from "@/types/dashboard";
import {
  formatEventDateFull,
  formatEventDateShort,
  type BookingResponseDto,
  type NotificationResponseDto,
  type WaitlistResponseDto,
} from "@/types/events";

const CANCELLATION_CUTOFF_HOURS = 24;

function mapBookingStatus(
  rawStatus: string,
  promotedFromWaitlist: boolean,
): BookingStatus {
  if (rawStatus === "CANCELLED") {
    return "CANCELLED";
  }
  if (promotedFromWaitlist || rawStatus === "PROMOTED") {
    return "PROMOTED";
  }
  return "CONFIRMED";
}

function computeCancellationCutoff(eventDateIso: string): {
  isPastCutoff: boolean;
  label: string;
} {
  const eventTime = new Date(eventDateIso).getTime();
  if (Number.isNaN(eventTime)) {
    return { isPastCutoff: false, label: "24h before event" };
  }
  const cutoffMs = eventTime - CANCELLATION_CUTOFF_HOURS * 60 * 60 * 1000;
  const isPastCutoff = Date.now() >= cutoffMs;
  if (isPastCutoff) {
    return { isPastCutoff: true, label: "Past 24h cancellation cutoff" };
  }
  return {
    isPastCutoff: false,
    label: `${formatEventDateShort(new Date(cutoffMs).toISOString())} (24h before event)`,
  };
}

function mapBookingDtoToItem(dto: BookingResponseDto): BookingItem {
  const cutoff = computeCancellationCutoff(dto.eventDate);
  return {
    id: String(dto.id),
    eventId: String(dto.eventId),
    eventName: dto.eventTitle,
    dateLabel: formatEventDateFull(dto.eventDate),
    eventDateIso: dto.eventDate,
    venueLabel: dto.venue,
    holderName: dto.attendeeName,
    ticketCount: dto.quantity,
    ticketCode: dto.confirmationCode,
    priceInr: dto.finalPrice,
    status: mapBookingStatus(dto.status, dto.promotedFromWaitlist),
    isAutoPromoted: dto.promotedFromWaitlist,
    cancellationCutoffLabel: cutoff.label,
    isPastCancellationCutoff: cutoff.isPastCutoff,
  };
}

function mapWaitlistDtoToEntry(
  dto: WaitlistResponseDto,
  bookings: BookingItem[],
): WaitlistEntry {
  const eventId = String(dto.eventId);
  const matchingBooking = bookings.find(
    (b) => b.eventId === eventId && b.status !== "CANCELLED",
  );
  const isPromoted = dto.status === "PROMOTED";

  return {
    id: String(dto.id),
    eventId,
    eventName: dto.eventTitle,
    dateLabel: matchingBooking?.dateLabel ?? formatEventDateShort(dto.createdAt),
    venueLabel: matchingBooking?.venueLabel ?? "Auto-waitlist",
    status: isPromoted ? "PROMOTED" : "WAITING",
    queuePosition: dto.queuePosition,
    requestedSeats: dto.requestedQuantity,
    issuedTicketCode: isPromoted ? (matchingBooking?.ticketCode ?? null) : null,
  };
}

function mapNotificationKind(type: string): NotificationKind {
  if (type === "WAITLIST_PROMOTED" || type.includes("PROMOT")) {
    return "PROMOTION";
  }
  if (type.includes("QUEUE") || type.includes("WAITLIST")) {
    return "QUEUE_MOVE";
  }
  return "BOOKING_CONFIRMED";
}

function mapNotificationDtoToItem(
  dto: NotificationResponseDto,
): NotificationItem {
  return {
    id: String(dto.id),
    eventId: String(dto.eventId),
    kind: mapNotificationKind(dto.type),
    title: dto.message,
    description: formatEventDateFull(dto.createdAt),
    timestampLabel: formatEventDateShort(dto.createdAt),
    isUnread: !dto.isRead,
  };
}

export async function fetchUserBookings(): Promise<BookingItem[]> {
  const dtos = await getJson<BookingResponseDto[]>("/api/bookings/me");
  return dtos.map(mapBookingDtoToItem);
}

export async function fetchAttendeeDashboard(
  attendeeFirstName: string,
  attendeeShortName: string,
): Promise<AttendeeDashboardData> {
  const [bookingDtos, waitlistDtos, notificationDtos] = await Promise.all([
    getJson<BookingResponseDto[]>("/api/bookings/me"),
    getJson<WaitlistResponseDto[]>("/api/waitlist/me"),
    getJson<NotificationResponseDto[]>("/api/notifications"),
  ]);

  const bookings = bookingDtos.map(mapBookingDtoToItem);
  const waitlists = waitlistDtos.map((dto) =>
    mapWaitlistDtoToEntry(dto, bookings),
  );
  const notifications = notificationDtos.map(mapNotificationDtoToItem);

  return {
    attendeeFirstName,
    attendeeShortName,
    bookings,
    waitlists,
    notifications,
  };
}

export async function cancelAttendeeBooking(
  bookingId: string,
): Promise<CancelBookingResponse> {
  const dto = await postJson<undefined, BookingResponseDto>(
    `/api/bookings/${encodeURIComponent(bookingId)}/cancel`,
  );
  return {
    bookingId: String(dto.id),
    status: mapBookingStatus(dto.status, dto.promotedFromWaitlist),
  };
}

export async function leaveWaitlistEntry(
  waitlistId: string,
): Promise<LeaveWaitlistResponse> {
  await deleteRequest(`/api/waitlist/${encodeURIComponent(waitlistId)}`);
  return { removedId: waitlistId };
}

export async function markNotificationAsRead(
  notificationId: string,
): Promise<void> {
  await patchJson<undefined, NotificationResponseDto>(
    `/api/notifications/${encodeURIComponent(notificationId)}/read`,
  );
}

export async function markAllNotificationsRead(
  unreadNotificationIds: string[],
): Promise<MarkNotificationsReadResponse> {
  await Promise.all(
    unreadNotificationIds.map((id) => markNotificationAsRead(id)),
  );
  return { unreadCount: 0 };
}
