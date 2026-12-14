import { getJson, postJson } from "@/services/httpClient";
import {
  DEFAULT_EVENT_PAGE_SIZE,
  formatEventDateFull,
  formatEventDateShort,
  getInitials,
  type BookEventPayload,
  type BookingResponseDto,
  type CheckoutConfirmation,
  type EventDetail,
  type EventDiscoveryResponse,
  type EventResponseDto,
  type EventSearchParams,
  type PricePreview,
  type PricePreviewResponseDto,
  type SpringPageDto,
  type WaitlistEventPayload,
  type WaitlistResponseDto,
} from "@/types/events";

const FALLBACK_COVERS_BY_CATEGORY: Record<string, string> = {
  Tech: "/images/events/tech-conf.svg",
  Music: "/images/events/indie-music.svg",
  Workshop: "/images/event-sprint-banner.svg",
  Sports: "/images/events/morning-run.svg",
  Business: "/images/events/founder-summit.svg",
};

function resolveCoverImage(
  coverImageUrl: string | null,
  category: string,
): string {
  if (coverImageUrl && coverImageUrl.trim().length > 0) {
    return coverImageUrl.trim();
  }
  return FALLBACK_COVERS_BY_CATEGORY[category] ?? "/images/events/tech-conf.svg";
}

function mapEventDtoToSummary(dto: EventResponseDto) {
  return {
    id: String(dto.id),
    title: dto.title,
    category: dto.category,
    city: dto.city,
    venue: dto.venue,
    dateLabel: formatEventDateShort(dto.eventDate),
    eventDateIso: dto.eventDate,
    priceInr: dto.ticketPrice,
    totalCapacity: dto.totalCapacity,
    availableSeats: dto.availableSeats,
    imageSrc: resolveCoverImage(dto.coverImageUrl, dto.category),
    imageAlt: dto.title,
  };
}

function mapEventDtoToDetail(dto: EventResponseDto): EventDetail {
  const summary = mapEventDtoToSummary(dto);
  const paragraphs = dto.description
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean);

  return {
    ...summary,
    fullDateRangeLabel: formatEventDateFull(dto.eventDate),
    fullVenueAddress: `${dto.venue}, ${dto.city}`,
    organizerName: dto.organizerName || "QueuePass Organizer",
    organizerInitials: getInitials(dto.organizerName || "QueuePass Organizer"),
    isVerifiedOrganizer: true,
    descriptionParagraphs:
      paragraphs.length > 0 ? paragraphs : [dto.description || dto.title],
    status: dto.status,
  };
}

export async function fetchEventsCatalog(
  params: EventSearchParams,
  signal?: AbortSignal,
): Promise<EventDiscoveryResponse> {
  const query: Record<string, string | number | boolean> = {
    page: Math.max(0, params.page - 1),
    size: DEFAULT_EVENT_PAGE_SIZE,
    sortBy: params.sort,
  };

  if (params.query.trim()) {
    query.keyword = params.query.trim();
  }
  if (params.category !== "All") {
    query.category = params.category;
  }
  if (params.city !== "All") {
    query.city = params.city;
  }
  if (params.openOnly) {
    query.onlyAvailable = true;
  }

  const dto = await getJson<SpringPageDto<EventResponseDto>>("/api/events", {
    params: query,
    signal,
  });

  return {
    items: dto.content.map(mapEventDtoToSummary),
    totalFiltered: dto.totalElements,
    page: dto.number + 1,
    totalPages: Math.max(1, dto.totalPages),
  };
}

export async function fetchEventById(
  eventId: string,
  signal?: AbortSignal,
): Promise<EventDetail> {
  const dto = await getJson<EventResponseDto>(
    `/api/events/${encodeURIComponent(eventId)}`,
    { signal },
  );
  return mapEventDtoToDetail(dto);
}

interface PreviewPriceRequestDto {
  eventId: number;
  quantity: number;
  promoCode?: string;
}

export async function previewBookingPrice(
  eventId: string,
  quantity: number,
  promoCode?: string | null,
): Promise<PricePreview> {
  const body: PreviewPriceRequestDto = {
    eventId: Number(eventId),
    quantity,
  };
  if (promoCode && promoCode.trim().length > 0) {
    body.promoCode = promoCode.trim().toUpperCase();
  }

  const dto = await postJson<PreviewPriceRequestDto, PricePreviewResponseDto>(
    "/api/bookings/preview-price",
    body,
  );

  const promoApplied =
    typeof dto.promoApplied === "boolean"
      ? dto.promoApplied
      : Boolean(dto.appliedPromoCode) && dto.discountAmount > 0;
  const appliedCode = dto.appliedPromoCode ?? (promoApplied ? body.promoCode : null);
  const message =
    dto.message ||
    (promoApplied && appliedCode
      ? `Code ${appliedCode} applied (₹${dto.discountAmount.toLocaleString("en-IN", { maximumFractionDigits: 2 })} off).`
      : body.promoCode
        ? `Promo code "${body.promoCode}" is invalid or expired.`
        : "");

  return {
    unitPriceInr: dto.unitPrice,
    quantity: dto.quantity,
    subtotalInr: dto.subtotal,
    discountAmountInr: dto.discountAmount,
    finalPriceInr: dto.finalPrice,
    promoApplied,
    message,
  };
}

interface CreateBookingRequestDto {
  eventId: number;
  quantity: number;
  promoCode?: string;
}

export async function bookEventTickets(
  eventId: string,
  payload: BookEventPayload,
  eventMeta: { fullDateRangeLabel: string; fullVenueAddress: string },
): Promise<CheckoutConfirmation> {
  const body: CreateBookingRequestDto = {
    eventId: Number(eventId),
    quantity: payload.quantity,
  };
  if (payload.promoCode && payload.promoCode.trim().length > 0) {
    body.promoCode = payload.promoCode.trim().toUpperCase();
  }

  const dto = await postJson<CreateBookingRequestDto, BookingResponseDto>(
    "/api/bookings",
    body,
  );

  return {
    mode: "BOOKED",
    confirmationCode: dto.confirmationCode,
    quantity: dto.quantity,
    totalPaidInr: dto.finalPrice,
    queuePosition: null,
    eventTitle: dto.eventTitle,
    fullDateRangeLabel: formatEventDateFull(dto.eventDate) || eventMeta.fullDateRangeLabel,
    fullVenueAddress: dto.venue || eventMeta.fullVenueAddress,
  };
}

interface JoinWaitlistRequestDto {
  requestedQuantity: number;
}

export async function joinEventWaitlistQueue(
  eventId: string,
  payload: WaitlistEventPayload,
  eventMeta: {
    eventTitle: string;
    fullDateRangeLabel: string;
    fullVenueAddress: string;
  },
): Promise<CheckoutConfirmation> {
  const dto = await postJson<JoinWaitlistRequestDto, WaitlistResponseDto>(
    `/api/events/${encodeURIComponent(eventId)}/waitlist`,
    { requestedQuantity: payload.quantity },
  );

  const pos = dto.queuePosition ?? 1;
  return {
    mode: "WAITLISTED",
    confirmationCode: `WTL-${dto.id}-${String(pos).padStart(3, "0")}`,
    quantity: dto.requestedQuantity,
    totalPaidInr: 0,
    queuePosition: pos,
    eventTitle: dto.eventTitle || eventMeta.eventTitle,
    fullDateRangeLabel: eventMeta.fullDateRangeLabel,
    fullVenueAddress: eventMeta.fullVenueAddress,
  };
}
