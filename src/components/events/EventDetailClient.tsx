"use client";

import Image from "next/image";
import Link from "next/link";
import {
  EventCheckoutPanel,
  EventConfirmationView,
  EventHeroDetails,
  MobileCheckoutBar,
} from "@/components/events";
import { EmptyState, Navbar } from "@/components/outer-components";
import { useEventCheckout } from "@/hooks/useEventCheckout";

interface EventDetailClientProps {
  eventId: string;
}

/** Client boundary orchestrating event loading, promo preview, booking checkout, and waitlist join. */
export function EventDetailClient({ eventId }: EventDetailClientProps) {
  const checkout = useEventCheckout(eventId);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        activeRoute="explore"
        userShortName={checkout.userShortName}
        unreadCount={0}
      />

      <main className="flex-1 w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-28 md:pb-12 flex flex-col gap-6">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 min-h-[44px] pr-3 rounded-[8px] font-body text-body-sm text-on-surface-variant hover:text-on-surface transition-colors duration-[100ms] ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <Image
              unoptimized
              src="/icons/arrow-back.svg"
              alt=""
              width={18}
              height={18}
            />
            <span>Back to Explore Events</span>
          </Link>
        </div>

        {checkout.isLoadingEvent ? (
          <div
            aria-label="Loading event details"
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-pulse"
          >
            <div className="lg:col-span-8 flex flex-col gap-6">
              <div className="aspect-video w-full rounded-md bg-outline/60" />
              <div className="h-9 w-2/3 rounded-[8px] bg-outline/70" />
              <div className="h-24 w-full rounded-md bg-outline/50" />
            </div>
            <div className="lg:col-span-4 h-80 rounded-md bg-outline/60" />
          </div>
        ) : checkout.isNotFound || !checkout.event ? (
          <EmptyState
            iconSrc="/icons/search-off.svg"
            title={checkout.isNotFound ? "Event not found" : "Unable to load event"}
            description={
              checkout.loadError ??
              "This event may have been removed or is no longer available."
            }
            actionLabel="Explore Events"
            actionHref="/"
          />
        ) : checkout.confirmation ? (
          <EventConfirmationView confirmation={checkout.confirmation} />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <EventHeroDetails
              event={checkout.event}
              availableSeats={checkout.availableSeats}
              availability={checkout.availability}
            />

            <EventCheckoutPanel
              event={checkout.event}
              availableSeats={checkout.availableSeats}
              isPastEvent={checkout.isPastEvent}
              isSoldOut={checkout.isSoldOut}
              quantity={checkout.quantity}
              maxQuantity={checkout.maxQuantity}
              promoInput={checkout.promoInput}
              appliedPromoCode={checkout.appliedPromoCode}
              promoFeedback={checkout.promoFeedback}
              subtotalInr={checkout.subtotalInr}
              discountInr={checkout.discountInr}
              finalTotalInr={checkout.finalTotalInr}
              isSubmitting={checkout.isSubmitting}
              isPreviewingPrice={checkout.isPreviewingPrice}
              submitStepText={checkout.submitStepText}
              hasConflict={checkout.hasConflict}
              checkoutError={checkout.checkoutError}
              onIncrementQuantity={checkout.incrementQuantity}
              onDecrementQuantity={checkout.decrementQuantity}
              onPromoInputChange={checkout.updatePromoInput}
              onApplyPromo={checkout.applyPromo}
              onSubmitPrimary={checkout.submitPrimaryAction}
              onSubmitConflictWaitlist={checkout.submitConflictWaitlist}
            />
          </div>
        )}
      </main>

      {checkout.event && !checkout.confirmation && (
        <MobileCheckoutBar
          availableSeats={checkout.availableSeats}
          isPastEvent={checkout.isPastEvent}
          isSoldOut={checkout.isSoldOut}
          finalTotalInr={checkout.finalTotalInr}
          isSubmitting={checkout.isSubmitting}
          onSubmit={checkout.submitPrimaryAction}
        />
      )}
    </div>
  );
}
