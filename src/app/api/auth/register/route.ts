import { NextResponse } from "next/server";
import { allocateUserId } from "@/app/api/_data/springCompatStore";
import {
  createDemoJwt,
  parseJsonObject,
  springError,
} from "@/app/api/_utils/springResponse";
import {
  hasFieldErrors,
  isUserRole,
  validateRegisterFields,
  type AuthResponseDto,
} from "@/types/auth";

export async function POST(request: Request) {
  const body = await parseJsonObject(request);
  if (!body) {
    return springError(400, "Bad Request", "Invalid JSON request body.");
  }

  const fullName =
    typeof body.fullName === "string" ? body.fullName.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const password = typeof body.password === "string" ? body.password : "";
  const role = body.role;

  const fieldErrors = validateRegisterFields(fullName, email, password, role);
  if (hasFieldErrors(fieldErrors) || !isUserRole(role)) {
    return springError(
      400,
      "Bad Request",
      "Please fix the highlighted fields.",
      fieldErrors,
    );
  }

  const userId = allocateUserId();
  const token = createDemoJwt({ userId, fullName, email, role });
  const response: AuthResponseDto = {
    token,
    userId,
    fullName,
    email,
    role,
  };

  return NextResponse.json(response, { status: 201 });
}

