import type {
  BookingResponseDto,
  EventResponseDto,
  NotificationResponseDto,
  PricePreviewResponseDto,
  SpringPageDto,
  WaitlistResponseDto,
} from "@/types/events";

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
      message: "No promo code applied",
    };
  }

  let discountAmount = 0;
  let message = "";

  if (normalized === "EARLY20" || normalized === "WELCOME20") {
    discountAmount = Math.round(subtotal * 0.2);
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

