import { NextResponse } from "next/server";
import { cancelBookingById } from "@/app/api/_data/attendeeDashboardStore";
import { errorResponse } from "@/app/api/_utils/request";
import type { CancelBookingResponse } from "@/types/dashboard";

interface CancelRouteContext {
  params: Promise<{ bookingId: string }>;
}

export async function POST(_request: Request, context: CancelRouteContext) {
  const { bookingId } = await context.params;
  const outcome = cancelBookingById(bookingId);

  if (outcome.kind === "not_found") {
    return errorResponse("Booking not found.", 404);
  }
  if (outcome.kind === "past_cutoff") {
    return errorResponse(
      "Cancellation cutoff has already passed for this event.",
      409,
    );
  }

  const response: CancelBookingResponse = {
    bookingId: outcome.booking.id,
    status: outcome.booking.status,
  };

  return NextResponse.json(response, { status: 200 });
}

