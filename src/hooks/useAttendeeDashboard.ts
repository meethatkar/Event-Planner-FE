"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  cancelAttendeeBooking,
  leaveWaitlistEntry,
  markAllNotificationsRead,
} from "@/services/dashboardService";
import { useAuthStore } from "@/store/authStore";
import { HttpServiceError } from "@/types/api";
import type {
  AttendeeDashboardData,
  BookingItem,
  DashboardTab,
  NotificationItem,
  WaitlistEntry,
} from "@/types/dashboard";

const TAB_SKELETON_DELAY_MS = 140;

function formatShortName(fullName: string): string {
  const parts = fullName.trim().split(/\s+/);
  if (parts.length === 0 || !parts[0]) {
    return "Attendee";
  }
  if (parts.length === 1) {
    return parts[0];
  }
  return `${parts[0]} ${parts[1][0]}.`;
}

export function useAttendeeDashboard(initialData: AttendeeDashboardData) {
  const { user } = useAuthStore();
  const [bookings, setBookings] = useState<BookingItem[]>(initialData.bookings);
  const [waitlists, setWaitlists] = useState<WaitlistEntry[]>(
    initialData.waitlists,
  );
  const [notifications, setNotifications] = useState<NotificationItem[]>(
    initialData.notifications,
  );

  const [activeTab, setActiveTab] = useState<DashboardTab>("bookings");
  const [isSwitchingTab, setIsSwitchingTab] = useState(false);
  const [activeQrCode, setActiveQrCode] = useState<string | null>(null);
  const [cancelTarget, setCancelTarget] = useState<BookingItem | null>(null);
  const [isCancelling, setIsCancelling] = useState(false);
  const [leavingWaitlistId, setLeavingWaitlistId] = useState<string | null>(
    null,
  );
  const [isMarkingRead, setIsMarkingRead] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);

  const tabTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (tabTimerRef.current) {
        clearTimeout(tabTimerRef.current);
      }
    };
  }, []);

  const attendeeFirstName = useMemo(() => {
    if (!user?.fullName) {
      return initialData.attendeeFirstName;
    }
    return user.fullName.trim().split(/\s+/)[0] || initialData.attendeeFirstName;
  }, [user, initialData.attendeeFirstName]);

  const attendeeShortName = useMemo(() => {
    if (!user?.fullName) {
      return initialData.attendeeShortName;
    }
    return formatShortName(user.fullName);
  }, [user, initialData.attendeeShortName]);

  const unreadCount = useMemo(
    () => notifications.filter((item) => item.isUnread).length,
    [notifications],
  );

  const nextInLineWaitlist = useMemo(
    () =>
      waitlists.find(
        (entry) => entry.status === "WAITING" && entry.queuePosition === 1,
      ) ?? null,
    [waitlists],
  );

  const promotedBooking = useMemo(
    () =>
      bookings.find(
        (booking) =>
          booking.isAutoPromoted && booking.status !== "CANCELLED",
      ) ?? null,
    [bookings],
  );

  const isActiveTabEmpty = useMemo(() => {
    if (activeTab === "bookings") {
      return bookings.length === 0;
    }
    if (activeTab === "waitlists") {
      return waitlists.length === 0;
    }
    return notifications.length === 0;
  }, [activeTab, bookings.length, waitlists.length, notifications.length]);

  const switchTab = useCallback((nextTab: DashboardTab) => {
    if (tabTimerRef.current) {
      clearTimeout(tabTimerRef.current);
    }
    setActiveTab(nextTab);
    setIsSwitchingTab(true);
    setActionError(null);
    tabTimerRef.current = setTimeout(() => {
      setIsSwitchingTab(false);
    }, TAB_SKELETON_DELAY_MS);
  }, []);

  const openQrModal = useCallback((ticketCode: string) => {
    setActiveQrCode(ticketCode);
  }, []);

  const closeQrModal = useCallback(() => {
    setActiveQrCode(null);
  }, []);

  const openCancelModal = useCallback((booking: BookingItem) => {
    setActionError(null);
    setCancelTarget(booking);
  }, []);

  const closeCancelModal = useCallback(() => {
    if (!isCancelling) {
      setCancelTarget(null);
    }
  }, [isCancelling]);

  const confirmCancellation = useCallback(async () => {
    if (!cancelTarget || cancelTarget.isPastCancellationCutoff) {
      return;
    }

    setIsCancelling(true);
    setActionError(null);
    try {
      const result = await cancelAttendeeBooking(cancelTarget.id);
      setBookings((current) =>
        current.map((item) =>
          item.id === result.bookingId
            ? { ...item, status: result.status }
            : item,
        ),
      );
      setCancelTarget(null);
    } catch (error: unknown) {
      const message =
        error instanceof HttpServiceError
          ? error.message
          : "Unable to cancel booking. Please try again.";
      setActionError(message);
    } finally {
      setIsCancelling(false);
    }
  }, [cancelTarget]);

  const leaveWaitlist = useCallback(async (waitlistId: string) => {
    setLeavingWaitlistId(waitlistId);
    setActionError(null);
    try {
      const result = await leaveWaitlistEntry(waitlistId);
      setWaitlists((current) =>
        current.filter((entry) => entry.id !== result.removedId),
      );
    } catch (error: unknown) {
      const message =
        error instanceof HttpServiceError
          ? error.message
          : "Unable to leave waitlist. Please try again.";
      setActionError(message);
    } finally {
      setLeavingWaitlistId(null);
    }
  }, []);

  const markAllAsRead = useCallback(async () => {
    if (unreadCount === 0) {
      return;
    }

    setIsMarkingRead(true);
    setActionError(null);
    try {
      await markAllNotificationsRead();
      setNotifications((current) =>
        current.map((item) => ({ ...item, isUnread: false })),
      );
    } catch (error: unknown) {
      const message =
        error instanceof HttpServiceError
          ? error.message
          : "Unable to update notifications. Please try again.";
      setActionError(message);
    } finally {
      setIsMarkingRead(false);
    }
  }, [unreadCount]);

  return {
    attendeeFirstName,
    attendeeShortName,
    activeTab,
    isSwitchingTab,
    isActiveTabEmpty,
    bookings,
    waitlists,
    notifications,
    bookingsCount: bookings.length,
    waitlistsCount: waitlists.length,
    unreadCount,
    nextInLineWaitlist,
    promotedBooking,
    activeQrCode,
    cancelTarget,
    isCancelling,
    leavingWaitlistId,
    isMarkingRead,
    actionError,
    switchTab,
    openQrModal,
    closeQrModal,
    openCancelModal,
    closeCancelModal,
    confirmCancellation,
    leaveWaitlist,
    markAllAsRead,
  };
}

