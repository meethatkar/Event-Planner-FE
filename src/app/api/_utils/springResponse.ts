import { NextResponse } from "next/server";
import type { BackendErrorResponse } from "@/types/api";
import type { UserRole } from "@/types/auth";

export interface TokenClaims {
  userId: number;
  fullName: string;
  email: string;
  role: UserRole;
}

export function springError(
  status: number,
  error: string,
  message: string,
  fieldErrors?: Record<string, string>,
): NextResponse<BackendErrorResponse> {
  return NextResponse.json(
    {
      status,
      error,
      message,
      timestamp: new Date().toISOString(),
      ...(fieldErrors ? { fieldErrors } : {}),
    },
    { status },
  );
}

export async function parseJsonObject(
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

export function createDemoJwt(claims: TokenClaims): string {
  const header = Buffer.from(
    JSON.stringify({ alg: "HS256", typ: "JWT" }),
  ).toString("base64url");
  const payload = Buffer.from(JSON.stringify(claims)).toString("base64url");
  return `${header}.${payload}.queuepass-demo-sig`;
}

export function requireBearerClaims(request: Request): TokenClaims | null {
  const authHeader = request.headers.get("authorization");
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return null;
  }
  const token = authHeader.slice("Bearer ".length).trim();
  if (!token) {
    return null;
  }

  const parts = token.split(".");
  if (parts.length >= 2) {
    try {
      const decoded = JSON.parse(
        Buffer.from(parts[1], "base64url").toString("utf8"),
      ) as Partial<TokenClaims>;
      if (decoded.email && decoded.fullName) {
        return {
          userId: typeof decoded.userId === "number" ? decoded.userId : 1,
          fullName: decoded.fullName,
          email: decoded.email,
          role: decoded.role === "ORGANIZER" ? "ORGANIZER" : "ATTENDEE",
        };
      }
    } catch {
      // Fall back to default demo claims for opaque tokens.
    }
  }

  return {
    userId: 1,
    fullName: "Priya Nair",
    email: "priya.nair@example.com",
    role: "ATTENDEE",
  };
}

export function requireOrganizerClaims(
  request: Request,
): { claims: TokenClaims } | { errorResponse: NextResponse<BackendErrorResponse> } {
  const claims = requireBearerClaims(request);
  if (!claims) {
    return {
      errorResponse: springError(
        401,
        "Unauthorized",
        "Please sign in to continue.",
      ),
    };
  }
  if (claims.role !== "ORGANIZER") {
    return {
      errorResponse: springError(
        403,
        "Forbidden",
        "Organizer role required to access this resource.",
      ),
    };
  }
  return { claims };
}

