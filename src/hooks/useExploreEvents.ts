"use client";

import axios from "axios";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { fetchEventsCatalog } from "@/services/eventsService";
import { notifyError } from "@/services/toastService";
import { useAuthStore } from "@/store/authStore";
import { HttpServiceError } from "@/types/api";
import type {
  EventCategoryFilter,
  EventDiscoveryResponse,
  EventSearchParams,
  EventSortOption,
} from "@/types/events";

const SEARCH_DEBOUNCE_MS = 250;

const DEFAULT_FILTERS: EventSearchParams = {
  query: "",
  category: "All",
  city: "All",
  openOnly: false,
  sort: "eventDate",
  page: 1,
};

const EMPTY_RESPONSE: EventDiscoveryResponse = {
  items: [],
  totalFiltered: 0,
  page: 1,
  totalPages: 1,
};

export function useExploreEvents() {
  const { user, clearSession } = useAuthStore();
  const [filters, setFilters] = useState<EventSearchParams>(DEFAULT_FILTERS);
  const [data, setData] = useState<EventDiscoveryResponse>(EMPTY_RESPONSE);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const debounceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  const cancelPendingOperations = useCallback(() => {
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
      debounceTimerRef.current = null;
    }
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
  }, []);

  const executeFetch = useCallback(async (nextFilters: EventSearchParams) => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    const controller = new AbortController();
    abortControllerRef.current = controller;

    setIsLoading(true);
    setError(null);

    try {
      const result = await fetchEventsCatalog(nextFilters, controller.signal);
      if (!controller.signal.aborted) {
        setData(result);
      }
    } catch (err: unknown) {
      if (axios.isCancel(err)) {
        return;
      }
      const message =
        err instanceof HttpServiceError
          ? err.message
          : "Unable to load events. Please ensure the backend server is running.";
      setError(message);
      notifyError(message, "explore-events-error");
    } finally {
      if (abortControllerRef.current === controller) {
        setIsLoading(false);
        abortControllerRef.current = null;
      }
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    abortControllerRef.current = controller;

    fetchEventsCatalog(DEFAULT_FILTERS, controller.signal)
      .then((result) => {
        if (!controller.signal.aborted) {
          setData(result);
        }
      })
      .catch((err: unknown) => {
        if (axios.isCancel(err)) {
          return;
        }
        const message =
          err instanceof HttpServiceError
            ? err.message
            : "Unable to load events. Please ensure the backend server is running.";
        setError(message);
        notifyError(message, "explore-events-error");
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      });

    return () => cancelPendingOperations();
  }, [cancelPendingOperations]);

  const applyImmediateFilters = useCallback(
    (updater: (current: EventSearchParams) => EventSearchParams) => {
      cancelPendingOperations();
      setFilters((current) => {
        const next = updater(current);
        void executeFetch(next);
        return next;
      });
    },
    [cancelPendingOperations, executeFetch],
  );

  const updateQuery = useCallback(
    (query: string) => {
      cancelPendingOperations();
      setFilters((current) => {
        const next: EventSearchParams = { ...current, query, page: 1 };
        setIsLoading(true);
        debounceTimerRef.current = setTimeout(() => {
          void executeFetch(next);
        }, SEARCH_DEBOUNCE_MS);
        return next;
      });
    },
    [cancelPendingOperations, executeFetch],
  );

  const clearSearch = useCallback(() => {
    applyImmediateFilters((current) => ({
      ...current,
      query: "",
      page: 1,
    }));
  }, [applyImmediateFilters]);

  const selectCategory = useCallback(
    (category: EventCategoryFilter) => {
      applyImmediateFilters((current) => ({
        ...current,
        category,
        page: 1,
      }));
    },
    [applyImmediateFilters],
  );

  const selectCity = useCallback(
    (city: string) => {
      applyImmediateFilters((current) => ({
        ...current,
        city,
        page: 1,
      }));
    },
    [applyImmediateFilters],
  );

  const toggleOpenOnly = useCallback(() => {
    applyImmediateFilters((current) => ({
      ...current,
      openOnly: !current.openOnly,
      page: 1,
    }));
  }, [applyImmediateFilters]);

  const selectSort = useCallback(
    (sort: EventSortOption) => {
      applyImmediateFilters((current) => ({
        ...current,
        sort,
        page: 1,
      }));
    },
    [applyImmediateFilters],
  );

  const goToPage = useCallback(
    (page: number) => {
      applyImmediateFilters((current) => ({
        ...current,
        page,
      }));
    },
    [applyImmediateFilters],
  );

  const resetFilters = useCallback(() => {
    applyImmediateFilters(() => DEFAULT_FILTERS);
  }, [applyImmediateFilters]);

  const resultsSummaryText = useMemo(() => {
    if (isLoading) {
      return "Loading events...";
    }
    if (data.totalFiltered === 0) {
      return "0 events found";
    }
    return `Showing ${data.items.length} of ${data.totalFiltered} events`;
  }, [isLoading, data.items.length, data.totalFiltered]);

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
    filters,
    data,
    isLoading,
    error,
    resultsSummaryText,
    userShortName,
    signOut: clearSession,
    updateQuery,
    clearSearch,
    selectCategory,
    selectCity,
    toggleOpenOnly,
    selectSort,
    goToPage,
    resetFilters,
  };
}
