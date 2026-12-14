import { NextResponse } from "next/server";
import { createSpringBooking } from "@/app/api/_data/springCompatStore";
import {
  parseJsonObject,
  requireBearerClaims,
  springError,
} from "@/app/api/_utils/springResponse";

export async function POST(request: Request) {
  const claims = requireBearerClaims(request);
  if (!claims) {
    return springError(401, "Unauthorized", "Please sign in to continue.");
  }

  const body = await parseJsonObject(request);
  if (!body) {
    return springError(400, "Bad Request", "Invalid JSON request body.");
  }

  const eventId = typeof body.eventId === "number" ? body.eventId : Number.NaN;
  const quantity = typeof body.quantity === "number" ? body.quantity : 1;
  const promoCode =
    typeof body.promoCode === "string" ? body.promoCode : undefined;

  if (
    !Number.isInteger(eventId) ||
    !Number.isInteger(quantity) ||
    quantity < 1 ||
    quantity > 4
  ) {
    return springError(
      400,
      "Bad Request",
      "Quantity must be between 1 and 4 tickets.",
    );
  }

  const outcome = createSpringBooking({
    eventId,
    quantity,
    promoCode,
    attendeeName: claims.fullName,
    attendeeEmail: claims.email,
  });

  if (outcome.kind === "error") {
    return springError(
      outcome.status,
      outcome.status === 409 ? "Conflict" : "Error",
      outcome.message,
    );
  }

  return NextResponse.json(outcome.booking, { status: 201 });
}

