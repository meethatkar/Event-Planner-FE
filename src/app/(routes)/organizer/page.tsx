import type { Metadata } from "next";
import { OrganizerConsoleClient } from "@/components/organizer/OrganizerConsoleClient";

export const metadata: Metadata = {
  title: "Organizer Console — QueuePass",
  description:
    "Manage event capacities, promo codes, live FIFO waitlists, and gate check-ins on QueuePass.",
};

export default function OrganizerPage() {
  return <OrganizerConsoleClient />;
}

