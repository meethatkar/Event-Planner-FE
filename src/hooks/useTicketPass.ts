"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { fetchUserBookings } from "@/services/dashboardService";
import { notifyError } from "@/services/toastService";
import { useAuthStore } from "@/store/authStore";
import { HttpServiceError } from "@/types/api";
import {
  buildTicketPassDetails,
  type TicketPassDetails,
} from "@/types/tickets";

interface UseTicketPassOptions {
  bookingId?: string | null;
  code?: string | null;
  preferPromoted?: boolean;
  redirectBasePath: string;
}

export function useTicketPass({
  bookingId,
  code,
  preferPromoted = false,
  redirectBasePath,
}: UseTicketPassOptions) {
  const router = useRouter();
  const { user, isAuthenticated, isHydrated, clearSession } = useAuthStore();

  const [pass, setPass] = useState<TicketPassDetails | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isHydrated) {
      return;
    }

    const querySuffix = bookingId
      ? `?bookingId=${encodeURIComponent(bookingId)}`
      : code
        ? `?code=${encodeURIComponent(code)}`
        : "";
    const loginRedirect = `/login?redirect=${encodeURIComponent(`${redirectBasePath}${querySuffix}`)}`;

    if (!isAuthenticated) {
      router.replace(loginRedirect);
      return;
    }

    let cancelled = false;

    fetchUserBookings()
      .then((bookings) => {
        if (cancelled) {
          return;
        }
        setError(null);
        const byId = bookingId
          ? bookings.find((b) => b.id === bookingId)
          : undefined;
        const byCode = code
          ? bookings.find((b) => b.ticketCode === code)
          : undefined;
        const fallback = preferPromoted
          ? (bookings.find((b) => b.isAutoPromoted) ?? bookings[0])
          : bookings[0];

        const matched = byId ?? byCode ?? fallback;
        if (!matched) {
          setPass(null);
          return;
        }
        setPass(buildTicketPassDetails(matched, user?.fullName ?? "Attendee"));
      })
      .catch((err: unknown) => {
        if (cancelled) {
          return;
        }
        if (err instanceof HttpServiceError && err.status === 401) {
          clearSession();
          router.replace(loginRedirect);
          return;
        }
        const message =
          err instanceof HttpServiceError
            ? err.message
            : "Unable to load ticket details.";
        setError(message);
        notifyError(message, "ticket-pass-error");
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
    bookingId,
    code,
    preferPromoted,
    redirectBasePath,
    user?.fullName,
    clearSession,
    router,
  ]);

  return {
    pass,
    isLoading,
    error,
  };
}
