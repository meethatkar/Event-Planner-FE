"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  createEventPromo,
  createOrganizerEvent,
  fetchEventPromos,
  fetchEventRoster,
  fetchOrganizerConsoleData,
  toggleAttendeeCheckin,
  updateOrganizerEvent,
} from "@/services/organizerService";
import {
  notifyError,
  notifyInfo,
  notifySuccess,
} from "@/services/toastService";
import { useAuthStore } from "@/store/authStore";
import { HttpServiceError } from "@/types/api";
import {
  formatDateTimeLocalInput,
  isFutureEventDate,
  type EventFormValues,
  type OrganizerAnalytics,
  type OrganizerEventRoster,
  type OrganizerEventRow,
  type OrganizerPromoRow,
  type OrganizerTab,
  type PromoFormValues,
} from "@/types/organizer";

const EMPTY_ANALYTICS: OrganizerAnalytics = {
  totalEvents: 0,
  openEventsCount: 0,
  soldOutEventsCount: 0,
  totalTicketsSold: 0,
  grossRevenueInr: 0,
  averageFillRatePct: 0,
};

function formatShortName(fullName: string): string {
  const parts = fullName.trim().split(/\s+/);
  if (parts.length <= 1) {
    return parts[0] || "Organizer";
  }
  return `${parts[0]} ${parts[1][0]}.`;
}

export function useOrganizerConsole() {
  const router = useRouter();
  const { user, isAuthenticated, isHydrated, clearSession } = useAuthStore();

  const [isLoading, setIsLoading] = useState(true);
  const [consoleError, setConsoleError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<OrganizerTab>("events");

  const [events, setEvents] = useState<OrganizerEventRow[]>([]);
  const [analytics, setAnalytics] =
    useState<OrganizerAnalytics>(EMPTY_ANALYTICS);
  const [selectedEventId, setSelectedEventId] = useState<string>("");

  const [roster, setRoster] = useState<OrganizerEventRoster | null>(null);
  const [isLoadingRoster, setIsLoadingRoster] = useState(false);
  const [rosterSearchQuery, setRosterSearchQuery] = useState("");
  const [checkinError, setCheckinError] = useState<string | null>(null);

  const [promos, setPromos] = useState<OrganizerPromoRow[]>([]);
  const [isLoadingPromos, setIsLoadingPromos] = useState(false);

  const [isEventModalOpen, setIsEventModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<OrganizerEventRow | null>(
    null,
  );
  const [isSavingEvent, setIsSavingEvent] = useState(false);
  const [eventModalError, setEventModalError] = useState<string | null>(null);

  const [isPromoModalOpen, setIsPromoModalOpen] = useState(false);
  const [isSavingPromo, setIsSavingPromo] = useState(false);
  const [promoModalError, setPromoModalError] = useState<string | null>(null);

  const [cancelTargetEvent, setCancelTargetEvent] =
    useState<OrganizerEventRow | null>(null);
  const [isCancellingEvent, setIsCancellingEvent] = useState(false);

  const isOrganizerRole = user?.role === "ORGANIZER";

  const loadEventDetails = useCallback(async (eventId: string) => {
    if (!eventId) {
      setRoster(null);
      setPromos([]);
      return;
    }

    setIsLoadingRoster(true);
    setIsLoadingPromos(true);
    try {
      const [loadedRoster, loadedPromos] = await Promise.all([
        fetchEventRoster(eventId),
        fetchEventPromos(eventId),
      ]);
      setRoster(loadedRoster);
      setPromos(loadedPromos);
    } catch (err: unknown) {
      if (err instanceof HttpServiceError) {
        setConsoleError(err.message);
        notifyError(err.message, "organizer-details-error");
      }
    } finally {
      setIsLoadingRoster(false);
      setIsLoadingPromos(false);
    }
  }, []);

  const refreshConsole = useCallback(async () => {
    const result = await fetchOrganizerConsoleData();
    setEvents(result.events);
    setAnalytics(result.analytics);
    return result.events;
  }, []);

  useEffect(() => {
    if (!isHydrated) {
      return;
    }
    if (!isAuthenticated) {
      router.replace("/login?redirect=/organizer");
      return;
    }
    if (!isOrganizerRole) {
      return;
    }

    let cancelled = false;

    fetchOrganizerConsoleData()
      .then((result) => {
        if (cancelled) {
          return;
        }
        setEvents(result.events);
        setAnalytics(result.analytics);
        setConsoleError(null);

        const firstEventId = result.events[0]?.id ?? "";
        setSelectedEventId(firstEventId);
        if (firstEventId) {
          void loadEventDetails(firstEventId);
        }
      })
      .catch((err: unknown) => {
        if (cancelled) {
          return;
        }
        if (err instanceof HttpServiceError && err.status === 401) {
          clearSession();
          router.replace("/login?redirect=/organizer");
          return;
        }
        const message =
          err instanceof HttpServiceError
            ? err.message
            : "Unable to load organizer console.";
        setConsoleError(message);
        notifyError(message, "organizer-load-error");
      })
      .finally(() => {
        if (!cancelled) {
          setIsLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [
    isHydrated,
    isAuthenticated,
    isOrganizerRole,
    clearSession,
    router,
    loadEventDetails,
  ]);

  const selectEvent = useCallback(
    (eventId: string) => {
      setSelectedEventId(eventId);
      setCheckinError(null);
      void loadEventDetails(eventId);
    },
    [loadEventDetails],
  );

  const jumpToEventTab = useCallback(
    (eventId: string, tab: OrganizerTab) => {
      setActiveTab(tab);
      if (eventId !== selectedEventId) {
        setSelectedEventId(eventId);
        setCheckinError(null);
        void loadEventDetails(eventId);
      }
    },
    [selectedEventId, loadEventDetails],
  );

  const filteredAttendees = useMemo(() => {
    const all = roster?.attendees ?? [];
    const query = rosterSearchQuery.trim().toLowerCase();
    if (!query) {
      return all;
    }
    return all.filter((attendee) => {
      const haystack =
        `${attendee.attendeeName} ${attendee.attendeeEmail} ${attendee.confirmationCode}`.toLowerCase();
      return haystack.includes(query);
    });
  }, [roster, rosterSearchQuery]);

  const toggleCheckin = useCallback(
    async (bookingId: string) => {
      if (!roster) {
        return;
      }

      const previousAttendees = roster.attendees;
      const attendeeName =
        previousAttendees.find((row) => row.bookingId === bookingId)
          ?.attendeeName ?? "attendee";
      setCheckinError(null);

      setRoster((current) =>
        current
          ? {
              ...current,
              attendees: current.attendees.map((row) =>
                row.bookingId === bookingId
                  ? { ...row, checkedIn: !row.checkedIn }
                  : row,
              ),
            }
          : null,
      );

      try {
        const updated = await toggleAttendeeCheckin(
          roster.eventId,
          bookingId,
        );
        setRoster((current) =>
          current
            ? {
                ...current,
                attendees: current.attendees.map((row) =>
                  row.bookingId === updated.bookingId
                    ? { ...row, checkedIn: updated.checkedIn }
                    : row,
                ),
              }
            : null,
        );
        notifySuccess(
          updated.checkedIn
            ? `Checked in ${attendeeName}.`
            : `Reverted check-in for ${attendeeName}.`,
        );
      } catch (err: unknown) {
        setRoster((current) =>
          current ? { ...current, attendees: previousAttendees } : null,
        );
        const message =
          err instanceof HttpServiceError
            ? `${err.message} Reverted to previous state.`
            : "Check-in update failed. Reverted to previous state.";
        setCheckinError(message);
        notifyError(message);
      }
    },
    [roster],
  );

  const openCreateEventModal = useCallback(() => {
    setEditingEvent(null);
    setEventModalError(null);
    setIsEventModalOpen(true);
  }, []);

  const openEditEventModal = useCallback((event: OrganizerEventRow) => {
    setEditingEvent(event);
    setEventModalError(null);
    setIsEventModalOpen(true);
  }, []);

  const closeEventModal = useCallback(() => {
    if (!isSavingEvent) {
      setIsEventModalOpen(false);
    }
  }, [isSavingEvent]);

  const submitEventForm = useCallback(
    async (values: EventFormValues) => {
      if (
        !values.title.trim() ||
        !values.city.trim() ||
        !values.venue.trim() ||
        !values.eventDateLocal ||
        Number(values.totalCapacity) < 1
      ) {
        const message =
          "Please fill in title, schedule, city, venue, and valid capacity.";
        setEventModalError(message);
        notifyError(message, "organizer-event-validation");
        return;
      }

      if (!isFutureEventDate(values.eventDateLocal)) {
        const message = "Event date & time must be in the future.";
        setEventModalError(message);
        notifyError(message, "organizer-event-date");
        return;
      }

      setIsSavingEvent(true);
      setEventModalError(null);

      try {
        const saved = editingEvent
          ? await updateOrganizerEvent(
              editingEvent.id,
              values,
              editingEvent.status,
              editingEvent.coverImageUrl,
            )
          : await createOrganizerEvent(values);

        await refreshConsole();
        if (!selectedEventId) {
          setSelectedEventId(saved.id);
          void loadEventDetails(saved.id);
        }
        setIsEventModalOpen(false);
        notifySuccess(
          editingEvent
            ? `Updated "${saved.title}".`
            : `Created "${saved.title}".`,
        );
      } catch (err: unknown) {
        const message =
          err instanceof HttpServiceError
            ? err.message
            : "Unable to save event. Please try again.";
        setEventModalError(message);
        notifyError(message);
      } finally {
        setIsSavingEvent(false);
      }
    },
    [editingEvent, refreshConsole, selectedEventId, loadEventDetails],
  );

  const openCreatePromoModal = useCallback(() => {
    setPromoModalError(null);
    setIsPromoModalOpen(true);
  }, []);

  const closePromoModal = useCallback(() => {
    if (!isSavingPromo) {
      setIsPromoModalOpen(false);
    }
  }, [isSavingPromo]);

  const submitPromoForm = useCallback(
    async (values: PromoFormValues) => {
      const normalizedCode = values.code.trim().toUpperCase();
      const val = Number(values.discountValue);
      if (!normalizedCode || !val || val <= 0) {
        const message =
          "Enter a valid uppercase code and positive discount value.";
        setPromoModalError(message);
        notifyError(message, "organizer-promo-validation");
        return;
      }
      if (!selectedEventId) {
        const message = "Select or create an event first.";
        setPromoModalError(message);
        notifyError(message, "organizer-promo-event");
        return;
      }

      setIsSavingPromo(true);
      setPromoModalError(null);

      try {
        const created = await createEventPromo(selectedEventId, values);
        setPromos((current) => [created, ...current]);
        setIsPromoModalOpen(false);
        notifySuccess(`Promo code ${created.code} created.`);
      } catch (err: unknown) {
        const message =
          err instanceof HttpServiceError
            ? err.message
            : "Unable to create promo code.";
        setPromoModalError(message);
        notifyError(message);
      } finally {
        setIsSavingPromo(false);
      }
    },
    [selectedEventId],
  );

  const openCancelEventModal = useCallback((event: OrganizerEventRow) => {
    setCancelTargetEvent(event);
  }, []);

  const closeCancelEventModal = useCallback(() => {
    if (!isCancellingEvent) {
      setCancelTargetEvent(null);
    }
  }, [isCancellingEvent]);

  const confirmCancelEvent = useCallback(async () => {
    if (!cancelTargetEvent) {
      return;
    }
    setIsCancellingEvent(true);
    try {
      await updateOrganizerEvent(
        cancelTargetEvent.id,
        {
          title: cancelTargetEvent.title,
          description: cancelTargetEvent.description,
          category: cancelTargetEvent.category,
          coverImageUrl: cancelTargetEvent.coverImageUrl,
          city: cancelTargetEvent.city,
          venue: cancelTargetEvent.venue,
          eventDateLocal: formatDateTimeLocalInput(
            cancelTargetEvent.eventDateIso,
          ),
          totalCapacity: String(cancelTargetEvent.totalCapacity),
          ticketPrice: String(cancelTargetEvent.ticketPriceInr),
        },
        "CANCELLED",
        cancelTargetEvent.coverImageUrl,
      );
      await refreshConsole();
      notifyInfo(`"${cancelTargetEvent.title}" has been cancelled.`);
      setCancelTargetEvent(null);
    } catch (err: unknown) {
      const message =
        err instanceof HttpServiceError
          ? err.message
          : "Unable to cancel event.";
      setConsoleError(message);
      notifyError(message);
    } finally {
      setIsCancellingEvent(false);
    }
  }, [cancelTargetEvent, refreshConsole]);

  const organizerShortName = useMemo(() => {
    if (!user?.fullName) {
      return undefined;
    }
    return formatShortName(user.fullName);
  }, [user]);

  const totalWaitlistedCount = roster?.waitlist.length ?? 0;

  return {
    isHydrated,
    isAuthenticated,
    isOrganizerRole,
    isLoading,
    consoleError,
    organizerShortName,
    activeTab,
    setActiveTab,
    events,
    analytics,
    totalWaitlistedCount,
    selectedEventId,
    selectEvent,
    jumpToEventTab,
    roster,
    isLoadingRoster,
    rosterSearchQuery,
    setRosterSearchQuery,
    filteredAttendees,
    checkinError,
    dismissCheckinError: () => setCheckinError(null),
    toggleCheckin,
    promos,
    isLoadingPromos,
    isEventModalOpen,
    editingEvent,
    isSavingEvent,
    eventModalError,
    openCreateEventModal,
    openEditEventModal,
    closeEventModal,
    submitEventForm,
    isPromoModalOpen,
    isSavingPromo,
    promoModalError,
    openCreatePromoModal,
    closePromoModal,
    submitPromoForm,
    cancelTargetEvent,
    isCancellingEvent,
    openCancelEventModal,
    closeCancelEventModal,
    confirmCancelEvent,
  };
}

