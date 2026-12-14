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
  city: string;
  venue: string;
  eventDateLocal: string;
  totalCapacity: string;
  ticketPrice: string;
}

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

