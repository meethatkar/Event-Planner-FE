import type { BadgeVariant } from "@/components/outer-components";
import type { BookingResponseDto, WaitlistResponseDto } from "@/types/events";

export type OrganizerTab = "events" | "attendees" | "promos";

export type DiscountType = "PERCENTAGE" | "FIXED_AMOUNT";

export interface CreateEventRequestDto {
  title: string;
  description: string;
  category: string;
  city: string;
  venue: string;
  coverImageUrl: string;
  eventDate: string;
  ticketPrice: number;
  totalCapacity: number;
  status: string;
}

export interface CreatePromoRequestDto {
  code: string;
  discountType: DiscountType;
  discountValue: number;
  minQuantity: number;
  maxUses: number;
  expiresAt: string;
  global: boolean;
}

export interface PromoResponseDto {
  id: number;
  code: string;
  discountType: DiscountType;
  discountValue: number;
  minQuantity: number;
  maxUses: number;
  currentUses: number;
  expiresAt: string;
  active: boolean;
}

export interface RosterResponseDto {
  eventId: number;
  eventTitle: string;
  totalCapacity: number;
  availableSeats: number;
  bookings: BookingResponseDto[];
  waitlist: WaitlistResponseDto[];
}

export interface AnalyticsResponseDto {
  totalEvents: number;
  totalTicketsSold: number;
  grossRevenue: number;
  averageFillRate: number;
}

export interface OrganizerEventRow {
  id: string;
  title: string;
  description: string;
  category: string;
  city: string;
  venue: string;
  coverImageUrl: string;
  eventDateIso: string;
  dateCityLabel: string;
  ticketPriceInr: number;
  totalCapacity: number;
  availableSeats: number;
  bookedCount: number;
  fillPct: number;
  status: string;
  statusBadgeText: string;
  statusBadgeVariant: BadgeVariant;
}

export interface OrganizerAnalytics {
  totalEvents: number;
  openEventsCount: number;
  soldOutEventsCount: number;
  totalTicketsSold: number;
  grossRevenueInr: number;
  averageFillRatePct: number;
}

export interface RosterAttendeeRow {
  bookingId: string;
  attendeeName: string;
  attendeeEmail: string;
  confirmationCode: string;
  quantity: number;
  checkedIn: boolean;
}

export interface RosterWaitlistRow {
  id: string;
  position: number;
  attendeeName: string;
  timestampLabel: string;
  requestedQuantity: number;
}

export interface OrganizerEventRoster {
  eventId: string;
  eventTitle: string;
  totalCapacity: number;
  availableSeats: number;
  attendees: RosterAttendeeRow[];
  waitlist: RosterWaitlistRow[];
}

export interface OrganizerPromoRow {
  id: string;
  code: string;
  discountType: DiscountType;
  discountLabel: string;
  redemptionsLabel: string;
  expiresLabel: string;
  isActive: boolean;
}

export interface EventFormValues {
  title: string;
  description: string;
  category: string;
  coverImageUrl: string;
  city: string;
  venue: string;
  eventDateLocal: string;
  totalCapacity: string;
  ticketPrice: string;
}

export const EVENT_COVER_PRESETS: readonly { value: string; label: string }[] = [
  { value: "/images/events/tech-conf.svg", label: "Tech Conference Stage" },
  { value: "/images/event-sprint-banner.svg", label: "Design Studio Workshop" },
  { value: "/images/events/indie-music.svg", label: "Rooftop Live Music" },
  { value: "/images/events/morning-run.svg", label: "Morning Run & Sports" },
  { value: "/images/events/founder-summit.svg", label: "Founders & Business" },
  { value: "/images/events/ai-meetup.svg", label: "AI & Systems Meetup" },
];

export interface PromoFormValues {
  code: string;
  discountType: DiscountType;
  discountValue: string;
  maxUses: string;
  expiresAtLocal: string;
}

export function formatDateTimeLocalInput(isoDate: string): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) {
    return "";
  }
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${parsed.getFullYear()}-${pad(parsed.getMonth() + 1)}-${pad(parsed.getDate())}T${pad(parsed.getHours())}:${pad(parsed.getMinutes())}`;
}

export function getMinFutureDateTimeLocal(): string {
  return formatDateTimeLocalInput(new Date(Date.now() + 60_000).toISOString());
}

export function isFutureEventDate(dateValue: string): boolean {
  if (!dateValue) {
    return false;
  }
  const parsed = new Date(dateValue);
  if (Number.isNaN(parsed.getTime())) {
    return false;
  }
  return parsed.getTime() > Date.now();
}

export function toLocalDateTimeIso(dateLocal: string): string {
  const trimmed = dateLocal.trim();
  if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(trimmed)) {
    return `${trimmed}:00`;
  }
  if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/.test(trimmed)) {
    return trimmed.slice(0, 19);
  }
  return formatDateTimeLocalInput(trimmed) + ":00";
}

