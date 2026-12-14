"use client";

import Image from "next/image";
import Link from "next/link";
import {
  CancelEventModal,
  EventFormModal,
  OrganizerEventsPanel,
  OrganizerKpiStrip,
  OrganizerPromosPanel,
  OrganizerRosterPanel,
  OrganizerTabs,
  PromoFormModal,
} from "@/components/organizer";
import {
  AlertBanner,
  EmptyState,
  Navbar,
} from "@/components/outer-components";
import { useOrganizerConsole } from "@/hooks/useOrganizerConsole";

/** Client boundary orchestrating the Organizer Console workspace. */
export function OrganizerConsoleClient() {
  const org = useOrganizerConsole();

  const showRoleGuard =
    org.isHydrated && org.isAuthenticated && !org.isOrganizerRole;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        variant="organizer"
        activeRoute="organizer"
        userShortName={org.organizerShortName}
        unreadCount={0}
      />

      <main className="flex-1 w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-6">
        {showRoleGuard ? (
          <EmptyState
            iconSrc="/icons/warning.svg"
            title="Organizer access required"
            description="Your current account is registered as an Attendee. Sign in with an Organizer account to manage events, rosters, and promo codes."
            actionLabel="Switch to Organizer Account"
            actionHref="/login?redirect=/organizer"
          />
        ) : (
          <>
            <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-col gap-1">
                <h1 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-on-surface">
                  Organizer Console
                </h1>
                <p className="font-body text-body-md text-on-surface-variant">
                  Manage event capacities, promo codes, live FIFO waitlists, and
                  gate check-ins.
                </p>
              </div>

              <Link
                href="/create-event"
                className="min-h-[44px] h-11 px-5 rounded-[8px] bg-primary hover:bg-primary-hover text-on-primary font-body text-body-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors duration-[100ms] ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 self-start sm:self-auto"
              >
                <Image
                  unoptimized
                  src="/icons/plus-white.svg"
                  alt=""
                  width={18}
                  height={18}
                />
                <span>Create Event</span>
              </Link>
            </header>

            {org.consoleError && (
              <AlertBanner variant="error">{org.consoleError}</AlertBanner>
            )}

            {org.isLoading ? (
              <div className="flex flex-col gap-6 animate-pulse">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {[0, 1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="h-28 bg-surface border border-outline rounded-md"
                    />
                  ))}
                </div>
                <div className="h-64 bg-surface border border-outline rounded-md" />
              </div>
            ) : (
              <>
                <OrganizerKpiStrip
                  analytics={org.analytics}
                  waitlistedCount={org.totalWaitlistedCount}
                />

                <OrganizerTabs
                  activeTab={org.activeTab}
                  onSelectTab={org.setActiveTab}
                />

                {org.activeTab === "events" ? (
                  <OrganizerEventsPanel
                    events={org.events}
                    onEditEvent={org.openEditEventModal}
                    onJumpTab={org.jumpToEventTab}
                    onCancelEvent={org.openCancelEventModal}
                  />
                ) : org.activeTab === "attendees" ? (
                  <OrganizerRosterPanel
                    events={org.events}
                    selectedEventId={org.selectedEventId}
                    roster={org.roster}
                    attendees={org.filteredAttendees}
                    searchQuery={org.rosterSearchQuery}
                    isLoading={org.isLoadingRoster}
                    checkinError={org.checkinError}
                    onSelectEvent={org.selectEvent}
                    onSearchChange={org.setRosterSearchQuery}
                    onDismissCheckinError={org.dismissCheckinError}
                    onToggleCheckin={org.toggleCheckin}
                  />
                ) : (
                  <OrganizerPromosPanel
                    events={org.events}
                    selectedEventId={org.selectedEventId}
                    promos={org.promos}
                    isLoading={org.isLoadingPromos}
                    onSelectEvent={org.selectEvent}
                    onOpenCreatePromo={org.openCreatePromoModal}
                  />
                )}
              </>
            )}
          </>
        )}
      </main>

      <EventFormModal
        isOpen={org.isEventModalOpen}
        editingEvent={org.editingEvent}
        isSaving={org.isSavingEvent}
        error={org.eventModalError}
        onClose={org.closeEventModal}
        onSubmit={org.submitEventForm}
      />

      <PromoFormModal
        isOpen={org.isPromoModalOpen}
        isSaving={org.isSavingPromo}
        error={org.promoModalError}
        onClose={org.closePromoModal}
        onSubmit={org.submitPromoForm}
      />

      <CancelEventModal
        event={org.cancelTargetEvent}
        isSubmitting={org.isCancellingEvent}
        onClose={org.closeCancelEventModal}
        onConfirm={org.confirmCancelEvent}
      />
    </div>
  );
}

