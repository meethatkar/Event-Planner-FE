"use client";

import { useCallback, useState, type FormEvent } from "react";
import { cancelAttendeeBooking } from "@/services/dashboardService";
import { HttpServiceError } from "@/types/api";
import type { CancellationReason } from "@/types/tickets";

export function useCancelBookingForm(
  bookingId: string,
  isPastCancellationCutoff: boolean,
  onCancelled?: (bookingId: string) => void,
) {
  const [reason, setReason] = useState<CancellationReason | null>(null);
  const [notes, setNotes] = useState("");
  const [reasonError, setReasonError] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isCancelled, setIsCancelled] = useState(false);

  const selectReason = useCallback((nextReason: CancellationReason) => {
    setReason(nextReason);
    setReasonError(null);
    setSubmitError(null);
  }, []);

  const updateNotes = useCallback((value: string) => {
    setNotes(value);
  }, []);

  const submit = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      if (isCancelled || isPastCancellationCutoff) {
        return;
      }

      if (!reason) {
        setReasonError("Please select a reason for cancelling.");
        return;
      }

      setReasonError(null);
      setSubmitError(null);
      setIsSubmitting(true);

      try {
        await cancelAttendeeBooking(bookingId, {
          reason,
          notes: notes.trim() || undefined,
        });
        setIsCancelled(true);
        setSuccessMessage(
          "Booking cancelled. Seat released and waitlist #1 has been auto-promoted.",
        );
        onCancelled?.(bookingId);
      } catch (error: unknown) {
        const message =
          error instanceof HttpServiceError
            ? error.message
            : "Unable to cancel booking. Please try again.";
        setSubmitError(message);
      } finally {
        setIsSubmitting(false);
      }
    },
    [bookingId, isCancelled, isPastCancellationCutoff, reason, notes, onCancelled],
  );

  return {
    reason,
    notes,
    reasonError,
    submitError,
    successMessage,
    isSubmitting,
    isCancelled,
    selectReason,
    updateNotes,
    submit,
  };
}

