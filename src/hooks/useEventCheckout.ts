"use client";

import axios from "axios";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  bookEventTickets,
  fetchEventById,
  joinEventWaitlistQueue,
  previewBookingPrice,
} from "@/services/eventsService";
import {
  notifyError,
  notifySuccess,
  notifyWarning,
} from "@/services/toastService";
import { useAuthStore } from "@/store/authStore";
import { HttpServiceError } from "@/types/api";
import {
  getEventAvailabilityDisplay,
  MAX_TICKETS_PER_BOOKING,
  type CheckoutConfirmation,
  type EventDetail,
} from "@/types/events";

const STEP_DELAY_MS = 350;

export function useEventCheckout(eventId: string) {
  const router = useRouter();
  const { user, isAuthenticated } = useAuthStore();

  const [event, setEvent] = useState<EventDetail | null>(null);
  const [isLoadingEvent, setIsLoadingEvent] = useState(true);
  const [isNotFound, setIsNotFound] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [isPastEvent, setIsPastEvent] = useState(false);

  const [availableSeats, setAvailableSeats] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [promoInput, setPromoInput] = useState("");
  const [appliedPromoCode, setAppliedPromoCode] = useState<string | null>(null);
  const [discountInr, setDiscountInr] = useState(0);
  const [promoFeedback, setPromoFeedback] = useState<{
    isValid: boolean;
    message: string;
  } | null>(null);
  const [isPreviewingPrice, setIsPreviewingPrice] = useState(false);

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
    const controller = new AbortController();

    fetchEventById(eventId, controller.signal)
      .then((loaded) => {
        setEvent(loaded);
        setAvailableSeats(loaded.availableSeats);
        const parsedTime = loaded.eventDateIso
          ? new Date(loaded.eventDateIso).getTime()
          : Number.NaN;
        setIsPastEvent(!Number.isNaN(parsedTime) && parsedTime <= Date.now());
        setIsNotFound(false);
        setLoadError(null);
      })
      .catch((err: unknown) => {
        if (axios.isCancel(err)) {
          return;
        }
        if (err instanceof HttpServiceError && err.status === 404) {
          setIsNotFound(true);
        } else {
          const message =
            err instanceof HttpServiceError
              ? err.message
              : "Unable to load event details.";
          setLoadError(message);
          notifyError(message, "event-detail-load-error");
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setIsLoadingEvent(false);
        }
      });

    return () => {
      controller.abort();
      clearStepTimers();
    };
  }, [eventId, clearStepTimers]);

  const isSoldOut = availableSeats === 0;
  const maxQuantity = isSoldOut
    ? MAX_TICKETS_PER_BOOKING
    : Math.min(MAX_TICKETS_PER_BOOKING, availableSeats);

  const subtotalInr = event ? quantity * event.priceInr : 0;
  const finalTotalInr = Math.max(0, subtotalInr - discountInr);

  const availability = useMemo(
    () =>
      getEventAvailabilityDisplay({
        totalCapacity: event?.totalCapacity ?? 0,
        availableSeats,
      }),
    [event?.totalCapacity, availableSeats],
  );

  const syncPricePreview = useCallback(
    async (
      nextQty: number,
      promoCode: string | null,
      showFeedbackToast = false,
    ) => {
      if (!isAuthenticated || !event || isSoldOut) {
        return;
      }
      setIsPreviewingPrice(true);
      try {
        const preview = await previewBookingPrice(
          event.id,
          nextQty,
          promoCode,
        );
        setDiscountInr(preview.promoApplied ? preview.discountAmountInr : 0);
        if (promoCode) {
          setAppliedPromoCode(preview.promoApplied ? promoCode : null);
          setPromoFeedback({
            isValid: preview.promoApplied,
            message: preview.message,
          });
          if (showFeedbackToast) {
            if (preview.promoApplied) {
              notifySuccess(preview.message, "promo-preview");
            } else {
              notifyError(preview.message, "promo-preview");
            }
          }
        }
      } catch (err: unknown) {
        if (promoCode) {
          const message =
            err instanceof HttpServiceError
              ? err.message
              : "Unable to validate promo code.";
          setAppliedPromoCode(null);
          setDiscountInr(0);
          setPromoFeedback({
            isValid: false,
            message,
          });
          if (showFeedbackToast) {
            notifyError(message, "promo-preview");
          }
        }
      } finally {
        setIsPreviewingPrice(false);
      }
    },
    [isAuthenticated, event, isSoldOut],
  );

  const incrementQuantity = useCallback(() => {
    setQuantity((current) => {
      if (current >= maxQuantity) {
        return current;
      }
      const next = current + 1;
      void syncPricePreview(next, appliedPromoCode);
      return next;
    });
  }, [maxQuantity, syncPricePreview, appliedPromoCode]);

  const decrementQuantity = useCallback(() => {
    setQuantity((current) => {
      if (current <= 1) {
        return current;
      }
      const next = current - 1;
      void syncPricePreview(next, appliedPromoCode);
      return next;
    });
  }, [syncPricePreview, appliedPromoCode]);

  const updatePromoInput = useCallback((value: string) => {
    setPromoInput(value);
  }, []);

  const applyPromo = useCallback(async () => {
    const normalized = promoInput.trim().toUpperCase();
    setPromoInput(normalized);

    if (!normalized) {
      const message = "Enter a promo code to apply.";
      setAppliedPromoCode(null);
      setDiscountInr(0);
      setPromoFeedback({
        isValid: false,
        message,
      });
      notifyWarning(message, "promo-empty");
      return;
    }

    if (!isAuthenticated) {
      notifyWarning("Please sign in to apply a promo code.", "promo-auth");
      router.push(`/login?redirect=${encodeURIComponent(`/events/${eventId}`)}`);
      return;
    }

    await syncPricePreview(quantity, normalized, true);
  }, [
    promoInput,
    isAuthenticated,
    router,
    eventId,
    syncPricePreview,
    quantity,
  ]);

  const runCheckout = useCallback(
    async (mode: "BOOK" | "WAITLIST") => {
      if (!event || isSubmitting) {
        return;
      }

      if (isPastEvent) {
        notifyError("Cannot book a past event.", "past-event-blocked");
        return;
      }

      const eventTimestamp = event.eventDateIso
        ? new Date(event.eventDateIso).getTime()
        : Number.NaN;
      if (!Number.isNaN(eventTimestamp) && eventTimestamp <= Date.now()) {
        setIsPastEvent(true);
        notifyError("Cannot book a past event.", "past-event-blocked");
        return;
      }

      if (!isAuthenticated) {
        notifyWarning("Please sign in to continue booking.", "checkout-auth");
        router.push(
          `/login?redirect=${encodeURIComponent(`/events/${event.id}`)}`,
        );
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
            ? await joinEventWaitlistQueue(
                event.id,
                { quantity },
                {
                  eventTitle: event.title,
                  fullDateRangeLabel: event.fullDateRangeLabel,
                  fullVenueAddress: event.fullVenueAddress,
                },
              )
            : await bookEventTickets(
                event.id,
                { quantity, promoCode: appliedPromoCode },
                {
                  fullDateRangeLabel: event.fullDateRangeLabel,
                  fullVenueAddress: event.fullVenueAddress,
                },
              );

        if (result.mode === "BOOKED") {
          setAvailableSeats((prev) => Math.max(0, prev - result.quantity));
          notifySuccess(
            `Booking confirmed! Code: ${result.confirmationCode || "Issued"}`,
          );
        } else {
          notifySuccess(
            `Added to waitlist at position #${result.queuePosition ?? 1}.`,
          );
        }
        setConfirmation(result);
      } catch (err: unknown) {
        if (err instanceof HttpServiceError && err.status === 401) {
          router.push(
            `/login?redirect=${encodeURIComponent(`/events/${event.id}`)}`,
          );
          return;
        }
        if (err instanceof HttpServiceError && err.status === 409) {
          setHasConflict(true);
          setAvailableSeats(0);
          notifyWarning(
            "Seats were just booked by another user. Join the waitlist below.",
          );
        } else {
          const message =
            err instanceof HttpServiceError
              ? err.message
              : "Unable to complete request. Please try again.";
          setCheckoutError(message);
          notifyError(message);
        }
      } finally {
        clearStepTimers();
        setIsSubmitting(false);
        setSubmitStepText(null);
      }
    },
    [
      event,
      isSubmitting,
      isPastEvent,
      isAuthenticated,
      router,
      clearStepTimers,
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
    event,
    isLoadingEvent,
    isNotFound,
    loadError,
    availableSeats,
    isPastEvent,
    isSoldOut,
    quantity,
    maxQuantity,
    promoInput,
    appliedPromoCode,
    promoFeedback,
    isPreviewingPrice,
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
