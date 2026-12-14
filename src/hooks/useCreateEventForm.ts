"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { useMinFutureDateTimeLocal } from "@/hooks/useMinFutureDateTimeLocal";
import { createOrganizerEvent } from "@/services/organizerService";
import { notifyError, notifySuccess } from "@/services/toastService";
import { useAuthStore } from "@/store/authStore";
import { HttpServiceError } from "@/types/api";
import {
  formatEventDateShort,
  type EventSummary,
} from "@/types/events";
import {
  isFutureEventDate,
  type EventFormValues,
} from "@/types/organizer";

const INITIAL_CREATE_EVENT_VALUES: EventFormValues = {
  title: "",
  description: "",
  category: "Tech",
  coverImageUrl: "/images/events/tech-conf.svg",
  city: "",
  venue: "",
  eventDateLocal: "2026-12-27T18:30",
  totalCapacity: "60",
  ticketPrice: "799",
};

export function useCreateEventForm() {
  const router = useRouter();
  const { user, isAuthenticated, isHydrated, clearSession } = useAuthStore();

  const [values, setValues] = useState<EventFormValues>(
    INITIAL_CREATE_EVENT_VALUES,
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [dateError, setDateError] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [createdEventId, setCreatedEventId] = useState<string | null>(null);
  const redirectTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const minDateTimeLocal = useMinFutureDateTimeLocal();

  const isOrganizerRole = user?.role === "ORGANIZER";

  useEffect(() => {
    return () => {
      if (redirectTimerRef.current) {
        clearTimeout(redirectTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!isHydrated) {
      return;
    }
    if (!isAuthenticated) {
      router.replace("/login?redirect=/create-event");
    }
  }, [isHydrated, isAuthenticated, router]);

  const updateField = useCallback(
    <K extends keyof EventFormValues>(field: K, value: EventFormValues[K]) => {
      setValues((current) => ({ ...current, [field]: value }));
      if (field === "eventDateLocal") {
        setDateError(null);
      }
      setErrorMessage(null);
    },
    [],
  );

  const previewEvent = useMemo<EventSummary>(() => {
    const capacity = Math.max(1, Number(values.totalCapacity) || 60);
    const price = Math.max(0, Number(values.ticketPrice) || 0);
    const dateIso = values.eventDateLocal || "2026-12-27T18:30";

    return {
      id: createdEventId ?? "preview",
      title:
        values.title.trim() || "React Systems & Concurrency Workshop",
      category: values.category,
      city: values.city.trim() || "Bengaluru",
      venue: values.venue.trim() || "Indiranagar 100ft Road Studio",
      dateLabel: formatEventDateShort(dateIso),
      eventDateIso: dateIso,
      priceInr: price,
      totalCapacity: capacity,
      availableSeats: capacity,
      imageSrc: values.coverImageUrl || "/images/events/tech-conf.svg",
      imageAlt: values.title.trim() || "Event cover preview",
    };
  }, [values, createdEventId]);

  const submit = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      if (isSubmitting) {
        return;
      }

      const trimmedValues: EventFormValues = {
        ...values,
        title: values.title.trim(),
        city: values.city.trim(),
        venue: values.venue.trim(),
        description: values.description.trim(),
      };
      setValues(trimmedValues);

      const capacityNum = Number(trimmedValues.totalCapacity);
      const priceNum = Number(trimmedValues.ticketPrice);

      if (
        !trimmedValues.title ||
        !trimmedValues.city ||
        !trimmedValues.venue ||
        !trimmedValues.eventDateLocal ||
        !Number.isFinite(capacityNum) ||
        capacityNum < 1 ||
        !Number.isFinite(priceNum) ||
        priceNum < 0
      ) {
        const message =
          "Please fill in Event Title, City, Venue, and valid Capacity & Price.";
        setErrorMessage(message);
        setSuccessMessage(null);
        notifyError(message, "create-event-validation");
        return;
      }

      if (!isFutureEventDate(trimmedValues.eventDateLocal)) {
        const message = "Event date & time must be in the future.";
        setDateError(message);
        setErrorMessage(message);
        setSuccessMessage(null);
        notifyError(message, "create-event-date");
        return;
      }

      setDateError(null);
      setIsSubmitting(true);
      setErrorMessage(null);
      setSuccessMessage(null);

      try {
        const created = await createOrganizerEvent(trimmedValues);
        const successText =
          "Event published! Live on Event Discovery and ready for bookings.";
        setCreatedEventId(created.id);
        setSuccessMessage(successText);
        notifySuccess(successText);
        redirectTimerRef.current = setTimeout(() => {
          router.push("/organizer");
        }, 700);
      } catch (err: unknown) {
        if (err instanceof HttpServiceError && err.status === 401) {
          clearSession();
          router.replace("/login?redirect=/create-event");
          return;
        }
        const message =
          err instanceof HttpServiceError
            ? err.message
            : "Unable to publish event. Please try again.";
        setErrorMessage(message);
        notifyError(message);
      } finally {
        setIsSubmitting(false);
      }
    },
    [values, isSubmitting, router, clearSession],
  );

  return {
    isHydrated,
    isAuthenticated,
    isOrganizerRole,
    values,
    minDateTimeLocal,
    dateError,
    previewEvent,
    isSubmitting,
    errorMessage,
    successMessage,
    createdEventId,
    updateField,
    submit,
  };
}

