import { Badge, TaskFlowHeader } from "@/components/outer-components";
import { TicketQrCard } from "@/components/tickets/TicketQrCard";
import type { TicketPassDetails } from "@/types/tickets";

interface TicketQrViewProps {
  pass: TicketPassDetails;
}

/** Standalone /show-ticket-qr page view with task-flow header. */
export function TicketQrView({ pass }: TicketQrViewProps) {
  const statusVariant = pass.status === "CANCELLED" ? "error" : "success";

  return (
    <div className="min-h-screen flex flex-col">
      <TaskFlowHeader
        backHref="/dashboard"
        backLabel="Back to My Bookings"
        rightSlot={
          <Badge variant={statusVariant} uppercase>
            {pass.status}
          </Badge>
        }
      />

      <main className="flex-1 w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8 flex items-center justify-center">
        <TicketQrCard pass={pass} />
      </main>
    </div>
  );
}
