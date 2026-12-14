"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type RefObject,
} from "react";
import { notifyInfo } from "@/services/toastService";
import { useAuthStore } from "@/store/authStore";

function formatShortName(fullName: string): string {
  const parts = fullName.trim().split(/\s+/);
  if (parts.length <= 1) {
    return parts[0] || "Account";
  }
  return `${parts[0]} ${parts[1][0]}.`;
}

export function useNavbarAccount(
  menuContainerRef: RefObject<HTMLDivElement | null>,
) {
  const { user, isAuthenticated, clearSession } = useAuthStore();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }

    const handleOutsideClick = (event: MouseEvent) => {
      if (
        menuContainerRef.current &&
        !menuContainerRef.current.contains(event.target as Node)
      ) {
        setIsMenuOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isMenuOpen, menuContainerRef]);

  const shortName = useMemo(() => {
    if (!user?.fullName) {
      return undefined;
    }
    return formatShortName(user.fullName);
  }, [user]);

  const toggleMenu = useCallback(() => {
    setIsMenuOpen((open) => !open);
  }, []);

  const closeMenu = useCallback(() => {
    setIsMenuOpen(false);
  }, []);

  const signOut = useCallback(() => {
    clearSession();
    setIsMenuOpen(false);
    notifyInfo("Signed out successfully.", "auth-signout");
  }, [clearSession]);

  return {
    isAuthenticated,
    fullName: user?.fullName ?? "Signed-in User",
    email: user?.email ?? "",
    role: user?.role ?? "ATTENDEE",
    shortName,
    isMenuOpen,
    toggleMenu,
    closeMenu,
    signOut,
  };
}
