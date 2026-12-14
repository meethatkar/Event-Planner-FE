import { connection, NextResponse } from "next/server";
import {
  createOrganizerEventRecord,
  listOrganizerEvents,
} from "@/app/api/_data/springCompatStore";
import {
  parseJsonObject,
  requireOrganizerClaims,
  springError,
} from "@/app/api/_utils/springResponse";
import {
  isFutureEventDate,
  type CreateEventRequestDto,
} from "@/types/organizer";

export async function GET(request: Request) {
  await connection();
  const auth = requireOrganizerClaims(request);
  if ("errorResponse" in auth) {
    return auth.errorResponse;
  }

  return NextResponse.json(listOrganizerEvents(), { status: 200 });
}

export async function POST(request: Request) {
  const auth = requireOrganizerClaims(request);
  if ("errorResponse" in auth) {
    return auth.errorResponse;
  }

  const body = await parseJsonObject(request);
  if (!body) {
    return springError(400, "Bad Request", "Invalid JSON request body.");
  }

  const title = typeof body.title === "string" ? body.title.trim() : "";
  const category =
    typeof body.category === "string" ? body.category.trim() : "Tech";
  const city = typeof body.city === "string" ? body.city.trim() : "";
  const venue = typeof body.venue === "string" ? body.venue.trim() : "";
  const eventDate =
    typeof body.eventDate === "string" ? body.eventDate.trim() : "";
  const totalCapacity =
    typeof body.totalCapacity === "number" ? body.totalCapacity : 0;
  const ticketPrice =
    typeof body.ticketPrice === "number" ? body.ticketPrice : 0;

  if (!title || !city || !venue || !eventDate || totalCapacity < 1) {
    return springError(
      400,
      "Bad Request",
      "Title, schedule, city, venue, and capacity (>= 1) are required.",
    );
  }
  if (!isFutureEventDate(eventDate)) {
    return springError(
      400,
      "Bad Request",
      "Event date & time must be in the future.",
    );
  }

  const dto: CreateEventRequestDto = {
    title,
    description:
      typeof body.description === "string" ? body.description.trim() : title,
    category,
    city,
    venue,
    coverImageUrl:
      typeof body.coverImageUrl === "string" ? body.coverImageUrl : "",
    eventDate,
    ticketPrice: Math.max(0, ticketPrice),
    totalCapacity,
    status: typeof body.status === "string" ? body.status : "PUBLISHED",
  };

  const created = createOrganizerEventRecord(dto, auth.claims.fullName);
  return NextResponse.json(created, { status: 201 });
}

