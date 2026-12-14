import { getJson, postJson } from "@/services/httpClient";
import type {
  BookEventPayload,
  CheckoutConfirmation,
  EventDiscoveryResponse,
  EventSearchParams,
  WaitlistEventPayload,
} from "@/types/events";

export async function fetchEventsCatalog(
  params: EventSearchParams,
  signal?: AbortSignal,
): Promise<EventDiscoveryResponse> {
  const query = new URLSearchParams();
  if (params.query.trim()) {
    query.set("q", params.query.trim());
  }
  if (params.category !== "All") {
    query.set("category", params.category);
  }
  if (params.city !== "All") {
    query.set("city", params.city);
  }
  if (params.openOnly) {
    query.set("openOnly", "true");
  }
  if (params.sort !== "soonest") {
    query.set("sort", params.sort);
  }
  if (params.page > 1) {
    query.set("page", String(params.page));
  }

  const queryString = query.toString();
  const url = queryString ? `/api/events?${queryString}` : "/api/events";
  return getJson<EventDiscoveryResponse>(url, signal);
}

export async function bookEventTickets(
  eventId: string,
  payload: BookEventPayload,
): Promise<CheckoutConfirmation> {
  return postJson<BookEventPayload, CheckoutConfirmation>(
    `/api/events/${encodeURIComponent(eventId)}/book`,
    payload,
  );
}

export async function joinEventWaitlistQueue(
  eventId: string,
  payload: WaitlistEventPayload,
): Promise<CheckoutConfirmation> {
  return postJson<WaitlistEventPayload, CheckoutConfirmation>(
    `/api/events/${encodeURIComponent(eventId)}/waitlist`,
    payload,
  );
}

