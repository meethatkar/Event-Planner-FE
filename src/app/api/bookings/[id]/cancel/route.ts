import { NextResponse } from "next/server";
import { cancelSpringBooking } from "@/app/api/_data/springCompatStore";
import {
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

  const { id } = await context.params;
  const bookingId = Number(id);
  const updated = Number.isInteger(bookingId)
    ? cancelSpringBooking(bookingId)
    : null;

  if (!updated) {
    return springError(404, "Not Found", "Booking not found.");
  }

  return NextResponse.json(updated, { status: 200 });
}

