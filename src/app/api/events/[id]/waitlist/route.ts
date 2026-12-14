import { NextResponse } from "next/server";
import { joinSpringWaitlist } from "@/app/api/_data/springCompatStore";
import {
  parseJsonObject,
  requireBearerClaims,
  springError,
} from "@/app/api/_utils/springResponse";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function POST(request: Request, context: RouteContext) {
  const claims = requireBearerClaims(request);
  if (!claims) {
    return springError(401, "Unauthorized", "Please sign in to continue.");
  }

  const body = await parseJsonObject(request);
  if (!body) {
    return springError(400, "Bad Request", "Invalid JSON request body.");
  }

  const requestedQuantity =
    typeof body.requestedQuantity === "number" ? body.requestedQuantity : 1;
  if (
    !Number.isInteger(requestedQuantity) ||
    requestedQuantity < 1 ||
    requestedQuantity > 4
  ) {
    return springError(
      400,
      "Bad Request",
      "Requested quantity must be between 1 and 4.",
    );
  }

  const { id } = await context.params;
  const eventId = Number(id);
  const entry = Number.isInteger(eventId)
    ? joinSpringWaitlist({
        eventId,
        requestedQuantity,
        attendeeName: claims.fullName,
      })
    : null;

  if (!entry) {
    return springError(404, "Not Found", "Event not found.");
  }

  return NextResponse.json(entry, { status: 201 });
}

