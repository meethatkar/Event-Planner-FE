import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import {
  getAllEventIds,
  getEventDetailById,
} from "@/app/api/_data/eventsCatalogStore";
import { EventDetailClient } from "@/components/events/EventDetailClient";

interface EventDetailPageProps {
  params: Promise<{ eventId: string }>;
}

export function generateStaticParams() {
  return getAllEventIds().map((eventId) => ({ eventId }));
}

export async function generateMetadata({
  params,
}: EventDetailPageProps): Promise<Metadata> {
  const { eventId } = await params;
  const event = getEventDetailById(eventId);
  if (!event) {
    return {
      title: "Event Not Found — QueuePass",
    };
  }

  return {
    title: `${event.title} — QueuePass`,
    description: event.descriptionParagraphs[0],
  };
}

async function EventDetailContent({ params }: EventDetailPageProps) {
  const { eventId } = await params;
  const event = getEventDetailById(eventId);

  if (!event) {
    notFound();
  }

  return <EventDetailClient event={event} />;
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

