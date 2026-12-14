import { NextResponse } from "next/server";
import { badRequestResponse, parseJsonBody } from "@/app/api/_utils/request";
import {
  hasFieldErrors,
  isUserRole,
  resolveSafeRedirectPath,
  validateRegisterFields,
  type AuthSessionResponse,
} from "@/types/auth";

export async function POST(request: Request) {
  const body = await parseJsonBody(request);
  if (!body) {
    return badRequestResponse("Invalid JSON request body.");
  }

  const fullName =
    typeof body.fullName === "string" ? body.fullName.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const password = typeof body.password === "string" ? body.password : "";
  const role = body.role;
  const redirectPath =
    typeof body.redirectPath === "string" ? body.redirectPath : null;

  const fieldErrors = validateRegisterFields(fullName, email, password, role);
  if (hasFieldErrors(fieldErrors) || !isUserRole(role)) {
    return badRequestResponse(
      "Please fix the highlighted fields.",
      fieldErrors,
    );
  }

  const defaultDestination = role === "ORGANIZER" ? "/organizer" : "/dashboard";
  const redirectTo = resolveSafeRedirectPath(redirectPath, defaultDestination);

  const response: AuthSessionResponse = {
    user: {
      id: `usr_${role.toLowerCase()}_new`,
      fullName,
      email,
      role,
    },
    redirectTo,
    message: `Account created (${role}). Redirecting to ${redirectTo}...`,
  };

  return NextResponse.json(response, { status: 201 });
}

