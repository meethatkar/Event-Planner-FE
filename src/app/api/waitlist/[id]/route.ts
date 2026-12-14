import { NextResponse } from "next/server";
import { removeSpringWaitlist } from "@/app/api/_data/springCompatStore";
import {
  requireBearerClaims,
  springError,
} from "@/app/api/_utils/springResponse";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function DELETE(request: Request, context: RouteContext) {
  const claims = requireBearerClaims(request);
  if (!claims) {
    return springError(401, "Unauthorized", "Please sign in to continue.");
  }

  const { id } = await context.params;
  const waitlistId = Number(id);
  const removed = Number.isInteger(waitlistId)
    ? removeSpringWaitlist(waitlistId)
    : false;

  if (!removed) {
    return springError(404, "Not Found", "Waitlist entry not found.");
  }

  return new NextResponse(null, { status: 204 });
}

