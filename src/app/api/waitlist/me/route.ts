import { connection, NextResponse } from "next/server";
import { listSpringWaitlist } from "@/app/api/_data/springCompatStore";
import {
  requireBearerClaims,
  springError,
} from "@/app/api/_utils/springResponse";

export async function GET(request: Request) {
  await connection();
  const claims = requireBearerClaims(request);
  if (!claims) {
    return springError(401, "Unauthorized", "Please sign in to continue.");
  }

  return NextResponse.json(listSpringWaitlist(claims.fullName), { status: 200 });
}

