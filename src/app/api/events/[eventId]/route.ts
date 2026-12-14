import { connection, NextResponse } from "next/server";
import { getEventDetailById } from "@/app/api/_data/eventsCatalogStore";
import { errorResponse } from "@/app/api/_utils/request";

interface EventDetailRouteContext {
  params: Promise<{ eventId: string }>;
}

export async function GET(
  _request: Request,
  context: EventDetailRouteContext,
) {
  await connection();
  const { eventId } = await context.params;
  const event = getEventDetailById(eventId);

  if (!event) {
    return errorResponse("Event not found.", 404);
  }

  return NextResponse.json(event, { status: 200 });
}

