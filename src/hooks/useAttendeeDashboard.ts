"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  fetchAttendeeDashboard,
  leaveWaitlistEntry,
  markAllNotificationsRead,
  markNotificationAsRead,
} from "@/services/dashboardService";
import { notifyError, notifyInfo, notifySuccess } from "@/services/toastService";
import { useAuthStore } from "@/store/authStore";
import { HttpServiceError } from "@/types/api";
import type {
  BookingItem,
  DashboardTab,
  NotificationItem,
  WaitlistEntry,
} from "@/types/dashboard";
import {
  buildTicketPassDetails,
  type TicketPassDetails,
} from "@/types/tickets";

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

export function useAttendeeDashboard() {
  const router = useRouter();
  const { user, isAuthenticated, isHydrated, clearSession } = useAuthStore();

  const [bookings, setBookings] = useState<BookingItem[]>([]);
  const [waitlists, setWaitlists] = useState<WaitlistEntry[]>([]);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);

  const [isLoadingDashboard, setIsLoadingDashboard] = useState(true);
  const [activeTab, setActiveTab] = useState<DashboardTab>("bookings");
  const [isSwitchingTab, setIsSwitchingTab] = useState(false);
  const [activeQrCode, setActiveQrCode] = useState<string | null>(null);
  const [cancelTarget, setCancelTarget] = useState<BookingItem | null>(null);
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

  const attendeeFullName = user?.fullName?.trim() || "Attendee";

  const attendeeFirstName = useMemo(() => {
    if (!user?.fullName) {
      return "there";
    }
    return user.fullName.trim().split(/\s+/)[0] || "there";
  }, [user]);

  const attendeeShortName = useMemo(() => {
    if (!user?.fullName) {
      return undefined;
    }
    return formatShortName(user.fullName);
  }, [user]);

  useEffect(() => {
    if (!isHydrated) {
      return;
    }
    if (!isAuthenticated) {
      router.replace("/login?redirect=/dashboard");
      return;
    }

    let isCancelled = false;

    fetchAttendeeDashboard(
      attendeeFirstName,
      attendeeShortName ?? attendeeFirstName,
    )
      .then((data) => {
        if (isCancelled) {
          return;
        }
        setBookings(data.bookings);
        setWaitlists(data.waitlists);
        setNotifications(data.notifications);
        setActionError(null);
      })
      .catch((error: unknown) => {
        if (isCancelled) {
          return;
        }
        if (error instanceof HttpServiceError && error.status === 401) {
          clearSession();
          router.replace("/login?redirect=/dashboard");
          return;
        }
        const message =
          error instanceof HttpServiceError
            ? error.message
            : "Unable to load your dashboard. Please ensure the backend is running.";
        setActionError(message);
        notifyError(message, "dashboard-load-error");
      })
      .finally(() => {
        if (!isCancelled) {
          setIsLoadingDashboard(false);
        }
      });

    return () => {
      isCancelled = true;
    };
  }, [
    isHydrated,
    isAuthenticated,
    attendeeFirstName,
    attendeeShortName,
    clearSession,
    router,
  ]);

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

  const activePass = useMemo<TicketPassDetails | null>(() => {
    if (!activeQrCode) {
      return null;
    }
    const matchingBooking = bookings.find(
      (booking) => booking.ticketCode === activeQrCode,
    );
    if (matchingBooking) {
      return buildTicketPassDetails(matchingBooking, attendeeFullName);
    }
    return null;
  }, [activeQrCode, bookings, attendeeFullName]);

  const cancelTargetPass = useMemo<TicketPassDetails | null>(() => {
    if (!cancelTarget) {
      return null;
    }
    return buildTicketPassDetails(cancelTarget, attendeeFullName);
  }, [cancelTarget, attendeeFullName]);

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

  const openCancelForActivePass = useCallback(() => {
    if (!activeQrCode) {
      return;
    }
    const matchingBooking = bookings.find(
      (booking) => booking.ticketCode === activeQrCode,
    );
    setActiveQrCode(null);
    if (matchingBooking) {
      setCancelTarget(matchingBooking);
    }
  }, [activeQrCode, bookings]);

  const closeCancelModal = useCallback(() => {
    setCancelTarget(null);
  }, []);

  const markBookingCancelled = useCallback((bookingId: string) => {
    setBookings((current) =>
      current.map((item) =>
        item.id === bookingId ? { ...item, status: "CANCELLED" } : item,
      ),
    );
  }, []);

  const leaveWaitlist = useCallback(async (waitlistId: string) => {
    setLeavingWaitlistId(waitlistId);
    setActionError(null);
    try {
      const result = await leaveWaitlistEntry(waitlistId);
      setWaitlists((current) =>
        current.filter((entry) => entry.id !== result.removedId),
      );
      notifyInfo("You have left the waitlist.");
    } catch (error: unknown) {
      const message =
        error instanceof HttpServiceError
          ? error.message
          : "Unable to leave waitlist. Please try again.";
      setActionError(message);
      notifyError(message);
    } finally {
      setLeavingWaitlistId(null);
    }
  }, []);

  const markOneAsRead = useCallback(async (notificationId: string) => {
    try {
      await markNotificationAsRead(notificationId);
      setNotifications((current) =>
        current.map((item) =>
          item.id === notificationId ? { ...item, isUnread: false } : item,
        ),
      );
    } catch (error: unknown) {
      const message =
        error instanceof HttpServiceError
          ? error.message
          : "Unable to mark notification as read.";
      setActionError(message);
      notifyError(message);
    }
  }, []);

  const markAllAsRead = useCallback(async () => {
    const unreadIds = notifications
      .filter((item) => item.isUnread)
      .map((item) => item.id);
    if (unreadIds.length === 0) {
      return;
    }

    setIsMarkingRead(true);
    setActionError(null);
    try {
      await markAllNotificationsRead(unreadIds);
      setNotifications((current) =>
        current.map((item) => ({ ...item, isUnread: false })),
      );
      notifySuccess("All notifications marked as read.");
    } catch (error: unknown) {
      const message =
        error instanceof HttpServiceError
          ? error.message
          : "Unable to update notifications. Please try again.";
      setActionError(message);
      notifyError(message);
    } finally {
      setIsMarkingRead(false);
    }
  }, [notifications]);

  return {
    attendeeFirstName,
    attendeeShortName,
    isLoadingDashboard,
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
    activePass,
    cancelTargetPass,
    leavingWaitlistId,
    isMarkingRead,
    actionError,
    switchTab,
    openQrModal,
    closeQrModal,
    openCancelModal,
    openCancelForActivePass,
    closeCancelModal,
    markBookingCancelled,
    leaveWaitlist,
    markOneAsRead,
    markAllAsRead,
  };
}
