"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  clearStoredSession,
  getStoredToken,
  getStoredUser,
  setStoredSession,
} from "@/services/tokenStorage";
import type { AuthUser } from "@/types/auth";

interface AuthSnapshot {
  user: AuthUser | null;
  token: string | null;
  isHydrated: boolean;
}

interface AuthStoreValue extends AuthSnapshot {
  isAuthenticated: boolean;
  authenticate: (user: AuthUser, token: string) => void;
  clearSession: () => void;
}

const SERVER_SNAPSHOT: AuthSnapshot = {
  user: null,
  token: null,
  isHydrated: false,
};

let cachedClientSnapshot: AuthSnapshot | null = null;
const listeners = new Set<() => void>();

function readClientSnapshot(): AuthSnapshot {
  const token = getStoredToken();
  const user = getStoredUser();

  if (
    cachedClientSnapshot &&
    cachedClientSnapshot.token === token &&
    cachedClientSnapshot.user?.id === user?.id &&
    cachedClientSnapshot.user?.email === user?.email &&
    cachedClientSnapshot.user?.fullName === user?.fullName &&
    cachedClientSnapshot.user?.role === user?.role
  ) {
    return cachedClientSnapshot;
  }

  cachedClientSnapshot = {
    user: token && user ? user : null,
    token: token && user ? token : null,
    isHydrated: true,
  };
  return cachedClientSnapshot;
}

function notifyListeners(): void {
  cachedClientSnapshot = null;
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  const handleStorage = () => notifyListeners();
  window.addEventListener("storage", handleStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", handleStorage);
  };
}

const AuthContext = createContext<AuthStoreValue | null>(null);

export function AuthProvider({ children }: Readonly<{ children: ReactNode }>) {
  const snapshot = useSyncExternalStore(
    subscribe,
    readClientSnapshot,
    () => SERVER_SNAPSHOT,
  );

  const authenticate = useCallback(
    (authenticatedUser: AuthUser, authToken: string) => {
      setStoredSession(authToken, authenticatedUser);
      notifyListeners();
    },
    [],
  );

  const clearSession = useCallback(() => {
    clearStoredSession();
    notifyListeners();
  }, []);

  const value = useMemo<AuthStoreValue>(
    () => ({
      ...snapshot,
      isAuthenticated: Boolean(snapshot.user && snapshot.token),
      authenticate,
      clearSession,
    }),
    [snapshot, authenticate, clearSession],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuthStore(): AuthStoreValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuthStore must be used within an AuthProvider.");
  }
  return context;
}
