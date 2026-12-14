import type { Metadata } from "next";
import { AttendeeDashboardClient } from "@/components/dashboard/AttendeeDashboardClient";

export const metadata: Metadata = {
  title: "My Tickets — QueuePass",
  description:
    "View your confirmed passes, live waitlist positions, and auto-promotion alerts on QueuePass.",
};

export default function AttendeeDashboardPage() {
  return <AttendeeDashboardClient />;
}
