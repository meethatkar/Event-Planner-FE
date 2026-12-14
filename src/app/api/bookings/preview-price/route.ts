import { NextResponse } from "next/server";
import { computeSpringPricePreview } from "@/app/api/_data/springCompatStore";
import {
  parseJsonObject,
  requireBearerClaims,
  springError,
} from "@/app/api/_utils/springResponse";

export async function POST(request: Request) {
  const claims = requireBearerClaims(request);
  if (!claims) {
    return springError(401, "Unauthorized", "Please sign in to continue.");
  }

  const body = await parseJsonObject(request);
  if (!body) {
    return springError(400, "Bad Request", "Invalid JSON request body.");
  }

  const eventId = typeof body.eventId === "number" ? body.eventId : Number.NaN;
  const quantity = typeof body.quantity === "number" ? body.quantity : 1;
  const promoCode =
    typeof body.promoCode === "string" ? body.promoCode : undefined;

  if (!Number.isInteger(eventId) || !Number.isInteger(quantity)) {
    return springError(400, "Bad Request", "Invalid event or quantity.");
  }

  const result = computeSpringPricePreview(eventId, quantity, promoCode);
  if ("error" in result) {
    return springError(result.status, "Error", result.error);
  }

  return NextResponse.json(result, { status: 200 });
}

