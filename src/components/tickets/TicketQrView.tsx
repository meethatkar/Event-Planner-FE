"use client";

import {
  Badge,
  EmptyState,
  TaskFlowHeader,
} from "@/components/outer-components";
import { TicketQrCard } from "@/components/tickets/TicketQrCard";
import { useTicketPass } from "@/hooks/useTicketPass";

interface TicketQrViewProps {
  code: string | null;
}

/** Standalone /show-ticket-qr page view loading live ticket details. */
export function TicketQrView({ code }: TicketQrViewProps) {
  const { pass, isLoading, error } = useTicketPass({
    code,
    redirectBasePath: "/show-ticket-qr",
  });

  const statusVariant = pass?.status === "CANCELLED" ? "error" : "success";

  return (
    <div className="min-h-screen flex flex-col">
      <TaskFlowHeader
        backHref="/dashboard"
        backLabel="Back to My Bookings"
        rightSlot={
          pass ? (
            <Badge variant={statusVariant} uppercase>
              {pass.status}
            </Badge>
          ) : undefined
        }
      />

      <main className="flex-1 w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8 flex items-center justify-center">
        {isLoading ? (
          <div className="w-full max-w-md h-[480px] bg-surface border border-outline rounded-lg animate-pulse" />
        ) : !pass ? (
          <EmptyState
            iconSrc="/icons/ticket-muted.svg"
            title={error ? "Unable to load ticket" : "Ticket not found"}
            description={
              error ?? "We could not find this ticket pass in your account."
            }
            actionLabel="Back to My Bookings"
            actionHref="/dashboard"
          />
        ) : (
          <TicketQrCard pass={pass} />
        )}
      </main>
    </div>
  );
}
