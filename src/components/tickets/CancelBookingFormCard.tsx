"use client";

import Image from "next/image";
import Link from "next/link";
import {
  AlertBanner,
  Button,
  TextAreaField,
} from "@/components/outer-components";
import { useCancelBookingForm } from "@/hooks/useCancelBookingForm";
import { formatInr } from "@/types/dashboard";
import {
  CANCELLATION_REASON_OPTIONS,
  type TicketPassDetails,
} from "@/types/tickets";

interface CancelBookingFormCardProps {
  booking: TicketPassDetails;
  titleId?: string;
  onClose?: () => void;
  onCancelled?: (bookingId: string) => void;
}

/** Shared cancellation form card used on /cancel-booking and inside dashboard pop-up modals. */
export function CancelBookingFormCard({
  booking,
  titleId = "cancel-title",
  onClose,
  onCancelled,
}: CancelBookingFormCardProps) {
  const form = useCancelBookingForm(
    booking.bookingId,
    booking.isPastCancellationCutoff,
    onCancelled,
  );
  const ticketSummary =
    booking.ticketCount === 1
      ? `1 Ticket (${formatInr(booking.priceInr)})`
      : `${booking.ticketCount} Tickets (${formatInr(booking.priceInr)})`;
  const isAlreadyCancelled = booking.status === "CANCELLED" || form.isCancelled;

  return (
    <section
      aria-labelledby={titleId}
      className="w-full max-w-lg bg-surface border border-outline rounded-md p-6 sm:p-8 flex flex-col gap-6 mx-auto"
    >
      <header className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3.5">
          <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-error-container shrink-0">
            <Image
              unoptimized
              src="/icons/warning.svg"
              alt=""
              width={22}
              height={22}
            />
          </span>
          <div className="flex flex-col gap-1">
            <h1
              id={titleId}
              className="font-headline text-headline-md-mobile sm:text-headline-md text-on-surface"
            >
              Cancel Booking
            </h1>
            <p className="font-body text-body-sm text-on-surface-variant">
              {booking.eventName} ·{" "}
              <span className="font-mono text-on-surface">
                {booking.ticketCode}
              </span>
            </p>
          </div>
        </div>

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cancel booking dialog"
            className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] -mr-2 -mt-2 rounded-[8px] text-on-surface-variant hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <Image
              unoptimized
              src="/icons/close.svg"
              alt=""
              width={20}
              height={20}
            />
          </button>
        )}
      </header>

      <div className="bg-background border border-outline rounded-[8px] p-4 flex flex-col gap-2 text-body-sm text-on-surface-variant">
        <div className="flex items-center justify-between gap-2 tabular-nums">
          <span>Tickets to cancel</span>
          <span className="font-semibold text-on-surface">{ticketSummary}</span>
        </div>
        <div className="flex items-center justify-between gap-2 tabular-nums">
          <span>Cancellation cutoff</span>
          <span
            className={`font-semibold text-right ${
              booking.isPastCancellationCutoff
                ? "text-error"
                : "text-on-success-container"
            }`}
          >
            {booking.isPastCancellationCutoff
              ? booking.cancellationCutoffLabel
              : `Eligible (${booking.cancellationCutoffLabel})`}
          </span>
        </div>
        <p className="pt-2 border-t border-outline text-label-sm text-on-surface-variant">
          <span className="font-semibold text-on-surface">
            Cancellation is permanent.
          </span>{" "}
          Your freed seat will immediately promote the next attendee (#1) on
          the FIFO waitlist.
        </p>
      </div>

      <form onSubmit={form.submit} noValidate className="flex flex-col gap-5">
        <fieldset className="flex flex-col gap-2.5">
          <legend className="font-body text-body-sm font-semibold text-on-surface mb-1">
            Reason for cancellation <span className="text-error">*</span>
          </legend>

          {CANCELLATION_REASON_OPTIONS.map((option) => (
            <label
              key={option.value}
              className="flex items-center gap-3 min-h-[44px] px-3.5 rounded-[8px] border border-outline bg-surface hover:bg-background cursor-pointer"
            >
              <input
                type="radio"
                name="reason"
                value={option.value}
                checked={form.reason === option.value}
                disabled={
                  isAlreadyCancelled || booking.isPastCancellationCutoff
                }
                onChange={() => form.selectReason(option.value)}
                className="text-primary focus:ring-primary"
              />
              <span className="font-body text-body-sm text-on-surface">
                {option.label}
              </span>
            </label>
          ))}

          {form.reasonError && (
            <span role="alert" className="font-label text-label-sm text-error">
              {form.reasonError}
            </span>
          )}
        </fieldset>

        <TextAreaField
          id="cancel-notes"
          label="Additional notes"
          optionalHint="(optional)"
          rows={3}
          disabled={isAlreadyCancelled || booking.isPastCancellationCutoff}
          placeholder="Share any feedback for the organizer..."
          value={form.notes}
          onChange={(event) => form.updateNotes(event.target.value)}
        />

        {form.submitError && (
          <AlertBanner variant="error">{form.submitError}</AlertBanner>
        )}

        {form.successMessage && (
          <AlertBanner variant="success">{form.successMessage}</AlertBanner>
        )}

        <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3 pt-2">
          {onClose ? (
            <Button
              variant="outline"
              size="lg"
              disabled={form.isSubmitting}
              onClick={onClose}
              className="text-body-sm font-medium"
            >
              {isAlreadyCancelled ? "Done" : "Keep My Ticket"}
            </Button>
          ) : (
            <Link
              href="/dashboard"
              className="h-12 px-5 inline-flex items-center justify-center rounded-[8px] border border-outline bg-surface text-on-surface hover:bg-background font-body text-body-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              {isAlreadyCancelled ? "Back to My Bookings" : "Keep My Ticket"}
            </Link>
          )}

          <Button
            type="submit"
            variant="danger"
            size="lg"
            disabled={isAlreadyCancelled || booking.isPastCancellationCutoff}
            isLoading={form.isSubmitting}
            loadingLabel="Cancelling..."
            className="px-6 text-body-sm"
          >
            {booking.isPastCancellationCutoff
              ? "Cutoff Passed"
              : isAlreadyCancelled
                ? "Cancelled"
                : "Confirm Cancellation"}
          </Button>
        </div>
      </form>
    </section>
  );
}

