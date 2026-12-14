import { Badge, TaskFlowHeader } from "@/components/outer-components";
import { AutoPromotedPassCard } from "@/components/tickets/AutoPromotedPassCard";
import type { TicketPassDetails } from "@/types/tickets";

interface AutoPromotedPassViewProps {
  pass: TicketPassDetails;
}

/** Standalone /show-pass page view with task-flow header. */
export function AutoPromotedPassView({ pass }: AutoPromotedPassViewProps) {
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
        <AutoPromotedPassCard pass={pass} />
      </main>
    </div>
  );
}
