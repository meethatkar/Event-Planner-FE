import { NextResponse } from "next/server";
import { markAllNotificationsAsRead } from "@/app/api/_data/attendeeDashboardStore";
import type { MarkNotificationsReadResponse } from "@/types/dashboard";

export async function POST() {
  const unreadCount = markAllNotificationsAsRead();
  const response: MarkNotificationsReadResponse = { unreadCount };
  return NextResponse.json(response, { status: 200 });
}

