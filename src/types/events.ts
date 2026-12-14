export type EventCategory =
  | "Tech"
  | "Music"
  | "Workshop"
  | "Sports"
  | "Business";

export type EventCategoryFilter = "All" | EventCategory;

export type EventSortOption = "soonest" | "price-asc";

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

export const DEFAULT_EVENT_PAGE_SIZE = 6;

export interface EventSummary {
  id: string;
  title: string;
  category: EventCategory;
  city: string;
  venue: string;
  dateLabel: string;
  timestamp: number;
  priceInr: number;
  totalCapacity: number;
  availableSeats: number;
  imageSrc: string;
  imageAlt: string;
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
  totalCatalog: number;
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

export function getEventAvailabilityDisplay(
  event: EventSummary,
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
  return value === "soonest" || value === "price-asc";
}

export const MAX_TICKETS_PER_BOOKING = 4;

export interface EventDetail extends EventSummary {
  fullDateRangeLabel: string;
  fullVenueAddress: string;
  organizerName: string;
  organizerInitials: string;
  isVerifiedOrganizer: boolean;
  descriptionParagraphs: readonly string[];
  nextWaitlistPosition: number;
}

export interface PromoRule {
  code: string;
  discountPct?: number;
  flatInr?: number;
  label: string;
}

const VALID_PROMO_RULES: Record<string, PromoRule> = {
  EARLY20: { code: "EARLY20", discountPct: 20, label: "20% off" },
  SAVE500: { code: "SAVE500", flatInr: 500, label: "₹500 off" },
};

export type PromoEvaluation =
  | {
      valid: true;
      code: string;
      discountInr: number;
      label: string;
    }
  | {
      valid: false;
      message: string;
    };

export function evaluatePromoCode(
  rawCode: string,
  subtotalInr: number,
): PromoEvaluation {
  const normalized = rawCode.trim().toUpperCase();
  if (!normalized) {
    return { valid: false, message: "Enter a promo code to apply." };
  }

  const rule = VALID_PROMO_RULES[normalized];
  if (!rule) {
    return {
      valid: false,
      message: `Promo code "${normalized}" is invalid or expired.`,
    };
  }

  const discountInr = rule.discountPct
    ? Math.round(subtotalInr * (rule.discountPct / 100))
    : Math.min(subtotalInr, rule.flatInr ?? 0);

  return {
    valid: true,
    code: rule.code,
    discountInr,
    label: rule.label,
  };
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
  updatedAvailableSeats: number;
}

