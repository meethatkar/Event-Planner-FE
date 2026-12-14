import { NextResponse } from "next/server";
import { markSpringNotificationRead } from "@/app/api/_data/springCompatStore";
import {
  requireBearerClaims,
  springError,
} from "@/app/api/_utils/springResponse";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function PATCH(request: Request, context: RouteContext) {
  const claims = requireBearerClaims(request);
  if (!claims) {
    return springError(401, "Unauthorized", "Please sign in to continue.");
  }

  const { id } = await context.params;
  const notificationId = Number(id);
  const updated = Number.isInteger(notificationId)
    ? markSpringNotificationRead(notificationId)
    : null;

  if (!updated) {
    return springError(404, "Not Found", "Notification not found.");
  }

  return NextResponse.json(updated, { status: 200 });
}

