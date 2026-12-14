import type {
  BookingResponseDto,
  EventResponseDto,
  NotificationResponseDto,
  PricePreviewResponseDto,
  SpringPageDto,
  WaitlistResponseDto,
} from "@/types/events";
import type {
  AnalyticsResponseDto,
  CreateEventRequestDto,
  CreatePromoRequestDto,
  PromoResponseDto,
  RosterResponseDto,
} from "@/types/organizer";

const INITIAL_EVENTS: readonly EventResponseDto[] = [
  {
    id: 1,
    title: "React Conf Mumbai 2026",
    description:
      "A full-day single-track engineering conference focused on React Server Components, concurrent rendering patterns, local-first state sync, and production performance diagnostics.\nYour general-admission pass includes all 8 technical talks, lunch and specialty coffee breaks, and access to evening lightning demos.",
    category: "Tech",
    city: "Mumbai",
    venue: "Jio World Convention Centre, BKC",
    coverImageUrl: "/images/events/tech-conf.svg",
    eventDate: "2026-12-19T09:30:00",
    ticketPrice: 1499,
    totalCapacity: 100,
    availableSeats: 3,
    status: "PUBLISHED",
    organizerName: "Mumbai React Collective",
  },
  {
    id: 2,
    title: "Indie Rooftop Acoustic Sessions",
    description:
      "An intimate rooftop acoustic evening featuring four independent singer-songwriters performing stripped-back sets under the Bengaluru skyline.\nAll confirmed passes include reserved terrace seating and one complimentary craft beverage.",
    category: "Music",
    city: "Bengaluru",
    venue: "Skydeck Indiranagar",
    coverImageUrl: "/images/events/indie-music.svg",
    eventDate: "2026-12-20T19:00:00",
    ticketPrice: 699,
    totalCapacity: 60,
    availableSeats: 0,
    status: "PUBLISHED",
    organizerName: "Indiranagar Sound Collective",
  },
  {
    id: 3,
    title: "Design Systems & Tokens Sprint",
    description:
      "A hands-on 4-hour workshop on structuring semantic color tokens, accessible contrast ratios, and multi-brand Tailwind CSS v4 component libraries.\nBring your laptop—every attendee leaves with a production-ready token pipeline.",
    category: "Workshop",
    city: "Pune",
    venue: "Koregaon Park Studio",
    coverImageUrl: "/images/event-sprint-banner.svg",
    eventDate: "2026-12-22T14:00:00",
    ticketPrice: 899,
    totalCapacity: 30,
    availableSeats: 14,
    status: "PUBLISHED",
    organizerName: "Pune Product Guild",
  },
  {
    id: 4,
    title: "Cubbon Sunrise 10K Run Club",
    description:
      "Start your Saturday morning with paced 5K and 10K loops around Cubbon Park led by certified community pacers.\nRegistration includes hydration checkpoints, chip timing, and post-run filter coffee.",
    category: "Sports",
    city: "Bengaluru",
    venue: "Cubbon Park Bandstand",
    coverImageUrl: "/images/events/morning-run.svg",
    eventDate: "2026-12-26T06:00:00",
    ticketPrice: 299,
    totalCapacity: 120,
    availableSeats: 48,
    status: "PUBLISHED",
    organizerName: "Bengaluru Pacers Club",
  },
  {
    id: 5,
    title: "B2B SaaS Founders Roundtable",
    description:
      "Closed-door roundtable for seed-to-Series B SaaS founders covering enterprise pricing experiments, PLG conversion, and net dollar retention benchmarks.",
    category: "Business",
    city: "Delhi NCR",
    venue: "CyberHub Forum",
    coverImageUrl: "/images/events/founder-summit.svg",
    eventDate: "2026-12-29T17:30:00",
    ticketPrice: 1999,
    totalCapacity: 40,
    availableSeats: 4,
    status: "PUBLISHED",
    organizerName: "NCR SaaS Operators",
  },
  {
    id: 6,
    title: "Distributed Systems & AI Meetup",
    description:
      "Evening deep-dive talks on deterministic concurrency control, optimistic locking in Postgres, and low-latency inference queues.",
    category: "Tech",
    city: "Hyderabad",
    venue: "T-Hub Phase 2",
    coverImageUrl: "/images/events/ai-meetup.svg",
    eventDate: "2026-12-31T18:00:00",
    ticketPrice: 499,
    totalCapacity: 80,
    availableSeats: 32,
    status: "PUBLISHED",
    organizerName: "Hyderabad Systems Group",
  },
  {
    id: 7,
    title: "PostgreSQL Concurrency Deep Dive",
    description:
      "Master row-level locks, SELECT FOR UPDATE SKIP LOCKED, serializable transactions, and zero-oversell booking engines in PostgreSQL.",
    category: "Workshop",
    city: "Bengaluru",
    venue: "HSR Layout Makerspace",
    coverImageUrl: "/images/event-sprint-banner.svg",
    eventDate: "2027-01-02T11:00:00",
    ticketPrice: 1199,
    totalCapacity: 25,
    availableSeats: 2,
    status: "PUBLISHED",
    organizerName: "BLR Database Lab",
  },
  {
    id: 8,
    title: "Late Night Vinyl Listening Club",
    description:
      "Full-album analog playback on custom horn speakers with curated jazz, ambient, and Indian fusion pressings.",
    category: "Music",
    city: "Mumbai",
    venue: "Bandra Listening Room",
    coverImageUrl: "/images/events/indie-music.svg",
    eventDate: "2027-01-03T20:30:00",
    ticketPrice: 599,
    totalCapacity: 45,
    availableSeats: 19,
    status: "PUBLISHED",
    organizerName: "Pali Hill Analog",
  },
  {
    id: 9,
    title: "Product Analytics & Growth Clinic",
    description:
      "Live funnel teardowns, cohort retention modeling, and activation experiment design for product managers and growth engineers.",
    category: "Business",
    city: "Pune",
    venue: "Baner Innovation Hub",
    coverImageUrl: "/images/events/founder-summit.svg",
    eventDate: "2027-01-06T16:00:00",
    ticketPrice: 799,
    totalCapacity: 50,
    availableSeats: 0,
    status: "PUBLISHED",
    organizerName: "Pune Product Guild",
  },
];

const INITIAL_BOOKINGS: readonly BookingResponseDto[] = [
  {
    id: 1,
    confirmationCode: "EVT-2026-8F4A2",
    eventId: 1,
    eventTitle: "React Conf Mumbai 2026",
    eventDate: "2026-12-19T09:30:00",
    venue: "Jio World Convention Centre, BKC, Mumbai",
    attendeeName: "Priya Nair",
    attendeeEmail: "priya.nair@example.com",
    quantity: 1,
    unitPrice: 1499,
    discountAmount: 0,
    finalPrice: 1499,
    promoCodeUsed: null,
    status: "CONFIRMED",
    checkedIn: false,
    promotedFromWaitlist: false,
    createdAt: "2026-12-13T16:15:00",
    cancelledAt: null,
  },
  {
    id: 2,
    confirmationCode: "EVT-2026-4C9B1",
    eventId: 3,
    eventTitle: "Design Systems & Tokens Sprint",
    eventDate: "2026-12-22T14:00:00",
    venue: "Koregaon Park Studio, Pune",
    attendeeName: "Priya Nair",
    attendeeEmail: "priya.nair@example.com",
    quantity: 1,
    unitPrice: 899,
    discountAmount: 0,
    finalPrice: 899,
    promoCodeUsed: null,
    status: "CONFIRMED",
    checkedIn: false,
    promotedFromWaitlist: true,
    createdAt: "2026-12-14T15:00:00",
    cancelledAt: null,
  },
];

const INITIAL_WAITLIST: readonly WaitlistResponseDto[] = [
  {
    id: 1,
    eventId: 2,
    eventTitle: "Indie Rooftop Acoustic Sessions",
    attendeeName: "Priya Nair",
    requestedQuantity: 1,
    status: "WAITING",
    queuePosition: 1,
    createdAt: "2026-12-14T14:00:00",
    promotedAt: null,
  },
  {
    id: 2,
    eventId: 9,
    eventTitle: "Product Analytics & Growth Clinic",
    attendeeName: "Priya Nair",
    requestedQuantity: 2,
    status: "WAITING",
    queuePosition: 3,
    createdAt: "2026-12-14T14:30:00",
    promotedAt: null,
  },
];

const INITIAL_NOTIFICATIONS: readonly NotificationResponseDto[] = [
  {
    id: 1,
    eventId: 3,
    type: "WAITLIST_PROMOTED",
    message:
      "A spot opened up! You were auto-promoted for Design Systems & Tokens Sprint.",
    isRead: false,
    createdAt: "2026-12-14T15:05:00",
  },
  {
    id: 2,
    eventId: 2,
    type: "QUEUE_MOVED",
    message:
      "Waitlist position moved up: #2 → #1 in line for Indie Rooftop Acoustic Sessions.",
    isRead: false,
    createdAt: "2026-12-14T14:10:00",
  },
  {
    id: 3,
    eventId: 1,
    type: "BOOKING_CONFIRMED",
    message: "Booking confirmed for React Conf Mumbai 2026 (EVT-2026-8F4A2).",
    isRead: true,
    createdAt: "2026-12-13T16:15:00",
  },
];

const eventsState: EventResponseDto[] = INITIAL_EVENTS.map((e) => ({ ...e }));
const bookingsState: BookingResponseDto[] = INITIAL_BOOKINGS.map((b) => ({
  ...b,
}));
let waitlistState: WaitlistResponseDto[] = INITIAL_WAITLIST.map((w) => ({
  ...w,
}));
const notificationsState: NotificationResponseDto[] = INITIAL_NOTIFICATIONS.map(
  (n) => ({ ...n }),
);

let nextBookingId = 10;
let nextWaitlistId = 10;
let nextUserId = 10;

export function allocateUserId(): number {
  nextUserId += 1;
  return nextUserId;
}

export function querySpringEvents(params: {
  keyword?: string;
  category?: string;
  city?: string;
  onlyAvailable?: boolean;
  page?: number;
  size?: number;
  sortBy?: string;
}): SpringPageDto<EventResponseDto> {
  const keyword = (params.keyword ?? "").trim().toLowerCase();
  const category = params.category ?? "";
  const city = params.city ?? "";
  const onlyAvailable = params.onlyAvailable ?? false;
  const sortBy = params.sortBy ?? "eventDate";
  const size = Math.max(1, params.size ?? 9);

  const filtered = eventsState.filter((ev) => {
    if (category && category !== "All" && ev.category !== category) {
      return false;
    }
    if (city && city !== "All" && ev.city !== city) {
      return false;
    }
    if (onlyAvailable && ev.availableSeats <= 0) {
      return false;
    }
    if (keyword) {
      const hay =
        `${ev.title} ${ev.city} ${ev.venue} ${ev.category}`.toLowerCase();
      if (!hay.includes(keyword)) {
        return false;
      }
    }
    return true;
  });

  filtered.sort((a, b) =>
    sortBy === "ticketPrice"
      ? a.ticketPrice - b.ticketPrice
      : a.eventDate.localeCompare(b.eventDate),
  );

  const totalElements = filtered.length;
  const totalPages = Math.max(1, Math.ceil(totalElements / size));
  const requestedPage = Math.max(0, params.page ?? 0);
  const page = requestedPage < totalPages ? requestedPage : 0;
  const start = page * size;
  const content = filtered.slice(start, start + size).map((e) => ({ ...e }));

  return {
    content,
    totalPages,
    totalElements,
    number: page,
    size,
  };
}

export function findSpringEventById(id: number): EventResponseDto | null {
  const found = eventsState.find((e) => e.id === id);
  return found ? { ...found } : null;
}

export function computeSpringPricePreview(
  eventId: number,
  quantity: number,
  promoCode?: string | null,
): PricePreviewResponseDto | { error: string; status: number } {
  const event = eventsState.find((e) => e.id === eventId);
  if (!event) {
    return { error: "Event not found.", status: 404 };
  }
  const unitPrice = event.ticketPrice;
  const subtotal = unitPrice * quantity;
  const normalized = promoCode?.trim().toUpperCase() ?? "";

  if (!normalized) {
    return {
      unitPrice,
      quantity,
      subtotal,
      discountAmount: 0,
      finalPrice: subtotal,
      promoApplied: false,
      appliedPromoCode: null,
      message: "No promo code applied",
    };
  }

  let discountAmount = 0;
  let message = "";

  if (normalized === "EARLY20" || normalized === "WELCOME20" || normalized === "SAVE20") {
    discountAmount = Math.round(subtotal * 20) / 100;
    message = `Promo ${normalized} applied (20% off)`;
  } else if (normalized === "SAVE500") {
    discountAmount = Math.min(subtotal, 500);
    message = `Promo SAVE500 applied (₹500 off)`;
  } else {
    return {
      unitPrice,
      quantity,
      subtotal,
      discountAmount: 0,
      finalPrice: subtotal,
      promoApplied: false,
      appliedPromoCode: null,
      message: `Promo code "${normalized}" is invalid or expired.`,
    };
  }

  return {
    unitPrice,
    quantity,
    subtotal,
    discountAmount,
    finalPrice: Math.max(0, subtotal - discountAmount),
    promoApplied: true,
    appliedPromoCode: normalized,
    message,
  };
}

export function createSpringBooking(params: {
  eventId: number;
  quantity: number;
  promoCode?: string | null;
  attendeeName: string;
  attendeeEmail: string;
}):
  | { kind: "ok"; booking: BookingResponseDto }
  | { kind: "error"; status: number; message: string } {
  const event = eventsState.find((e) => e.id === params.eventId);
  if (!event) {
    return { kind: "error", status: 404, message: "Event not found." };
  }
  if (new Date(event.eventDate).getTime() <= Date.now()) {
    return {
      kind: "error",
      status: 400,
      message: "Cannot book a past event.",
    };
  }
  if (event.availableSeats < params.quantity) {
    return {
      kind: "error",
      status: 409,
      message:
        "Seats were just booked by another user. Please retry or join the waitlist.",
    };
  }

  const preview = computeSpringPricePreview(
    params.eventId,
    params.quantity,
    params.promoCode,
  );
  if ("error" in preview) {
    return { kind: "error", status: preview.status, message: preview.error };
  }

  event.availableSeats -= params.quantity;
  nextBookingId += 1;

  const booking: BookingResponseDto = {
    id: nextBookingId,
    confirmationCode: `EVT-2026-${nextBookingId.toString(16).toUpperCase().padStart(5, "0")}`,
    eventId: event.id,
    eventTitle: event.title,
    eventDate: event.eventDate,
    venue: `${event.venue}, ${event.city}`,
    attendeeName: params.attendeeName,
    attendeeEmail: params.attendeeEmail,
    quantity: params.quantity,
    unitPrice: preview.unitPrice,
    discountAmount: preview.discountAmount,
    finalPrice: preview.finalPrice,
    promoCodeUsed: preview.promoApplied
      ? (params.promoCode?.trim().toUpperCase() ?? null)
      : null,
    status: "CONFIRMED",
    checkedIn: false,
    promotedFromWaitlist: false,
    createdAt: new Date().toISOString(),
    cancelledAt: null,
  };

  bookingsState.unshift(booking);
  return { kind: "ok", booking: { ...booking } };
}

export function listSpringBookings(
  attendeeName: string,
  attendeeEmail: string,
): BookingResponseDto[] {
  return bookingsState.map((b) => ({
    ...b,
    attendeeName,
    attendeeEmail,
  }));
}

export function cancelSpringBooking(
  bookingId: number,
): BookingResponseDto | null {
  const target = bookingsState.find((b) => b.id === bookingId);
  if (!target) {
    return null;
  }
  target.status = "CANCELLED";
  target.cancelledAt = new Date().toISOString();
  return { ...target };
}

export function joinSpringWaitlist(params: {
  eventId: number;
  requestedQuantity: number;
  attendeeName: string;
}): WaitlistResponseDto | null {
  const event = eventsState.find((e) => e.id === params.eventId);
  if (!event) {
    return null;
  }
  nextWaitlistId += 1;
  const activeCount = waitlistState.filter(
    (w) => w.eventId === params.eventId && w.status === "WAITING",
  ).length;

  const entry: WaitlistResponseDto = {
    id: nextWaitlistId,
    eventId: event.id,
    eventTitle: event.title,
    attendeeName: params.attendeeName,
    requestedQuantity: params.requestedQuantity,
    status: "WAITING",
    queuePosition: activeCount + 1,
    createdAt: new Date().toISOString(),
    promotedAt: null,
  };

  waitlistState.unshift(entry);
  return { ...entry };
}

export function listSpringWaitlist(attendeeName: string): WaitlistResponseDto[] {
  return waitlistState.map((w) => ({ ...w, attendeeName }));
}

export function removeSpringWaitlist(waitlistId: number): boolean {
  const before = waitlistState.length;
  waitlistState = waitlistState.filter((w) => w.id !== waitlistId);
  return waitlistState.length < before;
}

export function listSpringNotifications(): NotificationResponseDto[] {
  return notificationsState.map((n) => ({ ...n }));
}

export function markSpringNotificationRead(
  notificationId: number,
): NotificationResponseDto | null {
  const target = notificationsState.find((n) => n.id === notificationId);
  if (!target) {
    return null;
  }
  target.isRead = true;
  return { ...target };
}

interface StoredPromo extends PromoResponseDto {
  eventId: number;
  global: boolean;
}

const promosState: StoredPromo[] = [
  {
    id: 1,
    eventId: 1,
    global: true,
    code: "EARLY20",
    discountType: "PERCENTAGE",
    discountValue: 20,
    minQuantity: 1,
    maxUses: 50,
    currentUses: 42,
    expiresAt: "2026-12-18T23:59:59",
    active: true,
  },
  {
    id: 2,
    eventId: 1,
    global: true,
    code: "SAVE500",
    discountType: "FIXED_AMOUNT",
    discountValue: 500,
    minQuantity: 1,
    maxUses: 30,
    currentUses: 19,
    expiresAt: "2026-12-25T23:59:59",
    active: true,
  },
];

const extraRosterBookings: BookingResponseDto[] = [
  {
    id: 101,
    confirmationCode: "EVT-2026-3B1C8",
    eventId: 1,
    eventTitle: "React Conf Mumbai 2026",
    eventDate: "2026-12-19T09:30:00",
    venue: "Jio World Convention Centre, BKC, Mumbai",
    attendeeName: "Rohan Kapoor",
    attendeeEmail: "rohan.k@example.com",
    quantity: 2,
    unitPrice: 1499,
    discountAmount: 0,
    finalPrice: 2998,
    promoCodeUsed: null,
    status: "CONFIRMED",
    checkedIn: true,
    promotedFromWaitlist: false,
    createdAt: "2026-12-13T17:00:00",
    cancelledAt: null,
  },
  {
    id: 102,
    confirmationCode: "EVT-2026-9A5D4",
    eventId: 1,
    eventTitle: "React Conf Mumbai 2026",
    eventDate: "2026-12-19T09:30:00",
    venue: "Jio World Convention Centre, BKC, Mumbai",
    attendeeName: "Ananya Desai",
    attendeeEmail: "ananya.d@example.com",
    quantity: 1,
    unitPrice: 1499,
    discountAmount: 0,
    finalPrice: 1499,
    promoCodeUsed: null,
    status: "CONFIRMED",
    checkedIn: false,
    promotedFromWaitlist: false,
    createdAt: "2026-12-13T18:00:00",
    cancelledAt: null,
  },
];

const extraRosterWaitlist: WaitlistResponseDto[] = [
  {
    id: 201,
    eventId: 1,
    eventTitle: "React Conf Mumbai 2026",
    attendeeName: "Meera Joshi",
    requestedQuantity: 1,
    status: "WAITING",
    queuePosition: 1,
    createdAt: "2026-12-14T08:12:00",
    promotedAt: null,
  },
  {
    id: 202,
    eventId: 1,
    eventTitle: "React Conf Mumbai 2026",
    attendeeName: "Kabir Verma",
    requestedQuantity: 2,
    status: "WAITING",
    queuePosition: 2,
    createdAt: "2026-12-14T08:29:00",
    promotedAt: null,
  },
  {
    id: 203,
    eventId: 1,
    eventTitle: "React Conf Mumbai 2026",
    attendeeName: "Siddharth Rao",
    requestedQuantity: 1,
    status: "WAITING",
    queuePosition: 3,
    createdAt: "2026-12-14T08:45:00",
    promotedAt: null,
  },
];

let nextEventId = 20;
let nextPromoId = 10;

export function listOrganizerEvents(): EventResponseDto[] {
  return eventsState.map((ev) => ({ ...ev }));
}

export function createOrganizerEventRecord(
  payload: CreateEventRequestDto,
  organizerName: string,
): EventResponseDto {
  nextEventId += 1;
  const created: EventResponseDto = {
    id: nextEventId,
    title: payload.title,
    description: payload.description || payload.title,
    category: payload.category,
    city: payload.city,
    venue: payload.venue,
    coverImageUrl: payload.coverImageUrl || "/images/events/tech-conf.svg",
    eventDate: payload.eventDate,
    ticketPrice: payload.ticketPrice,
    totalCapacity: payload.totalCapacity,
    availableSeats: payload.totalCapacity,
    status: payload.status || "PUBLISHED",
    organizerName,
  };
  eventsState.unshift(created);
  return { ...created };
}

export function updateOrganizerEventRecord(
  eventId: number,
  payload: CreateEventRequestDto,
): EventResponseDto | null {
  const existing = eventsState.find((ev) => ev.id === eventId);
  if (!existing) {
    return null;
  }

  const booked = Math.max(0, existing.totalCapacity - existing.availableSeats);
  existing.title = payload.title;
  existing.description = payload.description || existing.description;
  existing.category = payload.category;
  existing.city = payload.city;
  existing.venue = payload.venue;
  if (payload.coverImageUrl) {
    existing.coverImageUrl = payload.coverImageUrl;
  }
  existing.eventDate = payload.eventDate;
  existing.ticketPrice = payload.ticketPrice;
  existing.totalCapacity = payload.totalCapacity;
  existing.availableSeats = Math.max(0, payload.totalCapacity - booked);
  existing.status = payload.status || existing.status;

  return { ...existing };
}

function toPromoDto(stored: StoredPromo): PromoResponseDto {
  return {
    id: stored.id,
    code: stored.code,
    discountType: stored.discountType,
    discountValue: stored.discountValue,
    minQuantity: stored.minQuantity,
    maxUses: stored.maxUses,
    currentUses: stored.currentUses,
    expiresAt: stored.expiresAt,
    active: stored.active,
  };
}

export function listEventPromosRecord(eventId: number): PromoResponseDto[] {
  return promosState
    .filter((p) => p.global || p.eventId === eventId)
    .map(toPromoDto);
}

export function createEventPromoRecord(
  eventId: number,
  payload: CreatePromoRequestDto,
): PromoResponseDto | null {
  const event = eventsState.find((ev) => ev.id === eventId);
  if (!event) {
    return null;
  }

  nextPromoId += 1;
  const created: StoredPromo = {
    id: nextPromoId,
    eventId,
    global: payload.global,
    code: payload.code.trim().toUpperCase(),
    discountType: payload.discountType,
    discountValue: payload.discountValue,
    minQuantity: payload.minQuantity,
    maxUses: payload.maxUses,
    currentUses: 0,
    expiresAt: payload.expiresAt,
    active: true,
  };
  promosState.unshift(created);
  return toPromoDto(created);
}

export function getOrganizerRosterRecord(
  eventId: number,
): RosterResponseDto | null {
  const event = eventsState.find((ev) => ev.id === eventId);
  if (!event) {
    return null;
  }

  const allBookings = [...bookingsState, ...extraRosterBookings].filter(
    (b) => b.eventId === eventId && b.status !== "CANCELLED",
  );
  const allWaitlist = [...waitlistState, ...extraRosterWaitlist].filter(
    (w) => w.eventId === eventId && w.status === "WAITING",
  );

  return {
    eventId: event.id,
    eventTitle: event.title,
    totalCapacity: event.totalCapacity,
    availableSeats: event.availableSeats,
    bookings: allBookings.map((b) => ({ ...b })),
    waitlist: allWaitlist.map((w) => ({ ...w })),
  };
}

export function toggleRosterCheckinRecord(
  eventId: number,
  bookingId: number,
): BookingResponseDto | null {
  const target =
    bookingsState.find((b) => b.id === bookingId && b.eventId === eventId) ??
    extraRosterBookings.find(
      (b) => b.id === bookingId && b.eventId === eventId,
    );

  if (!target) {
    return null;
  }

  target.checkedIn = !target.checkedIn;
  return { ...target };
}

export function getOrganizerAnalyticsRecord(): AnalyticsResponseDto {
  const totalEvents = eventsState.length;
  let totalTicketsSold = 0;
  let grossRevenue = 0;
  let sumFill = 0;

  for (const ev of eventsState) {
    const sold = Math.max(0, ev.totalCapacity - ev.availableSeats);
    totalTicketsSold += sold;
    grossRevenue += sold * ev.ticketPrice;
    sumFill += ev.totalCapacity > 0 ? sold / ev.totalCapacity : 0;
  }

  return {
    totalEvents,
    totalTicketsSold,
    grossRevenue,
    averageFillRate: totalEvents > 0 ? sumFill / totalEvents : 0,
  };
}

