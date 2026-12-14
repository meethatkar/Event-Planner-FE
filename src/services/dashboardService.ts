import { deleteJson, getJson, postJson } from "@/services/httpClient";
import type {
  AttendeeDashboardData,
  CancelBookingResponse,
  LeaveWaitlistResponse,
  MarkNotificationsReadResponse,
} from "@/types/dashboard";
import type { CancelBookingPayload } from "@/types/tickets";

export async function fetchAttendeeDashboard(): Promise<AttendeeDashboardData> {
  return getJson<AttendeeDashboardData>("/api/dashboard");
}

export async function cancelAttendeeBooking(
  bookingId: string,
  payload?: CancelBookingPayload,
): Promise<CancelBookingResponse> {
  return postJson<CancelBookingPayload, CancelBookingResponse>(
    `/api/dashboard/bookings/${encodeURIComponent(bookingId)}/cancel`,
    payload,
  );
}

export async function leaveWaitlistEntry(
  waitlistId: string,
): Promise<LeaveWaitlistResponse> {
  return deleteJson<LeaveWaitlistResponse>(
    `/api/dashboard/waitlists/${encodeURIComponent(waitlistId)}`,
  );
}

export async function markAllNotificationsRead(): Promise<MarkNotificationsReadResponse> {
  return postJson<undefined, MarkNotificationsReadResponse>(
    "/api/dashboard/notifications/read-all",
  );
}

