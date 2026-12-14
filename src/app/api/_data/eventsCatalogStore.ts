import {
  recordBookedTicket,
  recordWaitlistJoin,
} from "@/app/api/_data/attendeeDashboardStore";
import {
  DEFAULT_EVENT_PAGE_SIZE,
  evaluatePromoCode,
  MAX_TICKETS_PER_BOOKING,
  type CheckoutConfirmation,
  type EventDetail,
  type EventDiscoveryResponse,
  type EventSearchParams,
  type EventSummary,
} from "@/types/events";

const INITIAL_EVENTS: readonly EventDetail[] = [
  {
    id: "react-conf-mumbai",
    title: "React Conf Mumbai 2026",
    category: "Tech",
    city: "Mumbai",
    venue: "Jio World Convention Centre",
    dateLabel: "Sat, Dec 19 · 9:30 AM IST",
    fullDateRangeLabel: "Sat, Dec 19, 2026 · 9:30 AM – 6:00 PM IST",
    fullVenueAddress: "Jio World Convention Centre, BKC, Mumbai",
    timestamp: 1,
    priceInr: 1499,
    totalCapacity: 100,
    availableSeats: 3,
    imageSrc: "/images/events/tech-conf.svg",
    imageAlt: "React Conf Mumbai 2026 auditorium stage",
    organizerName: "Mumbai React Collective",
    organizerInitials: "MR",
    isVerifiedOrganizer: true,
    descriptionParagraphs: [
      "A full-day single-track engineering conference focused on React Server Components, concurrent rendering patterns, local-first state sync, and production performance diagnostics.",
      "Your general-admission pass includes all 8 technical talks, lunch and specialty coffee breaks, and access to evening lightning demos. Seats are capacity-locked atomically; if the event sells out, our FIFO auto-waitlist promotes you automatically when a spot opens.",
    ],
    nextWaitlistPosition: 1,
  },
  {
    id: "indie-rooftop-sessions",
    title: "Indie Rooftop Acoustic Sessions",
    category: "Music",
    city: "Bengaluru",
    venue: "Skydeck Indiranagar",
    dateLabel: "Sun, Dec 20 · 7:00 PM IST",
    fullDateRangeLabel: "Sun, Dec 20, 2026 · 7:00 PM – 10:30 PM IST",
    fullVenueAddress: "Skydeck Indiranagar, 100 Feet Rd, Bengaluru",
    timestamp: 2,
    priceInr: 699,
    totalCapacity: 60,
    availableSeats: 0,
    imageSrc: "/images/events/indie-music.svg",
    imageAlt: "Indie Rooftop Acoustic Sessions live concert",
    organizerName: "Indiranagar Sound Collective",
    organizerInitials: "IS",
    isVerifiedOrganizer: true,
    descriptionParagraphs: [
      "An intimate rooftop acoustic evening featuring four independent singer-songwriters performing stripped-back sets under the Bengaluru skyline.",
      "All confirmed passes include reserved terrace seating and one complimentary craft beverage. Join the FIFO waitlist to be auto-promoted immediately if a guest cancels.",
    ],
    nextWaitlistPosition: 2,
  },
  {
    id: "design-systems-sprint",
    title: "Design Systems & Tokens Sprint",
    category: "Workshop",
    city: "Pune",
    venue: "Koregaon Park Studio",
    dateLabel: "Tue, Dec 22 · 2:00 PM IST",
    fullDateRangeLabel: "Tue, Dec 22, 2026 · 2:00 PM – 6:00 PM IST",
    fullVenueAddress: "Koregaon Park Studio, Lane 7, Pune",
    timestamp: 3,
    priceInr: 899,
    totalCapacity: 30,
    availableSeats: 14,
    imageSrc: "/images/event-sprint-banner.svg",
    imageAlt: "Hands-on UI Design Systems Workshop",
    organizerName: "Pune Product Guild",
    organizerInitials: "PP",
    isVerifiedOrganizer: true,
    descriptionParagraphs: [
      "A hands-on 4-hour workshop on structuring semantic color tokens, accessible contrast ratios, and multi-brand Tailwind CSS v4 component libraries.",
      "Bring your laptop—every attendee leaves with a production-ready token pipeline and component checklist.",
    ],
    nextWaitlistPosition: 1,
  },
  {
    id: "cubbon-sunrise-10k",
    title: "Cubbon Sunrise 10K Run Club",
    category: "Sports",
    city: "Bengaluru",
    venue: "Cubbon Park Bandstand",
    dateLabel: "Sat, Dec 26 · 6:00 AM IST",
    fullDateRangeLabel: "Sat, Dec 26, 2026 · 6:00 AM – 8:30 AM IST",
    fullVenueAddress: "Cubbon Park Bandstand, Bengaluru",
    timestamp: 4,
    priceInr: 299,
    totalCapacity: 120,
    availableSeats: 48,
    imageSrc: "/images/events/morning-run.svg",
    imageAlt: "Cubbon Sunrise 10K Community Run",
    organizerName: "Bengaluru Pacers Club",
    organizerInitials: "BP",
    isVerifiedOrganizer: true,
    descriptionParagraphs: [
      "Start your Saturday morning with paced 5K and 10K loops around Cubbon Park led by certified community pacers.",
      "Registration includes hydration checkpoints, chip timing, and post-run filter coffee at the Bandstand.",
    ],
    nextWaitlistPosition: 1,
  },
  {
    id: "saas-founders-roundtable",
    title: "B2B SaaS Founders Roundtable",
    category: "Business",
    city: "Delhi NCR",
    venue: "CyberHub Forum",
    dateLabel: "Tue, Dec 29 · 5:30 PM IST",
    fullDateRangeLabel: "Tue, Dec 29, 2026 · 5:30 PM – 8:30 PM IST",
    fullVenueAddress: "CyberHub Forum, DLF Cyber City, Gurugram",
    timestamp: 5,
    priceInr: 1999,
    totalCapacity: 40,
    availableSeats: 4,
    imageSrc: "/images/events/founder-summit.svg",
    imageAlt: "B2B SaaS Founders Roundtable",
    organizerName: "NCR SaaS Operators",
    organizerInitials: "NS",
    isVerifiedOrganizer: true,
    descriptionParagraphs: [
      "Closed-door roundtable for seed-to-Series B SaaS founders covering enterprise pricing experiments, PLG conversion, and net dollar retention benchmarks.",
      "Limited to 40 founders and GTM leads to keep discussions candid and actionable.",
    ],
    nextWaitlistPosition: 1,
  },
  {
    id: "distributed-systems-meetup",
    title: "Distributed Systems & AI Meetup",
    category: "Tech",
    city: "Hyderabad",
    venue: "T-Hub Phase 2",
    dateLabel: "Thu, Dec 31 · 6:00 PM IST",
    fullDateRangeLabel: "Thu, Dec 31, 2026 · 6:00 PM – 9:00 PM IST",
    fullVenueAddress: "T-Hub Phase 2, Raidurg, Hyderabad",
    timestamp: 6,
    priceInr: 499,
    totalCapacity: 80,
    availableSeats: 32,
    imageSrc: "/images/events/ai-meetup.svg",
    imageAlt: "Distributed Systems & AI Engineering Meetup",
    organizerName: "Hyderabad Systems Group",
    organizerInitials: "HS",
    isVerifiedOrganizer: true,
    descriptionParagraphs: [
      "Evening deep-dive talks on deterministic concurrency control, optimistic locking in Postgres, and low-latency inference queues.",
      "Includes dinner snacks and open lightning-talk slots for attendees.",
    ],
    nextWaitlistPosition: 1,
  },
  {
    id: "postgres-concurrency-lab",
    title: "PostgreSQL Concurrency Deep Dive",
    category: "Workshop",
    city: "Bengaluru",
    venue: "HSR Layout Makerspace",
    dateLabel: "Sat, Jan 2 · 11:00 AM IST",
    fullDateRangeLabel: "Sat, Jan 2, 2027 · 11:00 AM – 3:00 PM IST",
    fullVenueAddress: "HSR Layout Makerspace, Sector 2, Bengaluru",
    timestamp: 7,
    priceInr: 1199,
    totalCapacity: 25,
    availableSeats: 2,
    imageSrc: "/images/event-sprint-banner.svg",
    imageAlt: "PostgreSQL Concurrency Deep Dive workshop",
    organizerName: "BLR Database Lab",
    organizerInitials: "BD",
    isVerifiedOrganizer: true,
    descriptionParagraphs: [
      "Master row-level locks, `SELECT FOR UPDATE SKIP LOCKED`, serializable transactions, and zero-oversell booking engines in PostgreSQL.",
      "Capped at 25 engineers for live benchmark labs and query plan profiling.",
    ],
    nextWaitlistPosition: 1,
  },
  {
    id: "vinyl-listening-night",
    title: "Late Night Vinyl Listening Club",
    category: "Music",
    city: "Mumbai",
    venue: "Bandra Listening Room",
    dateLabel: "Sun, Jan 3 · 8:30 PM IST",
    fullDateRangeLabel: "Sun, Jan 3, 2027 · 8:30 PM – 11:30 PM IST",
    fullVenueAddress: "Bandra Listening Room, Pali Hill, Mumbai",
    timestamp: 8,
    priceInr: 599,
    totalCapacity: 45,
    availableSeats: 19,
    imageSrc: "/images/events/indie-music.svg",
    imageAlt: "Late Night Vinyl Listening Club",
    organizerName: "Pali Hill Analog",
    organizerInitials: "PA",
    isVerifiedOrganizer: true,
    descriptionParagraphs: [
      "Full-album analog playback on custom horn speakers with curated jazz, ambient, and Indian fusion pressings.",
      "Seated listening format with quiet conversation breaks between sides.",
    ],
    nextWaitlistPosition: 1,
  },
  {
    id: "product-metrics-clinic",
    title: "Product Analytics & Growth Clinic",
    category: "Business",
    city: "Pune",
    venue: "Baner Innovation Hub",
    dateLabel: "Wed, Jan 6 · 4:00 PM IST",
    fullDateRangeLabel: "Wed, Jan 6, 2027 · 4:00 PM – 7:00 PM IST",
    fullVenueAddress: "Baner Innovation Hub, Pune",
    timestamp: 9,
    priceInr: 799,
    totalCapacity: 50,
    availableSeats: 0,
    imageSrc: "/images/events/founder-summit.svg",
    imageAlt: "Product Analytics & Growth Clinic",
    organizerName: "Pune Product Guild",
    organizerInitials: "PP",
    isVerifiedOrganizer: true,
    descriptionParagraphs: [
      "Live funnel teardowns, cohort retention modeling, and activation experiment design for product managers and growth engineers.",
      "Currently at full capacity—join the FIFO waitlist for instant auto-promotion if a seat opens.",
    ],
    nextWaitlistPosition: 4,
  },
];

const eventsState: EventDetail[] = INITIAL_EVENTS.map((ev) => ({
  ...ev,
  descriptionParagraphs: [...ev.descriptionParagraphs],
}));

let bookingSequence = 100;
let waitlistSequence = 2;

function toEventSummary(record: EventDetail): EventSummary {
  return {
    id: record.id,
    title: record.title,
    category: record.category,
    city: record.city,
    venue: record.venue,
    dateLabel: record.dateLabel,
    timestamp: record.timestamp,
    priceInr: record.priceInr,
    totalCapacity: record.totalCapacity,
    availableSeats: record.availableSeats,
    imageSrc: record.imageSrc,
    imageAlt: record.imageAlt,
  };
}

export function getAllEventIds(): string[] {
  return eventsState.map((ev) => ev.id);
}

export function getEventDetailById(eventId: string): EventDetail | null {
  const found = eventsState.find((ev) => ev.id === eventId);
  if (!found) {
    return null;
  }
  return {
    ...found,
    descriptionParagraphs: [...found.descriptionParagraphs],
  };
}

export function queryEventsCatalog(
  partial: Partial<EventSearchParams> = {},
): EventDiscoveryResponse {
  const query = (partial.query ?? "").trim().toLowerCase();
  const category = partial.category ?? "All";
  const city = partial.city ?? "All";
  const openOnly = partial.openOnly ?? false;
  const sort = partial.sort ?? "soonest";
  const requestedPage = partial.page ?? 1;

  const filtered = eventsState.filter((ev) => {
    if (category !== "All" && ev.category !== category) {
      return false;
    }
    if (city !== "All" && ev.city !== city) {
      return false;
    }
    if (openOnly && ev.availableSeats === 0) {
      return false;
    }
    if (query) {
      const haystack =
        `${ev.title} ${ev.city} ${ev.venue} ${ev.category}`.toLowerCase();
      if (!haystack.includes(query)) {
        return false;
      }
    }
    return true;
  });

  filtered.sort((a, b) =>
    sort === "price-asc" ? a.priceInr - b.priceInr : a.timestamp - b.timestamp,
  );

  const totalFiltered = filtered.length;
  const totalPages = Math.max(
    1,
    Math.ceil(totalFiltered / DEFAULT_EVENT_PAGE_SIZE),
  );
  const page =
    requestedPage >= 1 && requestedPage <= totalPages ? requestedPage : 1;
  const startIndex = (page - 1) * DEFAULT_EVENT_PAGE_SIZE;
  const items = filtered
    .slice(startIndex, startIndex + DEFAULT_EVENT_PAGE_SIZE)
    .map(toEventSummary);

  return {
    items,
    totalFiltered,
    totalCatalog: eventsState.length,
    page,
    totalPages,
  };
}

export type BookSeatsOutcome =
  | { kind: "not_found" }
  | { kind: "invalid_quantity" }
  | { kind: "invalid_promo"; message: string }
  | { kind: "conflict"; nextWaitlistPosition: number }
  | { kind: "ok"; confirmation: CheckoutConfirmation };

export function bookEventSeats(
  eventId: string,
  quantity: number,
  promoCode?: string | null,
): BookSeatsOutcome {
  const event = eventsState.find((ev) => ev.id === eventId);
  if (!event) {
    return { kind: "not_found" };
  }
  if (
    !Number.isInteger(quantity) ||
    quantity < 1 ||
    quantity > MAX_TICKETS_PER_BOOKING
  ) {
    return { kind: "invalid_quantity" };
  }
  if (event.availableSeats < quantity) {
    return {
      kind: "conflict",
      nextWaitlistPosition: event.nextWaitlistPosition,
    };
  }

  const subtotalInr = quantity * event.priceInr;
  let discountInr = 0;

  if (promoCode && promoCode.trim().length > 0) {
    const promoResult = evaluatePromoCode(promoCode, subtotalInr);
    if (!promoResult.valid) {
      return { kind: "invalid_promo", message: promoResult.message };
    }
    discountInr = promoResult.discountInr;
  }

  const totalPaidInr = subtotalInr - discountInr;
  event.availableSeats -= quantity;
  bookingSequence += 1;
  const confirmationCode = `EVT-2026-${bookingSequence.toString(16).toUpperCase().padStart(5, "0")}`;

  recordBookedTicket({
    id: `bk-${bookingSequence}`,
    eventName: event.title,
    dateLabel: event.dateLabel,
    venueLabel: `${event.venue}, ${event.city}`,
    ticketCount: quantity,
    ticketCode: confirmationCode,
    priceInr: totalPaidInr,
    status: "CONFIRMED",
    isAutoPromoted: false,
    cancellationCutoffLabel: "24h before event",
    isPastCancellationCutoff: false,
  });

  return {
    kind: "ok",
    confirmation: {
      mode: "BOOKED",
      confirmationCode,
      quantity,
      totalPaidInr,
      queuePosition: null,
      eventTitle: event.title,
      fullDateRangeLabel: event.fullDateRangeLabel,
      fullVenueAddress: event.fullVenueAddress,
      updatedAvailableSeats: event.availableSeats,
    },
  };
}

export type JoinWaitlistOutcome =
  | { kind: "not_found" }
  | { kind: "invalid_quantity" }
  | { kind: "ok"; confirmation: CheckoutConfirmation };

export function joinEventWaitlist(
  eventId: string,
  quantity: number,
): JoinWaitlistOutcome {
  const event = eventsState.find((ev) => ev.id === eventId);
  if (!event) {
    return { kind: "not_found" };
  }
  if (
    !Number.isInteger(quantity) ||
    quantity < 1 ||
    quantity > MAX_TICKETS_PER_BOOKING
  ) {
    return { kind: "invalid_quantity" };
  }

  const assignedPosition = event.nextWaitlistPosition;
  event.nextWaitlistPosition += 1;
  waitlistSequence += 1;
  const confirmationCode = `WTL-2026-${String(assignedPosition).padStart(3, "0")}`;

  recordWaitlistJoin({
    id: `wl-${waitlistSequence}`,
    eventName: event.title,
    dateLabel: event.dateLabel,
    venueLabel: `${event.venue}, ${event.city}`,
    status: "WAITING",
    queuePosition: assignedPosition,
    requestedSeats: quantity,
    issuedTicketCode: null,
  });

  return {
    kind: "ok",
    confirmation: {
      mode: "WAITLISTED",
      confirmationCode,
      quantity,
      totalPaidInr: 0,
      queuePosition: assignedPosition,
      eventTitle: event.title,
      fullDateRangeLabel: event.fullDateRangeLabel,
      fullVenueAddress: event.fullVenueAddress,
      updatedAvailableSeats: event.availableSeats,
    },
  };
}
