import { connection, NextResponse } from "next/server";
import { getOrganizerRosterRecord } from "@/app/api/_data/springCompatStore";
import {
  requireOrganizerClaims,
  springError,
} from "@/app/api/_utils/springResponse";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(request: Request, context: RouteContext) {
  await connection();
  const auth = requireOrganizerClaims(request);
  if ("errorResponse" in auth) {
    return auth.errorResponse;
  }

  const { id } = await context.params;
  const eventId = Number(id);
  const roster = Number.isInteger(eventId)
    ? getOrganizerRosterRecord(eventId)
    : null;

  if (!roster) {
    return springError(404, "Not Found", "Event not found.");
  }

  return NextResponse.json(roster, { status: 200 });
}

