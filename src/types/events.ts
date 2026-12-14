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

