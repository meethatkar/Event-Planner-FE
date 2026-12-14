import { NextResponse } from "next/server";
import { toggleRosterCheckinRecord } from "@/app/api/_data/springCompatStore";
import {
  requireOrganizerClaims,
  springError,
} from "@/app/api/_utils/springResponse";

interface RouteContext {
  params: Promise<{ eventId: string; bookingId: string }>;
}

export async function PATCH(request: Request, context: RouteContext) {
  const auth = requireOrganizerClaims(request);
  if ("errorResponse" in auth) {
    return auth.errorResponse;
  }

  const { eventId, bookingId } = await context.params;
  const numericEventId = Number(eventId);
  const numericBookingId = Number(bookingId);

  const updated =
    Number.isInteger(numericEventId) && Number.isInteger(numericBookingId)
      ? toggleRosterCheckinRecord(numericEventId, numericBookingId)
      : null;

  if (!updated) {
    return springError(404, "Not Found", "Attendee booking not found.");
  }

  return NextResponse.json(updated, { status: 200 });
}

