import { deleteJson, getJson, postJson } from "@/services/httpClient";
import type {
  AttendeeDashboardData,
  CancelBookingResponse,
  LeaveWaitlistResponse,
  MarkNotificationsReadResponse,
} from "@/types/dashboard";

export async function fetchAttendeeDashboard(): Promise<AttendeeDashboardData> {
  return getJson<AttendeeDashboardData>("/api/dashboard");
}

export async function cancelAttendeeBooking(
  bookingId: string,
): Promise<CancelBookingResponse> {
  return postJson<undefined, CancelBookingResponse>(
    `/api/dashboard/bookings/${encodeURIComponent(bookingId)}/cancel`,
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

