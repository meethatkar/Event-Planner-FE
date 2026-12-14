"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { BrandMark } from "@/components/outer-components/BrandMark";

interface NavbarProps {
  activeRoute: "explore" | "dashboard" | "organizer";
  variant?: "attendee" | "organizer";
  userShortName?: string;
  unreadCount: number;
  onNotificationClick?: () => void;
}

/** Shared 64px sticky navigation bar supporting attendee and organizer variants. */
export function Navbar({
  activeRoute,
  variant = "attendee",
  userShortName,
  unreadCount,
  onNotificationClick,
}: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const accountLabel = userShortName ?? "Sign In";
  const secondaryHref = variant === "organizer" ? "/organizer" : "/dashboard";
  const secondaryLabel =
    variant === "organizer" ? "Organizer Console" : "My Tickets";
  const isSecondaryActive =
    variant === "organizer"
      ? activeRoute === "organizer"
      : activeRoute === "dashboard";

  const exploreLinkClasses =
    activeRoute === "explore"
      ? "text-primary bg-primary/5 font-semibold"
      : "text-on-surface-variant hover:text-on-surface hover:bg-background";

  const secondaryLinkClasses = isSecondaryActive
    ? "text-primary bg-primary/5 font-semibold"
    : "text-on-surface-variant hover:text-on-surface hover:bg-background";

  const bellButtonClasses =
    "relative inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-[8px] text-on-surface-variant hover:text-on-surface hover:bg-background transition-colors duration-[100ms] ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary";

  const bellIconContent = (
    <>
      <Image unoptimized src="/icons/bell.svg" alt="" width={20} height={20} />
      {unreadCount > 0 && (
        <span
          aria-hidden="true"
          className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-secondary ring-2 ring-surface"
        />
      )}
    </>
  );

  return (
    <header className="sticky top-0 z-40 h-16 bg-surface border-b border-outline">
      <div className="max-w-[1280px] mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        <div className="flex items-center gap-6">
          <BrandMark />
          <nav aria-label="Primary" className="hidden md:flex items-center gap-1">
            <Link
              href="/"
              aria-current={activeRoute === "explore" ? "page" : undefined}
              className={`inline-flex items-center min-h-[44px] px-3 rounded-[8px] font-body text-body-sm transition-colors duration-[100ms] ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${exploreLinkClasses}`}
            >
              Explore Events
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href={secondaryHref}
            aria-current={isSecondaryActive ? "page" : undefined}
            className={`hidden md:inline-flex items-center min-h-[44px] px-3 rounded-[8px] font-body text-body-sm transition-colors duration-[100ms] ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${secondaryLinkClasses}`}
          >
            {secondaryLabel}
          </Link>

          {onNotificationClick ? (
            <button
              type="button"
              onClick={onNotificationClick}
              aria-label={`Notifications, ${unreadCount} unread`}
              className={bellButtonClasses}
            >
              {bellIconContent}
            </button>
          ) : (
            <Link
              href={secondaryHref}
              aria-label={`Notifications, ${unreadCount} unread`}
              className={bellButtonClasses}
            >
              {bellIconContent}
            </Link>
          )}

          <Link
            href="/login"
            className="hidden md:inline-flex items-center gap-2 min-h-[44px] px-4 rounded-[8px] border border-outline bg-surface text-on-surface hover:bg-background font-body text-body-sm transition-colors duration-[100ms] ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <Image
              unoptimized
              src="/icons/user-circle.svg"
              alt=""
              width={18}
              height={18}
            />
            <span>{accountLabel}</span>
          </Link>

          <button
            type="button"
            aria-label={
              isMobileMenuOpen
                ? "Close navigation menu"
                : "Open navigation menu"
            }
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setIsMobileMenuOpen((open) => !open)}
            className="md:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-[8px] text-on-surface hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <Image
              unoptimized
              src={isMobileMenuOpen ? "/icons/close.svg" : "/icons/menu.svg"}
              alt=""
              width={22}
              height={22}
            />
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden bg-surface border-b border-outline px-4 py-3 flex flex-col gap-1"
        >
          <Link
            href="/"
            onClick={() => setIsMobileMenuOpen(false)}
            className={`flex items-center min-h-[44px] px-3 rounded-[8px] font-body text-body-sm ${exploreLinkClasses}`}
          >
            Explore Events
          </Link>
          <Link
            href={secondaryHref}
            onClick={() => setIsMobileMenuOpen(false)}
            className={`flex items-center min-h-[44px] px-3 rounded-[8px] font-body text-body-sm ${secondaryLinkClasses}`}
          >
            {secondaryLabel}
          </Link>
          <Link
            href="/login"
            onClick={() => setIsMobileMenuOpen(false)}
            className="flex items-center min-h-[44px] px-3 rounded-[8px] text-on-surface hover:bg-background font-body text-body-sm"
          >
            {userShortName ? "Sign Out" : "Sign In"}
          </Link>
        </div>
      )}
    </header>
  );
}
