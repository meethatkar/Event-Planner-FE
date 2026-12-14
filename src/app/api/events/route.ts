import { NextResponse } from "next/server";
import { queryEventsCatalog } from "@/app/api/_data/eventsCatalogStore";
import {
  EVENT_CITIES,
  isEventCategoryFilter,
  isEventSortOption,
} from "@/types/events";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q") ?? "";
  const rawCategory = searchParams.get("category");
  const rawCity = searchParams.get("city");
  const openOnly = searchParams.get("openOnly") === "true";
  const rawSort = searchParams.get("sort");
  const parsedPage = Number(searchParams.get("page") ?? "1");

  const category = isEventCategoryFilter(rawCategory) ? rawCategory : "All";
  const city =
    rawCity && EVENT_CITIES.includes(rawCity) ? rawCity : "All";
  const sort = isEventSortOption(rawSort) ? rawSort : "soonest";
  const page = Number.isInteger(parsedPage) && parsedPage > 0 ? parsedPage : 1;

  const result = queryEventsCatalog({
    query,
    category,
    city,
    openOnly,
    sort,
    page,
  });

  return NextResponse.json(result, { status: 200 });
}

