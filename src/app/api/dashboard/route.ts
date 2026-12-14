import { connection, NextResponse } from "next/server";
import { getDashboardSnapshot } from "@/app/api/_data/attendeeDashboardStore";

export async function GET() {
  await connection();
  return NextResponse.json(getDashboardSnapshot(), { status: 200 });
}
