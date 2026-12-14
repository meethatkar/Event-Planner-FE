import type { Metadata } from "next";
import { Suspense } from "react";
import { CancelBookingForm } from "@/components/tickets";

export const metadata: Metadata = {
  title: "Cancel Booking — QueuePass",
  description:
    "Review cancellation cutoff rules and release your booking back to the FIFO waitlist.",
};

interface CancelBookingPageProps {
  searchParams: Promise<{ bookingId?: string | string[] }>;
}

async function CancelBookingContent({
  searchParams,
}: CancelBookingPageProps) {
  const params = await searchParams;
  const bookingId = Array.isArray(params.bookingId)
    ? (params.bookingId[0] ?? null)
    : (params.bookingId ?? null);

  return <CancelBookingForm bookingId={bookingId} />;
}

export default function CancelBookingPage({
  searchParams,
}: CancelBookingPageProps) {
  return (
    <Suspense fallback={<CancelBookingForm bookingId={null} />}>
      <CancelBookingContent searchParams={searchParams} />
    </Suspense>
  );
}
