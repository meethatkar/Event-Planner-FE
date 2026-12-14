import { connection, NextResponse } from "next/server";
import { getOrganizerAnalyticsRecord } from "@/app/api/_data/springCompatStore";
import { requireOrganizerClaims } from "@/app/api/_utils/springResponse";

export async function GET(request: Request) {
  await connection();
  const auth = requireOrganizerClaims(request);
  if ("errorResponse" in auth) {
    return auth.errorResponse;
  }

  return NextResponse.json(getOrganizerAnalyticsRecord(), { status: 200 });
}

