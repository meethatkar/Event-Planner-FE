"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { AuthUser } from "@/types/auth";

interface AuthStoreValue {
  user: AuthUser | null;
  isAuthenticated: boolean;
  authenticate: (user: AuthUser) => void;
  clearSession: () => void;
}

const AuthContext = createContext<AuthStoreValue | null>(null);

export function AuthProvider({ children }: Readonly<{ children: ReactNode }>) {
  const [user, setUser] = useState<AuthUser | null>(null);

  const authenticate = useCallback((authenticatedUser: AuthUser) => {
    setUser(authenticatedUser);
  }, []);

  const clearSession = useCallback(() => {
    setUser(null);
  }, []);

  const value = useMemo<AuthStoreValue>(
    () => ({
      user,
      isAuthenticated: user !== null,
      authenticate,
      clearSession,
    }),
    [user, authenticate, clearSession],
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

