"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  bookEventTickets,
  joinEventWaitlistQueue,
} from "@/services/eventsService";
import { useAuthStore } from "@/store/authStore";
import { HttpServiceError } from "@/types/api";
import {
  evaluatePromoCode,
  getEventAvailabilityDisplay,
  MAX_TICKETS_PER_BOOKING,
  type CheckoutConfirmation,
  type EventDetail,
} from "@/types/events";

const STEP_DELAY_MS = 350;

export function useEventCheckout(event: EventDetail) {
  const { user } = useAuthStore();
  const [availableSeats, setAvailableSeats] = useState(event.availableSeats);
  const [quantity, setQuantity] = useState(1);
  const [promoInput, setPromoInput] = useState("");
  const [appliedPromoCode, setAppliedPromoCode] = useState<string | null>(null);
  const [promoFeedback, setPromoFeedback] = useState<{
    isValid: boolean;
    message: string;
  } | null>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStepText, setSubmitStepText] = useState<string | null>(null);
  const [hasConflict, setHasConflict] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);
  const [confirmation, setConfirmation] =
    useState<CheckoutConfirmation | null>(null);

  const stepTimersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearStepTimers = useCallback(() => {
    stepTimersRef.current.forEach((timer) => clearTimeout(timer));
    stepTimersRef.current = [];
  }, []);

  useEffect(() => {
    return () => clearStepTimers();
  }, [clearStepTimers]);

  const isSoldOut = availableSeats === 0;
  const maxQuantity = isSoldOut
    ? MAX_TICKETS_PER_BOOKING
    : Math.min(MAX_TICKETS_PER_BOOKING, availableSeats);

  const subtotalInr = quantity * event.priceInr;

  const discountInr = useMemo(() => {
    if (!appliedPromoCode || isSoldOut) {
      return 0;
    }
    const evaluated = evaluatePromoCode(appliedPromoCode, subtotalInr);
    return evaluated.valid ? evaluated.discountInr : 0;
  }, [appliedPromoCode, isSoldOut, subtotalInr]);

  const finalTotalInr = Math.max(0, subtotalInr - discountInr);

  const availability = useMemo(
    () =>
      getEventAvailabilityDisplay({
        ...event,
        availableSeats,
      }),
    [event, availableSeats],
  );

  const incrementQuantity = useCallback(() => {
    setQuantity((current) => (current < maxQuantity ? current + 1 : current));
  }, [maxQuantity]);

  const decrementQuantity = useCallback(() => {
    setQuantity((current) => (current > 1 ? current - 1 : current));
  }, []);

  const updatePromoInput = useCallback((value: string) => {
    setPromoInput(value);
  }, []);

  const applyPromo = useCallback(() => {
    const normalized = promoInput.trim().toUpperCase();
    setPromoInput(normalized);

    const evaluation = evaluatePromoCode(normalized, subtotalInr);
    if (evaluation.valid) {
      setAppliedPromoCode(evaluation.code);
      setPromoFeedback({
        isValid: true,
        message: `Code ${evaluation.code} applied (${evaluation.label}).`,
      });
    } else {
      setAppliedPromoCode(null);
      setPromoFeedback({
        isValid: false,
        message: evaluation.message,
      });
    }
  }, [promoInput, subtotalInr]);

  const runCheckout = useCallback(
    async (mode: "BOOK" | "WAITLIST") => {
      if (isSubmitting) {
        return;
      }

      clearStepTimers();
      setIsSubmitting(true);
      setCheckoutError(null);
      if (mode === "WAITLIST") {
        setHasConflict(false);
      }

      const steps =
        mode === "WAITLIST"
          ? [
              "Checking live capacity...",
              "Assigning FIFO queue position...",
              "Confirming waitlist spot...",
            ]
          : [
              "Checking live capacity...",
              "Validating promo...",
              "Issuing ticket code...",
            ];

      setSubmitStepText(steps[0]);

      const waitForStep = (text: string, delayMs: number) =>
        new Promise<void>((resolve) => {
          const timer = setTimeout(() => {
            setSubmitStepText(text);
            resolve();
          }, delayMs);
          stepTimersRef.current.push(timer);
        });

      try {
        await waitForStep(steps[1], STEP_DELAY_MS);
        await waitForStep(steps[2], STEP_DELAY_MS);

        const result =
          mode === "WAITLIST"
            ? await joinEventWaitlistQueue(event.id, { quantity })
            : await bookEventTickets(event.id, {
                quantity,
                promoCode: appliedPromoCode,
              });

        setAvailableSeats(result.updatedAvailableSeats);
        setConfirmation(result);
      } catch (err: unknown) {
        if (err instanceof HttpServiceError && err.status === 409) {
          setHasConflict(true);
          setAvailableSeats(0);
        } else {
          const message =
            err instanceof HttpServiceError
              ? err.message
              : "Unable to complete request. Please try again.";
          setCheckoutError(message);
        }
      } finally {
        clearStepTimers();
        setIsSubmitting(false);
        setSubmitStepText(null);
      }
    },
    [
      isSubmitting,
      clearStepTimers,
      event.id,
      quantity,
      appliedPromoCode,
    ],
  );

  const submitPrimaryAction = useCallback(() => {
    void runCheckout(isSoldOut ? "WAITLIST" : "BOOK");
  }, [runCheckout, isSoldOut]);

  const submitConflictWaitlist = useCallback(() => {
    void runCheckout("WAITLIST");
  }, [runCheckout]);

  const userShortName = useMemo(() => {
    if (!user?.fullName) {
      return undefined;
    }
    const parts = user.fullName.trim().split(/\s+/);
    if (parts.length <= 1) {
      return parts[0] || undefined;
    }
    return `${parts[0]} ${parts[1][0]}.`;
  }, [user]);

  return {
    availableSeats,
    isSoldOut,
    quantity,
    maxQuantity,
    promoInput,
    appliedPromoCode,
    promoFeedback,
    subtotalInr,
    discountInr,
    finalTotalInr,
    availability,
    isSubmitting,
    submitStepText,
    hasConflict,
    checkoutError,
    confirmation,
    userShortName,
    incrementQuantity,
    decrementQuantity,
    updatePromoInput,
    applyPromo,
    submitPrimaryAction,
    submitConflictWaitlist,
  };
}

