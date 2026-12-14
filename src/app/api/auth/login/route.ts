import { NextResponse } from "next/server";
import { badRequestResponse, parseJsonBody } from "@/app/api/_utils/request";
import {
  hasFieldErrors,
  resolveSafeRedirectPath,
  validateEmailAndPassword,
  type AuthSessionResponse,
} from "@/types/auth";

export async function POST(request: Request) {
  const body = await parseJsonBody(request);
  if (!body) {
    return badRequestResponse("Invalid JSON request body.");
  }

  const email = typeof body.email === "string" ? body.email.trim() : "";
  const password = typeof body.password === "string" ? body.password : "";
  const redirectPath =
    typeof body.redirectPath === "string" ? body.redirectPath : null;

  const fieldErrors = validateEmailAndPassword(email, password);
  if (hasFieldErrors(fieldErrors)) {
    return badRequestResponse(
      "Please fix the highlighted fields.",
      fieldErrors,
    );
  }

  const redirectTo = resolveSafeRedirectPath(redirectPath, "/dashboard");
  const displayName = email.split("@")[0] || "Attendee";

  const response: AuthSessionResponse = {
    user: {
      id: "usr_demo_attendee",
      fullName: displayName,
      email,
      role: "ATTENDEE",
    },
    redirectTo,
    message: `Signed in. Redirecting to ${redirectTo}...`,
  };

  return NextResponse.json(response, { status: 200 });
}

