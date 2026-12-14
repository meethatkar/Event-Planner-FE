"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { fetchEventsCatalog } from "@/services/eventsService";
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
  sort: "soonest",
  page: 1,
};

export function useExploreEvents(initialData: EventDiscoveryResponse) {
  const { user } = useAuthStore();
  const [filters, setFilters] = useState<EventSearchParams>(DEFAULT_FILTERS);
  const [data, setData] = useState<EventDiscoveryResponse>(initialData);
  const [isLoading, setIsLoading] = useState(false);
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

  useEffect(() => {
    return () => cancelPendingOperations();
  }, [cancelPendingOperations]);

  const executeFetch = useCallback(
    async (nextFilters: EventSearchParams) => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      const controller = new AbortController();
      abortControllerRef.current = controller;

      setIsLoading(true);
      setError(null);

      try {
        const result = await fetchEventsCatalog(
          nextFilters,
          controller.signal,
        );
        if (!controller.signal.aborted) {
          setData(result);
        }
      } catch (err: unknown) {
        if (err instanceof DOMException && err.name === "AbortError") {
          return;
        }
        if (err instanceof Error && err.name === "AbortError") {
          return;
        }
        const message =
          err instanceof HttpServiceError
            ? err.message
            : "Unable to load events. Please try again.";
        setError(message);
      } finally {
        if (abortControllerRef.current === controller) {
          setIsLoading(false);
          abortControllerRef.current = null;
        }
      }
    },
    [],
  );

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
    if (data.totalFiltered === 0) {
      return "0 events found";
    }
    return `Showing ${data.items.length} of ${data.totalFiltered} events`;
  }, [data.items.length, data.totalFiltered]);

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

