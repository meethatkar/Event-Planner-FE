"use client";

import { EmptyState, TaskFlowHeader } from "@/components/outer-components";
import { CancelBookingFormCard } from "@/components/tickets/CancelBookingFormCard";
import { useTicketPass } from "@/hooks/useTicketPass";

interface CancelBookingFormProps {
  bookingId: string | null;
}

/** Standalone /cancel-booking page view loading live booking details. */
export function CancelBookingForm({ bookingId }: CancelBookingFormProps) {
  const { pass, isLoading, error } = useTicketPass({
    bookingId,
    redirectBasePath: "/cancel-booking",
  });

  return (
    <div className="min-h-screen flex flex-col">
      <TaskFlowHeader backHref="/dashboard" backLabel="Back to My Bookings" />

      <main className="flex-1 w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8 flex items-start justify-center">
        {isLoading ? (
          <div className="w-full max-w-lg h-96 bg-surface border border-outline rounded-md animate-pulse" />
        ) : !pass ? (
          <EmptyState
            iconSrc="/icons/ticket-muted.svg"
            title={error ? "Unable to load booking" : "Booking not found"}
            description={
              error ??
              "We could not find an active booking to cancel in your account."
            }
            actionLabel="Back to My Bookings"
            actionHref="/dashboard"
          />
        ) : (
          <CancelBookingFormCard booking={pass} />
        )}
      </main>
    </div>
  );
}
