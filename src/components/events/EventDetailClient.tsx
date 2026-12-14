"use client";

import Image from "next/image";
import Link from "next/link";
import {
  EventCheckoutPanel,
  EventConfirmationView,
  EventHeroDetails,
  MobileCheckoutBar,
} from "@/components/events";
import { Navbar } from "@/components/outer-components";
import { useEventCheckout } from "@/hooks/useEventCheckout";
import type { EventDetail } from "@/types/events";

interface EventDetailClientProps {
  event: EventDetail;
}

/** Client boundary orchestrating event details, promo math, booking checkout, and waitlist join. */
export function EventDetailClient({ event }: EventDetailClientProps) {
  const checkout = useEventCheckout(event);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        activeRoute="explore"
        userShortName={checkout.userShortName}
        unreadCount={2}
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

        {checkout.confirmation ? (
          <EventConfirmationView confirmation={checkout.confirmation} />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <EventHeroDetails
              event={event}
              availableSeats={checkout.availableSeats}
              availability={checkout.availability}
            />

            <EventCheckoutPanel
              event={event}
              availableSeats={checkout.availableSeats}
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

      {!checkout.confirmation && (
        <MobileCheckoutBar
          availableSeats={checkout.availableSeats}
          isSoldOut={checkout.isSoldOut}
          finalTotalInr={checkout.finalTotalInr}
          isSubmitting={checkout.isSubmitting}
          onSubmit={checkout.submitPrimaryAction}
        />
      )}
    </div>
  );
}

