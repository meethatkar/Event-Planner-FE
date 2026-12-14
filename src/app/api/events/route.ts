import { NextResponse } from "next/server";
import { querySpringEvents } from "@/app/api/_data/springCompatStore";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const keyword = searchParams.get("keyword") ?? "";
  const category = searchParams.get("category") ?? "";
  const city = searchParams.get("city") ?? "";
  const onlyAvailable = searchParams.get("onlyAvailable") === "true";
  const page = Number(searchParams.get("page") ?? "0");
  const size = Number(searchParams.get("size") ?? "9");
  const sortBy = searchParams.get("sortBy") ?? "eventDate";

  const result = querySpringEvents({
    keyword,
    category,
    city,
    onlyAvailable,
    page: Number.isFinite(page) ? page : 0,
    size: Number.isFinite(size) ? size : 9,
    sortBy,
  });

  return NextResponse.json(result, { status: 200 });
}

