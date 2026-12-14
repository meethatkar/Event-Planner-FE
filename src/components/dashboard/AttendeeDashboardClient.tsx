"use client";

import Image from "next/image";
import Link from "next/link";
import {
  BookingCard,
  CancelBookingModal,
  DashboardAlerts,
  DashboardSkeleton,
  DashboardTabs,
  NotificationRow,
  QrTicketModal,
  WaitlistCard,
} from "@/components/dashboard";
import { AlertBanner, EmptyState, Navbar } from "@/components/outer-components";
import { useAttendeeDashboard } from "@/hooks/useAttendeeDashboard";
import type { AttendeeDashboardData } from "@/types/dashboard";

interface AttendeeDashboardClientProps {
  initialData: AttendeeDashboardData;
}

/** Client boundary rendering the interactive attendee dashboard shell. */
export function AttendeeDashboardClient({
  initialData,
}: AttendeeDashboardClientProps) {
  const dashboard = useAttendeeDashboard(initialData);
  const unreadLabel =
    dashboard.unreadCount === 1
      ? "1 unread notification"
      : `${dashboard.unreadCount} unread notifications`;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        activeRoute="dashboard"
        userShortName={dashboard.attendeeShortName}
        unreadCount={dashboard.unreadCount}
        onNotificationClick={() => dashboard.switchTab("notifications")}
      />

      <main className="flex-1 w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-6">
        <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h1 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-on-surface">
              Welcome back, {dashboard.attendeeFirstName}
            </h1>
            <p className="font-body text-body-md text-on-surface-variant">
              Your confirmed passes, live waitlist positions, and auto-promotion
              alerts.
            </p>
          </div>

          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-[8px] border border-outline bg-surface text-on-surface hover:bg-background font-body text-body-sm font-medium transition-colors duration-[100ms] ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary self-start sm:self-auto"
          >
            <Image
              unoptimized
              src="/icons/explore.svg"
              alt=""
              width={18}
              height={18}
            />
            <span>Explore Events</span>
          </Link>
        </header>

        <DashboardAlerts
          nextInLineWaitlist={dashboard.nextInLineWaitlist}
          promotedBooking={dashboard.promotedBooking}
          onJumpToWaitlists={() => dashboard.switchTab("waitlists")}
          onShowPass={dashboard.openQrModal}
        />

        <DashboardTabs
          activeTab={dashboard.activeTab}
          bookingsCount={dashboard.bookingsCount}
          waitlistsCount={dashboard.waitlistsCount}
          unreadCount={dashboard.unreadCount}
          onSelectTab={dashboard.switchTab}
        />

        {dashboard.actionError && (
          <AlertBanner variant="error">{dashboard.actionError}</AlertBanner>
        )}

        {dashboard.isSwitchingTab ? (
          <DashboardSkeleton />
        ) : dashboard.isActiveTabEmpty ? (
          <EmptyState
            iconSrc="/icons/ticket-muted.svg"
            title="Nothing here yet"
            description="Browse upcoming workshops, concerts, and meetups to reserve your spot."
            actionLabel="Explore Upcoming Events"
            actionHref="/"
          />
        ) : dashboard.activeTab === "bookings" ? (
          <section
            id="panel-bookings"
            role="tabpanel"
            aria-labelledby="tab-bookings"
            className="flex flex-col gap-4"
          >
            {dashboard.bookings.map((booking) => (
              <BookingCard
                key={booking.id}
                booking={booking}
                onOpenQr={dashboard.openQrModal}
                onRequestCancel={dashboard.openCancelModal}
              />
            ))}
          </section>
        ) : dashboard.activeTab === "waitlists" ? (
          <section
            id="panel-waitlists"
            role="tabpanel"
            aria-labelledby="tab-waitlists"
            className="flex flex-col gap-4"
          >
            {dashboard.waitlists.map((entry) => (
              <WaitlistCard
                key={entry.id}
                entry={entry}
                isLeaving={dashboard.leavingWaitlistId === entry.id}
                onLeaveWaitlist={dashboard.leaveWaitlist}
                onOpenQr={dashboard.openQrModal}
              />
            ))}
          </section>
        ) : (
          <section
            id="panel-notifications"
            role="tabpanel"
            aria-labelledby="tab-notifications"
            className="flex flex-col gap-4"
          >
            <div className="flex items-center justify-between">
              <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
                {unreadLabel}
              </p>
              <button
                type="button"
                disabled={
                  dashboard.unreadCount === 0 || dashboard.isMarkingRead
                }
                onClick={dashboard.markAllAsRead}
                className="min-h-[44px] px-3 rounded-[8px] text-primary hover:bg-primary/5 font-body text-body-sm font-semibold transition-colors duration-[100ms] ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {dashboard.isMarkingRead
                  ? "Marking read..."
                  : "Mark all as read"}
              </button>
            </div>

            <div className="flex flex-col gap-3">
              {dashboard.notifications.map((notification) => (
                <NotificationRow
                  key={notification.id}
                  notification={notification}
                />
              ))}
            </div>
          </section>
        )}
      </main>

      <CancelBookingModal
        booking={dashboard.cancelTargetPass}
        onClose={dashboard.closeCancelModal}
        onCancelled={dashboard.markBookingCancelled}
      />

      <QrTicketModal
        pass={dashboard.activePass}
        onClose={dashboard.closeQrModal}
        onRequestCancel={dashboard.openCancelForActivePass}
      />
    </div>
  );
}

