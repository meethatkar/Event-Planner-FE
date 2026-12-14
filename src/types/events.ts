export type EventCategory =
  | "Tech"
  | "Music"
  | "Workshop"
  | "Sports"
  | "Business";

export type EventCategoryFilter = "All" | EventCategory;

export type EventSortOption = "eventDate" | "ticketPrice";

export const EVENT_CATEGORY_FILTERS: readonly EventCategoryFilter[] = [
  "All",
  "Tech",
  "Music",
  "Workshop",
  "Sports",
  "Business",
];

export const EVENT_CITIES: readonly string[] = [
  "All",
  "Bengaluru",
  "Mumbai",
  "Delhi NCR",
  "Hyderabad",
  "Pune",
];

export const DEFAULT_EVENT_PAGE_SIZE = 9;
export const MAX_TICKETS_PER_BOOKING = 4;

export interface SpringPageDto<T> {
  content: T[];
  totalPages: number;
  totalElements: number;
  number: number;
  size: number;
}

export interface EventResponseDto {
  id: number;
  title: string;
  description: string;
  category: string;
  city: string;
  venue: string;
  coverImageUrl: string | null;
  eventDate: string;
  ticketPrice: number;
  totalCapacity: number;
  availableSeats: number;
  status: string;
  organizerName: string;
}

export interface PricePreviewResponseDto {
  unitPrice: number;
  quantity: number;
  subtotal: number;
  discountAmount: number;
  finalPrice: number;
  promoApplied?: boolean;
  appliedPromoCode?: string | null;
  message?: string;
}

export interface BookingResponseDto {
  id: number;
  confirmationCode: string;
  eventId: number;
  eventTitle: string;
  eventDate: string;
  venue: string;
  attendeeName: string;
  attendeeEmail: string;
  quantity: number;
  unitPrice: number;
  discountAmount: number;
  finalPrice: number;
  promoCodeUsed: string | null;
  status: string;
  checkedIn: boolean;
  promotedFromWaitlist: boolean;
  createdAt: string;
  cancelledAt: string | null;
}

export interface WaitlistResponseDto {
  id: number;
  eventId: number;
  eventTitle: string;
  attendeeName: string;
  requestedQuantity: number;
  status: string;
  queuePosition: number | null;
  createdAt: string;
  promotedAt: string | null;
}

export interface NotificationResponseDto {
  id: number;
  eventId: number;
  type: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export interface EventSummary {
  id: string;
  title: string;
  category: string;
  city: string;
  venue: string;
  dateLabel: string;
  eventDateIso: string;
  priceInr: number;
  totalCapacity: number;
  availableSeats: number;
  imageSrc: string;
  imageAlt: string;
}

export interface EventDetail extends EventSummary {
  fullDateRangeLabel: string;
  fullVenueAddress: string;
  organizerName: string;
  organizerInitials: string;
  isVerifiedOrganizer: boolean;
  descriptionParagraphs: readonly string[];
  status: string;
}

export interface EventSearchParams {
  query: string;
  category: EventCategoryFilter;
  city: string;
  openOnly: boolean;
  sort: EventSortOption;
  page: number;
}

export interface EventDiscoveryResponse {
  items: EventSummary[];
  totalFiltered: number;
  page: number;
  totalPages: number;
}

export interface EventAvailabilityDisplay {
  occupancyPct: number;
  isSoldOut: boolean;
  isUrgent: boolean;
  badgeText: string;
  badgeVariant: "secondary" | "success";
  seatLabel: string;
}

export interface PricePreview {
  unitPriceInr: number;
  quantity: number;
  subtotalInr: number;
  discountAmountInr: number;
  finalPriceInr: number;
  promoApplied: boolean;
  message: string;
}

export interface BookEventPayload {
  quantity: number;
  promoCode?: string | null;
}

export interface WaitlistEventPayload {
  quantity: number;
}

export interface CheckoutConfirmation {
  mode: "BOOKED" | "WAITLISTED";
  confirmationCode: string;
  quantity: number;
  totalPaidInr: number;
  queuePosition: number | null;
  eventTitle: string;
  fullDateRangeLabel: string;
  fullVenueAddress: string;
}

export function getEventAvailabilityDisplay(
  event: Pick<EventSummary, "totalCapacity" | "availableSeats">,
): EventAvailabilityDisplay {
  const booked = Math.max(0, event.totalCapacity - event.availableSeats);
  const occupancyPct =
    event.totalCapacity > 0
      ? Math.round((booked / event.totalCapacity) * 100)
      : 100;
  const isSoldOut = event.availableSeats === 0;
  const isUrgent = !isSoldOut && occupancyPct >= 85;

  const badgeText = isSoldOut
    ? "SOLD OUT • Waitlist Open"
    : isUrgent
      ? "FEW SEATS LEFT"
      : "OPEN";
  const badgeVariant = isSoldOut || isUrgent ? "secondary" : "success";

  const seatLabel = isSoldOut
    ? `0 / ${event.totalCapacity} seats left`
    : isUrgent
      ? `Only ${event.availableSeats} seats left`
      : `${event.availableSeats} / ${event.totalCapacity} seats left`;

  return {
    occupancyPct,
    isSoldOut,
    isUrgent,
    badgeText,
    badgeVariant,
    seatLabel,
  };
}

export function isEventCategoryFilter(
  value: string | null,
): value is EventCategoryFilter {
  return (
    value !== null &&
    (EVENT_CATEGORY_FILTERS as readonly string[]).includes(value)
  );
}

export function isEventSortOption(
  value: string | null,
): value is EventSortOption {
  return value === "eventDate" || value === "ticketPrice";
}

export function formatEventDateShort(isoDate: string): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) {
    return isoDate;
  }
  const datePart = new Intl.DateTimeFormat("en-IN", {
    weekday: "short",
    month: "short",
    day: "numeric",
  }).format(parsed);
  const timePart = new Intl.DateTimeFormat("en-IN", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(parsed);
  return `${datePart} · ${timePart} IST`;
}

export function formatEventDateFull(isoDate: string): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) {
    return isoDate;
  }
  const datePart = new Intl.DateTimeFormat("en-IN", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(parsed);
  const timePart = new Intl.DateTimeFormat("en-IN", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(parsed);
  return `${datePart} · ${timePart} IST`;
}

export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 0 || !parts[0]) {
    return "QP";
  }
  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}
