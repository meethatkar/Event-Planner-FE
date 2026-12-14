import { getJson } from "@/services/httpClient";
import type {
  EventDiscoveryResponse,
  EventSearchParams,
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

