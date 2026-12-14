import Image from "next/image";
import type { BookingItem, WaitlistEntry } from "@/types/dashboard";

interface DashboardAlertsProps {
  nextInLineWaitlist: WaitlistEntry | null;
  promotedBooking: BookingItem | null;
  onJumpToWaitlists: () => void;
  onShowPass: (ticketCode: string) => void;
}

/** Displays urgent waitlist queue position and auto-promotion alerts. */
export function DashboardAlerts({
  nextInLineWaitlist,
  promotedBooking,
  onJumpToWaitlists,
  onShowPass,
}: DashboardAlertsProps) {
  if (!nextInLineWaitlist && !promotedBooking) {
    return null;
  }

  return (
    <section
      aria-label="Active waitlist and promotion alerts"
      className="flex flex-col gap-3"
    >
      {nextInLineWaitlist && (
        <div className="bg-secondary-container border border-secondary/25 rounded-md p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start sm:items-center gap-3">
            <Image
              unoptimized
              src="/icons/schedule.svg"
              alt=""
              width={22}
              height={22}
              className="shrink-0 mt-0.5 sm:mt-0"
            />
            <p className="font-body text-body-sm text-on-secondary-container">
              You are{" "}
              <span className="font-semibold">#1 on the waitlist</span> for{" "}
              <span className="font-semibold">
                {nextInLineWaitlist.eventName}
              </span>{" "}
              — you&apos;ll be auto-booked the moment a seat opens.
            </p>
          </div>
          <button
            type="button"
            onClick={onJumpToWaitlists}
            className="shrink-0 min-h-[44px] px-4 rounded-[8px] bg-surface border border-secondary/30 text-on-secondary-container hover:bg-background font-body text-body-sm font-semibold transition-colors duration-[100ms] ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary self-start sm:self-auto"
          >
            View Queue
          </button>
        </div>
      )}

      {promotedBooking && (
        <div className="bg-success-container border border-success/25 rounded-md p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start sm:items-center gap-3">
            <Image
              unoptimized
              src="/icons/bolt.svg"
              alt=""
              width={22}
              height={22}
              className="shrink-0 mt-0.5 sm:mt-0"
            />
            <p className="font-body text-body-sm text-on-success-container">
              <span className="font-semibold">Auto-Promoted!</span> A seat
              opened for{" "}
              <span className="font-semibold">{promotedBooking.eventName}</span>{" "}
              and your ticket (
              <span className="font-mono">{promotedBooking.ticketCode}</span>)
              is confirmed.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onShowPass(promotedBooking.ticketCode)}
            className="shrink-0 min-h-[44px] px-4 rounded-[8px] bg-surface border border-success/30 text-on-success-container hover:bg-background font-body text-body-sm font-semibold transition-colors duration-[100ms] ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-success self-start sm:self-auto"
          >
            Show Pass
          </button>
        </div>
      )}
    </section>
  );
}

