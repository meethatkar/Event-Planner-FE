"use client";

import { TaskFlowHeader } from "@/components/outer-components";
import { CancelBookingFormCard } from "@/components/tickets/CancelBookingFormCard";
import type { TicketPassDetails } from "@/types/tickets";

interface CancelBookingFormProps {
  booking: TicketPassDetails;
}

/** Standalone /cancel-booking page view with task-flow header. */
export function CancelBookingForm({ booking }: CancelBookingFormProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <TaskFlowHeader backHref="/dashboard" backLabel="Back to My Bookings" />

      <main className="flex-1 w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8 flex items-start justify-center">
        <CancelBookingFormCard booking={booking} />
      </main>
    </div>
  );
}
