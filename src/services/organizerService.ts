import {
  getJson,
  patchJson,
  postJson,
  putJson,
} from "@/services/httpClient";
import { formatInr } from "@/types/dashboard";
import {
  formatEventDateShort,
  type BookingResponseDto,
  type EventResponseDto,
} from "@/types/events";
import type {
  AnalyticsResponseDto,
  CreateEventRequestDto,
  CreatePromoRequestDto,
  EventFormValues,
  OrganizerAnalytics,
  OrganizerEventRoster,
  OrganizerEventRow,
  OrganizerPromoRow,
  PromoFormValues,
  PromoResponseDto,
  RosterResponseDto,
} from "@/types/organizer";

function mapEventDtoToRow(dto: EventResponseDto): OrganizerEventRow {
  const bookedCount = Math.max(0, dto.totalCapacity - dto.availableSeats);
  const fillPct =
    dto.totalCapacity > 0
      ? Math.round((bookedCount / dto.totalCapacity) * 100)
      : 100;

  let statusBadgeText = "OPEN";
  let statusBadgeVariant: OrganizerEventRow["statusBadgeVariant"] = "success";

  if (dto.status === "CANCELLED") {
    statusBadgeText = "CANCELLED";
    statusBadgeVariant = "error";
  } else if (dto.availableSeats === 0) {
    statusBadgeText = "SOLD OUT";
    statusBadgeVariant = "error";
  } else if (fillPct >= 85) {
    statusBadgeText = "FEW SEATS LEFT";
    statusBadgeVariant = "secondary";
  }

  return {
    id: String(dto.id),
    title: dto.title,
    description: dto.description,
    category: dto.category,
    city: dto.city,
    venue: dto.venue,
    coverImageUrl: dto.coverImageUrl ?? "",
    eventDateIso: dto.eventDate,
    dateCityLabel: `${formatEventDateShort(dto.eventDate)} · ${dto.city}`,
    ticketPriceInr: dto.ticketPrice,
    totalCapacity: dto.totalCapacity,
    availableSeats: dto.availableSeats,
    bookedCount,
    fillPct,
    status: dto.status,
    statusBadgeText,
    statusBadgeVariant,
  };
}

function mapPromoDtoToRow(dto: PromoResponseDto): OrganizerPromoRow {
  const discountLabel =
    dto.discountType === "PERCENTAGE"
      ? `${dto.discountValue}% OFF`
      : `${formatInr(dto.discountValue)} OFF`;

  return {
    id: String(dto.id),
    code: dto.code,
    discountType: dto.discountType,
    discountLabel,
    redemptionsLabel: `${dto.currentUses} / ${dto.maxUses}`,
    expiresLabel: formatEventDateShort(dto.expiresAt).split(" · ")[0] ?? dto.expiresAt,
    isActive: dto.active,
  };
}

function mapRosterDto(dto: RosterResponseDto): OrganizerEventRoster {
  return {
    eventId: String(dto.eventId),
    eventTitle: dto.eventTitle,
    totalCapacity: dto.totalCapacity,
    availableSeats: dto.availableSeats,
    attendees: dto.bookings.map((b) => ({
      bookingId: String(b.id),
      attendeeName: b.attendeeName,
      attendeeEmail: b.attendeeEmail,
      confirmationCode: b.confirmationCode,
      quantity: b.quantity,
      checkedIn: b.checkedIn,
    })),
    waitlist: dto.waitlist.map((w, index) => ({
      id: String(w.id),
      position: w.queuePosition ?? index + 1,
      attendeeName: w.attendeeName,
      timestampLabel: formatEventDateShort(w.createdAt),
      requestedQuantity: w.requestedQuantity,
    })),
  };
}

function toCreateEventRequest(
  values: EventFormValues,
  status = "PUBLISHED",
  coverImageUrl = "",
): CreateEventRequestDto {
  const parsedDate = values.eventDateLocal
    ? new Date(values.eventDateLocal)
    : new Date();
  const isoDate = Number.isNaN(parsedDate.getTime())
    ? new Date().toISOString().slice(0, 19)
    : parsedDate.toISOString().slice(0, 19);

  return {
    title: values.title.trim(),
    description: values.description.trim() || values.title.trim(),
    category: values.category,
    city: values.city.trim(),
    venue: values.venue.trim(),
    coverImageUrl,
    eventDate: isoDate,
    ticketPrice: Number(values.ticketPrice) || 0,
    totalCapacity: Math.max(1, Number(values.totalCapacity) || 1),
    status,
  };
}

export async function fetchOrganizerConsoleData(): Promise<{
  events: OrganizerEventRow[];
  analytics: OrganizerAnalytics;
}> {
  const [eventDtos, analyticsDto] = await Promise.all([
    getJson<EventResponseDto[]>("/api/organizer/events"),
    getJson<AnalyticsResponseDto>("/api/organizer/analytics"),
  ]);

  const events = eventDtos.map(mapEventDtoToRow);
  const soldOutEventsCount = events.filter((e) => e.availableSeats === 0).length;
  const openEventsCount = Math.max(0, events.length - soldOutEventsCount);

  const normalizedRate =
    analyticsDto.averageFillRate <= 1
      ? Math.round(analyticsDto.averageFillRate * 1000) / 10
      : Math.round(analyticsDto.averageFillRate * 10) / 10;

  return {
    events,
    analytics: {
      totalEvents: analyticsDto.totalEvents,
      openEventsCount,
      soldOutEventsCount,
      totalTicketsSold: analyticsDto.totalTicketsSold,
      grossRevenueInr: analyticsDto.grossRevenue,
      averageFillRatePct: normalizedRate,
    },
  };
}

export async function createOrganizerEvent(
  values: EventFormValues,
): Promise<OrganizerEventRow> {
  const dto = await postJson<CreateEventRequestDto, EventResponseDto>(
    "/api/organizer/events",
    toCreateEventRequest(values),
  );
  return mapEventDtoToRow(dto);
}

export async function updateOrganizerEvent(
  eventId: string,
  values: EventFormValues,
  status = "PUBLISHED",
  coverImageUrl = "",
): Promise<OrganizerEventRow> {
  const dto = await putJson<CreateEventRequestDto, EventResponseDto>(
    `/api/organizer/events/${encodeURIComponent(eventId)}`,
    toCreateEventRequest(values, status, coverImageUrl),
  );
  return mapEventDtoToRow(dto);
}

export async function fetchEventRoster(
  eventId: string,
): Promise<OrganizerEventRoster> {
  const dto = await getJson<RosterResponseDto>(
    `/api/organizer/events/${encodeURIComponent(eventId)}/roster`,
  );
  return mapRosterDto(dto);
}

export async function toggleAttendeeCheckin(
  eventId: string,
  bookingId: string,
): Promise<{ bookingId: string; checkedIn: boolean }> {
  const dto = await patchJson<undefined, BookingResponseDto>(
    `/api/organizer/events/${encodeURIComponent(eventId)}/roster/${encodeURIComponent(bookingId)}/checkin`,
  );
  return {
    bookingId: String(dto.id),
    checkedIn: dto.checkedIn,
  };
}

export async function fetchEventPromos(
  eventId: string,
): Promise<OrganizerPromoRow[]> {
  const dtos = await getJson<PromoResponseDto[]>(
    `/api/organizer/events/${encodeURIComponent(eventId)}/promos`,
  );
  return dtos.map(mapPromoDtoToRow);
}

export async function createEventPromo(
  eventId: string,
  values: PromoFormValues,
): Promise<OrganizerPromoRow> {
  const parsedExpiry = values.expiresAtLocal
    ? new Date(values.expiresAtLocal)
    : new Date(Date.now() + 14 * 24 * 60 * 60 * 1000);
  const expiresAt = Number.isNaN(parsedExpiry.getTime())
    ? "2026-12-31T23:59:59"
    : parsedExpiry.toISOString().slice(0, 19);

  const payload: CreatePromoRequestDto = {
    code: values.code.trim().toUpperCase(),
    discountType: values.discountType,
    discountValue: Number(values.discountValue),
    minQuantity: 1,
    maxUses: Math.max(1, Number(values.maxUses) || 50),
    expiresAt,
    global: false,
  };

  const dto = await postJson<CreatePromoRequestDto, PromoResponseDto>(
    `/api/organizer/events/${encodeURIComponent(eventId)}/promos`,
    payload,
  );
  return mapPromoDtoToRow(dto);
}

