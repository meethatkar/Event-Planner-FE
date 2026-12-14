import { connection, NextResponse } from "next/server";
import {
  createEventPromoRecord,
  listEventPromosRecord,
} from "@/app/api/_data/springCompatStore";
import {
  parseJsonObject,
  requireOrganizerClaims,
  springError,
} from "@/app/api/_utils/springResponse";
import type { CreatePromoRequestDto, DiscountType } from "@/types/organizer";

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
  if (!Number.isInteger(eventId)) {
    return springError(404, "Not Found", "Event not found.");
  }

  return NextResponse.json(listEventPromosRecord(eventId), { status: 200 });
}

export async function POST(request: Request, context: RouteContext) {
  const auth = requireOrganizerClaims(request);
  if ("errorResponse" in auth) {
    return auth.errorResponse;
  }

  const body = await parseJsonObject(request);
  if (!body) {
    return springError(400, "Bad Request", "Invalid JSON request body.");
  }

  const code =
    typeof body.code === "string" ? body.code.trim().toUpperCase() : "";
  const discountType: DiscountType =
    body.discountType === "FIXED_AMOUNT" ? "FIXED_AMOUNT" : "PERCENTAGE";
  const discountValue =
    typeof body.discountValue === "number" ? body.discountValue : 0;
  const maxUses = typeof body.maxUses === "number" ? body.maxUses : 50;

  if (!code || discountValue <= 0 || maxUses < 1) {
    return springError(
      400,
      "Bad Request",
      "Enter a valid uppercase code and positive discount value.",
    );
  }

  const { id } = await context.params;
  const eventId = Number(id);
  if (!Number.isInteger(eventId)) {
    return springError(404, "Not Found", "Event not found.");
  }

  const dto: CreatePromoRequestDto = {
    code,
    discountType,
    discountValue,
    minQuantity: typeof body.minQuantity === "number" ? body.minQuantity : 1,
    maxUses,
    expiresAt:
      typeof body.expiresAt === "string"
        ? body.expiresAt
        : "2026-12-31T23:59:59",
    global: Boolean(body.global),
  };

  const created = createEventPromoRecord(eventId, dto);
  if (!created) {
    return springError(404, "Not Found", "Event not found.");
  }

  return NextResponse.json(created, { status: 201 });
}

