import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/outer-components";
import { formatInr } from "@/types/dashboard";
import type { CheckoutConfirmation } from "@/types/events";

interface EventConfirmationViewProps {
  confirmation: CheckoutConfirmation;
}

/** Pure presentational confirmation panel shown after booking or joining a waitlist. */
export function EventConfirmationView({
  confirmation,
}: EventConfirmationViewProps) {
  const isWaitlisted = confirmation.mode === "WAITLISTED";
  const ticketLabel =
    confirmation.quantity === 1
      ? "1 Ticket"
      : `${confirmation.quantity} Tickets`;

  return (
    <section
      aria-labelledby="confirm-heading"
      className="max-w-2xl mx-auto w-full bg-surface border border-outline rounded-md p-6 sm:p-8 flex flex-col items-center text-center gap-6"
    >
      <div
        className={`inline-flex items-center justify-center w-14 h-14 rounded-full ${
          isWaitlisted
            ? "bg-secondary-container text-on-secondary-container"
            : "bg-success-container text-on-success-container"
        }`}
      >
        <Image
          unoptimized
          src={isWaitlisted ? "/icons/schedule.svg" : "/icons/check-circle.svg"}
          alt=""
          width={28}
          height={28}
        />
      </div>

      <div className="flex flex-col gap-1.5 items-center">
        <Badge
          variant={isWaitlisted ? "secondary" : "success"}
          uppercase
        >
          {isWaitlisted
            ? `WAITING • #${confirmation.queuePosition ?? 1} IN LINE`
            : "CONFIRMED"}
        </Badge>
        <h1
          id="confirm-heading"
          className="font-headline text-headline-md-mobile sm:text-headline-md text-on-surface mt-2"
        >
          {isWaitlisted
            ? "You are on the waitlist"
            : "Your tickets are issued"}
        </h1>
        <p className="font-body text-body-sm text-on-surface-variant">
          {isWaitlisted
            ? "We will auto-book your ticket and notify you immediately if a seat opens."
            : "Show this confirmation code or QR pass at the venue entrance."}
        </p>
      </div>

      <div className="w-full bg-background border border-outline rounded-md p-6 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center sm:items-start gap-1.5">
          <span className="font-label text-label-sm uppercase tracking-wider text-on-surface-variant">
            {isWaitlisted
              ? "Waitlist Reference Code"
              : "Ticket Confirmation Code"}
          </span>
          <p className="font-mono text-headline-md text-on-surface tracking-wider select-all">
            {confirmation.confirmationCode}
          </p>
          <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
            {isWaitlisted
              ? `Position #${confirmation.queuePosition ?? 1} in FIFO queue`
              : `${ticketLabel} · Total Paid: ${formatInr(confirmation.totalPaidInr)}`}
          </p>
        </div>

        <div
          aria-label="QR Ticket Pass Preview"
          className="p-3 bg-surface border border-outline rounded-[8px] flex flex-col items-center gap-1.5 shrink-0"
        >
          <Image
            unoptimized
            src="/icons/qr-sample.svg"
            alt="Scannable QR Pass"
            width={88}
            height={88}
          />
          <span className="font-label text-label-sm text-on-surface-variant">
            {isWaitlisted ? "Queue Tracked" : "Gate Scan Ready"}
          </span>
        </div>
      </div>

      <div className="w-full text-left bg-surface border border-outline rounded-md p-4 flex flex-col gap-1.5">
        <p className="font-title text-title-md-mobile sm:text-title-md text-on-surface">
          {confirmation.eventTitle}
        </p>
        <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
          {confirmation.fullDateRangeLabel}
        </p>
        <p className="font-body text-body-sm text-on-surface-variant">
          {confirmation.fullVenueAddress}
        </p>
      </div>

      <Link
        href="/dashboard"
        className="w-full sm:w-auto h-12 px-8 inline-flex items-center justify-center rounded-[8px] bg-primary hover:bg-primary-hover text-on-primary font-body text-body-md font-semibold transition-colors duration-[100ms] ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
      >
        View My Tickets
      </Link>
    </section>
  );
}

