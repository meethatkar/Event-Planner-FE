import type { Metadata } from "next";
import { Suspense } from "react";
import { getTicketPassDetails } from "@/app/api/_data/attendeeDashboardStore";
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
    ? params.bookingId[0]
    : params.bookingId;
  const booking = getTicketPassDetails({
    bookingId,
    defaultCode: "EVT-2026-8F4A2",
  });

  return <CancelBookingForm booking={booking} />;
}

export default function CancelBookingPage({
  searchParams,
}: CancelBookingPageProps) {
  const fallbackBooking = getTicketPassDetails({
    defaultCode: "EVT-2026-8F4A2",
  });

  return (
    <Suspense fallback={<CancelBookingForm booking={fallbackBooking} />}>
      <CancelBookingContent searchParams={searchParams} />
    </Suspense>
  );
}

