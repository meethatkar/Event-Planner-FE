import type { Metadata } from "next";
import { queryEventsCatalog } from "@/app/api/_data/eventsCatalogStore";
import { ExploreEventsClient } from "@/components/events/ExploreEventsClient";

export const metadata: Metadata = {
  title: "Explore Events — QueuePass",
  description:
    "Discover upcoming workshops, concerts, tech conferences, and meetups with live seat counts and automatic FIFO waitlists.",
};

export default function ExploreEventsPage() {
  const initialData = queryEventsCatalog({});
  return <ExploreEventsClient initialData={initialData} />;
}

