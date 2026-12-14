import { NextResponse } from "next/server";
import { joinEventWaitlist } from "@/app/api/_data/eventsCatalogStore";
import {
  badRequestResponse,
  errorResponse,
  parseJsonBody,
} from "@/app/api/_utils/request";

interface WaitlistEventRouteContext {
  params: Promise<{ eventId: string }>;
}

export async function POST(
  request: Request,
  context: WaitlistEventRouteContext,
) {
  const body = await parseJsonBody(request);
  if (!body) {
    return badRequestResponse("Invalid JSON request body.");
  }

  const quantity =
    typeof body.quantity === "number" ? body.quantity : Number.NaN;

  const { eventId } = await context.params;
  const outcome = joinEventWaitlist(eventId, quantity);

  if (outcome.kind === "not_found") {
    return errorResponse("Event not found.", 404);
  }
  if (outcome.kind === "invalid_quantity") {
    return badRequestResponse("Quantity must be between 1 and 4 seats.");
  }

  return NextResponse.json(outcome.confirmation, { status: 201 });
}

