"use client";

import {
  Badge,
  EmptyState,
  TaskFlowHeader,
} from "@/components/outer-components";
import { AutoPromotedPassCard } from "@/components/tickets/AutoPromotedPassCard";
import { useTicketPass } from "@/hooks/useTicketPass";

interface AutoPromotedPassViewProps {
  code: string | null;
}

/** Standalone /show-pass page view loading live auto-promoted pass details. */
export function AutoPromotedPassView({ code }: AutoPromotedPassViewProps) {
  const { pass, isLoading, error } = useTicketPass({
    code,
    preferPromoted: true,
    redirectBasePath: "/show-pass",
  });

  return (
    <div className="min-h-screen flex flex-col">
      <TaskFlowHeader
        backHref="/dashboard"
        backLabel="Back to My Tickets"
        rightSlot={
          <Badge variant="success" iconSrc="/icons/bolt.svg" uppercase>
            Auto-Promoted Pass
          </Badge>
        }
      />

      <main className="flex-1 w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8 flex items-center justify-center">
        {isLoading ? (
          <div className="w-full max-w-md h-[520px] bg-surface border border-outline rounded-lg animate-pulse" />
        ) : !pass ? (
          <EmptyState
            iconSrc="/icons/ticket-muted.svg"
            title={error ? "Unable to load pass" : "Pass not found"}
            description={
              error ?? "We could not find an active pass in your account."
            }
            actionLabel="Back to My Tickets"
            actionHref="/dashboard"
          />
        ) : (
          <AutoPromotedPassCard pass={pass} />
        )}
      </main>
    </div>
  );
}
