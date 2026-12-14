import { NextResponse } from "next/server";
import {
  createDemoJwt,
  parseJsonObject,
  springError,
} from "@/app/api/_utils/springResponse";
import {
  hasFieldErrors,
  validateEmailAndPassword,
  type AuthResponseDto,
} from "@/types/auth";

export async function POST(request: Request) {
  const body = await parseJsonObject(request);
  if (!body) {
    return springError(400, "Bad Request", "Invalid JSON request body.");
  }

  const email = typeof body.email === "string" ? body.email.trim() : "";
  const password = typeof body.password === "string" ? body.password : "";

  const fieldErrors = validateEmailAndPassword(email, password);
  if (hasFieldErrors(fieldErrors)) {
    return springError(
      400,
      "Bad Request",
      "Please fix the highlighted fields.",
      fieldErrors,
    );
  }

  const isOrganizer = email.toLowerCase().includes("organizer");
  const role = isOrganizer ? "ORGANIZER" : "ATTENDEE";
  const fullName = email.split("@")[0] || "QueuePass User";
  const userId = 1;
  const token = createDemoJwt({ userId, fullName, email, role });

  const response: AuthResponseDto = {
    token,
    userId,
    fullName,
    email,
    role,
  };

  return NextResponse.json(response, { status: 200 });
}

