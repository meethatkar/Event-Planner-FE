import { NextResponse } from "next/server";
import type { ApiErrorPayload } from "@/types/api";

export async function parseJsonBody(
  request: Request,
): Promise<Record<string, unknown> | null> {
  try {
    const parsed: unknown = await request.json();
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
      return null;
    }
    return parsed as Record<string, unknown>;
  } catch {
    return null;
  }
}

export function errorResponse(
  error: string,
  status: number,
  fieldErrors?: Record<string, string>,
): NextResponse<ApiErrorPayload> {
  return NextResponse.json(
    fieldErrors ? { error, fieldErrors } : { error },
    { status },
  );
}

export function badRequestResponse(
  error: string,
  fieldErrors?: Record<string, string>,
): NextResponse<ApiErrorPayload> {
  return errorResponse(error, 400, fieldErrors);
}

