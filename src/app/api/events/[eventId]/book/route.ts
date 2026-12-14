import { NextResponse } from "next/server";
import { bookEventSeats } from "@/app/api/_data/eventsCatalogStore";
import {
  badRequestResponse,
  errorResponse,
  parseJsonBody,
} from "@/app/api/_utils/request";

interface BookEventRouteContext {
  params: Promise<{ eventId: string }>;
}

export async function POST(
  request: Request,
  context: BookEventRouteContext,
) {
  const body = await parseJsonBody(request);
  if (!body) {
    return badRequestResponse("Invalid JSON request body.");
  }

  const quantity =
    typeof body.quantity === "number" ? body.quantity : Number.NaN;
  const promoCode =
    typeof body.promoCode === "string" ? body.promoCode : null;

  const { eventId } = await context.params;
  const outcome = bookEventSeats(eventId, quantity, promoCode);

  if (outcome.kind === "not_found") {
    return errorResponse("Event not found.", 404);
  }
  if (outcome.kind === "invalid_quantity") {
    return badRequestResponse("Quantity must be between 1 and 4 tickets.");
  }
  if (outcome.kind === "invalid_promo") {
    return badRequestResponse(outcome.message);
  }
  if (outcome.kind === "conflict") {
    return errorResponse(
      "The last seat was just booked by someone else.",
      409,
    );
  }

  return NextResponse.json(outcome.confirmation, { status: 201 });
}

