import { connection, NextResponse } from "next/server";
import { findSpringEventById } from "@/app/api/_data/springCompatStore";
import { springError } from "@/app/api/_utils/springResponse";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(_request: Request, context: RouteContext) {
  await connection();
  const { id } = await context.params;
  const numericId = Number(id);
  const event = Number.isInteger(numericId)
    ? findSpringEventById(numericId)
    : null;

  if (!event) {
    return springError(404, "Not Found", "Event not found.");
  }

  return NextResponse.json(event, { status: 200 });
}

