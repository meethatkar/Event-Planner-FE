import {
  DEFAULT_EVENT_PAGE_SIZE,
  type EventDiscoveryResponse,
  type EventSearchParams,
  type EventSummary,
} from "@/types/events";

const EVENTS_CATALOG: readonly EventSummary[] = [
  {
    id: "react-conf-mumbai",
    title: "React Conf Mumbai 2026",
    category: "Tech",
    city: "Mumbai",
    venue: "Jio World Convention Centre",
    dateLabel: "Sat, Dec 19 · 9:30 AM IST",
    timestamp: 1,
    priceInr: 1499,
    totalCapacity: 100,
    availableSeats: 3,
    imageSrc: "/images/events/tech-conf.svg",
    imageAlt: "React Conf Mumbai main stage auditorium",
  },
  {
    id: "indie-rooftop-sessions",
    title: "Indie Rooftop Acoustic Sessions",
    category: "Music",
    city: "Bengaluru",
    venue: "Skydeck Indiranagar",
    dateLabel: "Sun, Dec 20 · 7:00 PM IST",
    timestamp: 2,
    priceInr: 699,
    totalCapacity: 60,
    availableSeats: 0,
    imageSrc: "/images/events/indie-music.svg",
    imageAlt: "Indie Rooftop Acoustic Sessions live concert",
  },
  {
    id: "design-systems-sprint",
    title: "Design Systems & Tokens Sprint",
    category: "Workshop",
    city: "Pune",
    venue: "Koregaon Park Studio",
    dateLabel: "Tue, Dec 22 · 2:00 PM IST",
    timestamp: 3,
    priceInr: 899,
    totalCapacity: 30,
    availableSeats: 14,
    imageSrc: "/images/event-sprint-banner.svg",
    imageAlt: "Hands-on UI Design Systems Workshop",
  },
  {
    id: "cubbon-sunrise-10k",
    title: "Cubbon Sunrise 10K Run Club",
    category: "Sports",
    city: "Bengaluru",
    venue: "Cubbon Park Bandstand",
    dateLabel: "Sat, Dec 26 · 6:00 AM IST",
    timestamp: 4,
    priceInr: 299,
    totalCapacity: 120,
    availableSeats: 48,
    imageSrc: "/images/events/morning-run.svg",
    imageAlt: "Cubbon Sunrise 10K Community Run",
  },
  {
    id: "saas-founders-roundtable",
    title: "B2B SaaS Founders Roundtable",
    category: "Business",
    city: "Delhi NCR",
    venue: "CyberHub Forum",
    dateLabel: "Tue, Dec 29 · 5:30 PM IST",
    timestamp: 5,
    priceInr: 1999,
    totalCapacity: 40,
    availableSeats: 4,
    imageSrc: "/images/events/founder-summit.svg",
    imageAlt: "B2B SaaS Founders Roundtable",
  },
  {
    id: "distributed-systems-meetup",
    title: "Distributed Systems & AI Meetup",
    category: "Tech",
    city: "Hyderabad",
    venue: "T-Hub Phase 2",
    dateLabel: "Thu, Dec 31 · 6:00 PM IST",
    timestamp: 6,
    priceInr: 499,
    totalCapacity: 80,
    availableSeats: 32,
    imageSrc: "/images/events/ai-meetup.svg",
    imageAlt: "Distributed Systems & AI Engineering Meetup",
  },
  {
    id: "postgres-concurrency-lab",
    title: "PostgreSQL Concurrency Deep Dive",
    category: "Workshop",
    city: "Bengaluru",
    venue: "HSR Layout Makerspace",
    dateLabel: "Sat, Jan 2 · 11:00 AM IST",
    timestamp: 7,
    priceInr: 1199,
    totalCapacity: 25,
    availableSeats: 2,
    imageSrc: "/images/event-sprint-banner.svg",
    imageAlt: "PostgreSQL Concurrency Deep Dive workshop",
  },
  {
    id: "vinyl-listening-night",
    title: "Late Night Vinyl Listening Club",
    category: "Music",
    city: "Mumbai",
    venue: "Bandra Listening Room",
    dateLabel: "Sun, Jan 3 · 8:30 PM IST",
    timestamp: 8,
    priceInr: 599,
    totalCapacity: 45,
    availableSeats: 19,
    imageSrc: "/images/events/indie-music.svg",
    imageAlt: "Late Night Vinyl Listening Club",
  },
  {
    id: "product-metrics-clinic",
    title: "Product Analytics & Growth Clinic",
    category: "Business",
    city: "Pune",
    venue: "Baner Innovation Hub",
    dateLabel: "Wed, Jan 6 · 4:00 PM IST",
    timestamp: 9,
    priceInr: 799,
    totalCapacity: 50,
    availableSeats: 0,
    imageSrc: "/images/events/founder-summit.svg",
    imageAlt: "Product Analytics & Growth Clinic",
  },
];

export function queryEventsCatalog(
  partial: Partial<EventSearchParams> = {},
): EventDiscoveryResponse {
  const query = (partial.query ?? "").trim().toLowerCase();
  const category = partial.category ?? "All";
  const city = partial.city ?? "All";
  const openOnly = partial.openOnly ?? false;
  const sort = partial.sort ?? "soonest";
  const requestedPage = partial.page ?? 1;

  const filtered = EVENTS_CATALOG.filter((ev) => {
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
  const items = filtered.slice(startIndex, startIndex + DEFAULT_EVENT_PAGE_SIZE);

  return {
    items,
    totalFiltered,
    totalCatalog: EVENTS_CATALOG.length,
    page,
    totalPages,
  };
}

