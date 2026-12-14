import type { Metadata } from "next";
import { Suspense } from "react";
import { EventDetailClient } from "@/components/events/EventDetailClient";

export const metadata: Metadata = {
  title: "Event Details — QueuePass",
  description:
    "Inspect live seat capacity, apply promo codes, and book tickets or join the FIFO auto-waitlist on QueuePass.",
};

interface EventDetailPageProps {
  params: Promise<{ eventId: string }>;
}

async function EventDetailContent({ params }: EventDetailPageProps) {
  const { eventId } = await params;
  return <EventDetailClient eventId={eventId} />;
}

export default function EventDetailPage({ params }: EventDetailPageProps) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-background" aria-busy="true" />
      }
    >
      <EventDetailContent params={params} />
    </Suspense>
  );
}
