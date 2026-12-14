import { NextResponse } from "next/server";
import { cancelBookingById } from "@/app/api/_data/attendeeDashboardStore";
import {
  badRequestResponse,
  errorResponse,
  parseJsonBody,
} from "@/app/api/_utils/request";
import type { CancelBookingResponse } from "@/types/dashboard";
import { isCancellationReason } from "@/types/tickets";

interface CancelRouteContext {
  params: Promise<{ bookingId: string }>;
}

export async function POST(request: Request, context: CancelRouteContext) {
  const rawText = await request.text();
  if (rawText.trim().length > 0) {
    const parsedRequest = new Request(request.url, {
      method: "POST",
      body: rawText,
      headers: request.headers,
    });
    const body = await parseJsonBody(parsedRequest);
    if (!body) {
      return badRequestResponse("Invalid JSON request body.");
    }
    if (body.reason !== undefined && !isCancellationReason(body.reason)) {
      return badRequestResponse("Please select a valid cancellation reason.", {
        reason: "Please select a reason for cancelling.",
      });
    }
  }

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
