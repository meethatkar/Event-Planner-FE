import type { Metadata } from "next";
import { CreateEventFormView } from "@/components/organizer/CreateEventFormView";

export const metadata: Metadata = {
  title: "Create Event — QueuePass",
  description:
    "Create and publish a new capacity-managed event with automatic FIFO waitlist protection on QueuePass.",
};

export default function CreateEventPage() {
  return <CreateEventFormView />;
}

