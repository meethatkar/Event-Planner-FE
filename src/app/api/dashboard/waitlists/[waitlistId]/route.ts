import { NextResponse } from "next/server";
import { removeWaitlistEntryById } from "@/app/api/_data/attendeeDashboardStore";
import { errorResponse } from "@/app/api/_utils/request";
import type { LeaveWaitlistResponse } from "@/types/dashboard";

interface WaitlistRouteContext {
  params: Promise<{ waitlistId: string }>;
}

export async function DELETE(
  _request: Request,
  context: WaitlistRouteContext,
) {
  const { waitlistId } = await context.params;
  const wasRemoved = removeWaitlistEntryById(waitlistId);

  if (!wasRemoved) {
    return errorResponse("Waitlist entry not found.", 404);
  }

  const response: LeaveWaitlistResponse = {
    removedId: waitlistId,
  };

  return NextResponse.json(response, { status: 200 });
}

