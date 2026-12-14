import Image from "next/image";
import { AlertBanner, Badge, Button } from "@/components/outer-components";
import { formatInr } from "@/types/dashboard";
import type { EventDetail } from "@/types/events";

interface EventCheckoutPanelProps {
  event: EventDetail;
  availableSeats: number;
  isPastEvent: boolean;
  isSoldOut: boolean;
  quantity: number;
  maxQuantity: number;
  promoInput: string;
  appliedPromoCode: string | null;
  promoFeedback: { isValid: boolean; message: string } | null;
  subtotalInr: number;
  discountInr: number;
  finalTotalInr: number;
  isSubmitting: boolean;
  isPreviewingPrice: boolean;
  submitStepText: string | null;
  hasConflict: boolean;
  checkoutError: string | null;
  onIncrementQuantity: () => void;
  onDecrementQuantity: () => void;
  onPromoInputChange: (value: string) => void;
  onApplyPromo: () => void;
  onSubmitPrimary: () => void;
  onSubmitConflictWaitlist: () => void;
}

/** Pure presentational sticky checkout/waitlist card for desktop and mobile inline flows. */
export function EventCheckoutPanel({
  event,
  availableSeats,
  isPastEvent,
  isSoldOut,
  quantity,
  maxQuantity,
  promoInput,
  appliedPromoCode,
  promoFeedback,
  subtotalInr,
  discountInr,
  finalTotalInr,
  isSubmitting,
  isPreviewingPrice,
  submitStepText,
  hasConflict,
  checkoutError,
  onIncrementQuantity,
  onDecrementQuantity,
  onPromoInputChange,
  onApplyPromo,
  onSubmitPrimary,
  onSubmitConflictWaitlist,
}: EventCheckoutPanelProps) {
  const scarcityLabel = isPastEvent
    ? "Event Ended"
    : isSoldOut
      ? "Waitlist Open"
      : availableSeats <= 5
        ? `Only ${availableSeats} ${availableSeats === 1 ? "seat" : "seats"} remaining`
        : `${availableSeats} seats available`;

  const primaryCtaLabel = isPastEvent
    ? "Event Ended"
    : isSoldOut
      ? "Join Waitlist"
      : `Book Now · ${formatInr(finalTotalInr)}`;

  return (
    <aside className="lg:col-span-4 lg:sticky lg:top-24">
      <section
        aria-label="Ticket Checkout"
        className="bg-surface border border-outline rounded-md p-6 flex flex-col gap-5"
      >
        <div className="flex items-baseline justify-between gap-2 pb-4 border-b border-outline">
          <div className="flex items-baseline gap-1.5">
            <span className="font-headline text-headline-md-mobile sm:text-headline-md text-on-surface tabular-nums">
              {formatInr(event.priceInr)}
            </span>
            <span className="font-body text-body-sm text-on-surface-variant">
              / ticket
            </span>
          </div>
          <Badge
            variant={isSoldOut || availableSeats <= 5 ? "secondary" : "primary"}
            tabularNums
          >
            {scarcityLabel}
          </Badge>
        </div>

        {hasConflict && (
          <div
            role="alert"
            className="p-4 rounded-[8px] bg-secondary-container border border-secondary/30 flex flex-col gap-3"
          >
            <div className="flex items-start gap-2.5">
              <Image
                unoptimized
                src="/icons/info.svg"
                alt=""
                width={20}
                height={20}
                className="shrink-0 mt-0.5"
              />
              <div className="flex flex-col gap-1">
                <p className="font-body text-body-sm font-semibold text-on-secondary-container">
                  The last seat was just booked by someone else
                </p>
                <p className="font-label text-label-sm text-on-secondary-container">
                  Join the automatic FIFO waitlist now—if anyone cancels, you
                  will be promoted automatically.
                </p>
              </div>
            </div>
            <Button
              variant="secondary"
              size="lg"
              fullWidth
              isLoading={isSubmitting}
              onClick={onSubmitConflictWaitlist}
              className="text-body-sm"
            >
              Join FIFO Waitlist
            </Button>
          </div>
        )}

        <div className="flex items-center justify-between gap-4">
          <div className="flex flex-col">
            <span className="font-body text-body-sm text-on-surface">
              Quantity
            </span>
            <span className="font-label text-label-sm text-on-surface-variant">
              Max {maxQuantity} per {isSoldOut ? "request" : "booking"}
            </span>
          </div>
          <div className="inline-flex items-center border border-outline rounded-[8px] bg-surface">
            <button
              type="button"
              aria-label="Decrease ticket quantity"
              disabled={quantity <= 1 || isSubmitting}
              onClick={onDecrementQuantity}
              className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] text-on-surface disabled:opacity-40 disabled:cursor-not-allowed hover:bg-background rounded-l-[8px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <Image
                unoptimized
                src="/icons/minus.svg"
                alt=""
                width={18}
                height={18}
              />
            </button>
            <span className="w-10 text-center font-body text-body-md font-semibold text-on-surface tabular-nums">
              {quantity}
            </span>
            <button
              type="button"
              aria-label="Increase ticket quantity"
              disabled={quantity >= maxQuantity || isSubmitting}
              onClick={onIncrementQuantity}
              className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] text-on-surface disabled:opacity-40 disabled:cursor-not-allowed hover:bg-background rounded-r-[8px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <Image
                unoptimized
                src="/icons/plus.svg"
                alt=""
                width={18}
                height={18}
              />
            </button>
          </div>
        </div>

        {!isSoldOut && (
          <>
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="promo-input"
                className="font-body text-body-sm text-on-surface"
              >
                Promo code
              </label>
              <div className="flex items-center gap-2">
                <input
                  id="promo-input"
                  type="text"
                  placeholder="Try EARLY20"
                  aria-describedby={
                    promoFeedback ? "promo-feedback" : undefined
                  }
                  value={promoInput}
                  disabled={isSubmitting}
                  onChange={(e) => onPromoInputChange(e.target.value)}
                  className="min-h-[44px] flex-1 rounded-[8px] border border-outline bg-surface px-3.5 font-mono text-body-md uppercase text-on-surface placeholder:font-body placeholder:normal-case placeholder:text-on-surface-variant/60 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
                <Button
                  variant="outline"
                  size="md"
                  isLoading={isPreviewingPrice}
                  disabled={isSubmitting}
                  onClick={onApplyPromo}
                  className="font-medium"
                >
                  Apply
                </Button>
              </div>
              {promoFeedback && (
                <p
                  id="promo-feedback"
                  role="status"
                  className={`font-label text-label-sm ${
                    promoFeedback.isValid
                      ? "text-on-success-container"
                      : "text-error"
                  }`}
                >
                  {promoFeedback.message}
                </p>
              )}
            </div>

            <div className="bg-background rounded-[8px] p-4 flex flex-col gap-2.5 border border-outline">
              <div className="flex items-center justify-between text-body-sm text-on-surface-variant tabular-nums">
                <span>
                  Subtotal ({quantity} × {formatInr(event.priceInr)})
                </span>
                <span>{formatInr(subtotalInr)}</span>
              </div>
              {discountInr > 0 && appliedPromoCode && (
                <div className="flex items-center justify-between text-body-sm text-on-success-container tabular-nums">
                  <span>
                    Promo (<span className="font-mono">{appliedPromoCode}</span>
                    )
                  </span>
                  <span>-{formatInr(discountInr)}</span>
                </div>
              )}
              <div className="pt-2.5 border-t border-outline flex items-center justify-between">
                <span className="font-body text-body-sm font-semibold text-on-surface">
                  Final Total
                </span>
                <span className="font-title text-title-md-mobile sm:text-title-md text-on-surface tabular-nums">
                  {formatInr(finalTotalInr)}
                </span>
              </div>
            </div>

            {discountInr > 0 && appliedPromoCode && (
              <div className="flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-[8px] bg-secondary-container text-on-secondary-container font-label text-label-sm tabular-nums">
                <Image
                  unoptimized
                  src="/icons/sell.svg"
                  alt=""
                  width={16}
                  height={16}
                />
                <span>
                  You save {formatInr(discountInr)} with {appliedPromoCode}
                </span>
              </div>
            )}
          </>
        )}

        {isSoldOut && (
          <div className="p-3.5 rounded-[8px] bg-secondary-container/70 border border-secondary/20 flex flex-col gap-1">
            <p className="font-body text-body-sm font-semibold text-on-secondary-container">
              Event is at full capacity
            </p>
            <p className="font-label text-label-sm text-on-secondary-container">
              Join the FIFO waitlist. If a confirmed attendee cancels, the next
              person in line is auto-promoted immediately.
            </p>
          </div>
        )}

        {isPastEvent && (
          <AlertBanner variant="error">
            This event has already started or ended. Cannot book a past event.
          </AlertBanner>
        )}

        {checkoutError && (
          <AlertBanner variant="error">{checkoutError}</AlertBanner>
        )}

        {submitStepText && (
          <div
            role="status"
            className="p-3.5 rounded-[8px] bg-primary/5 border border-primary/20 flex items-center gap-3"
          >
            <Image
              unoptimized
              src="/icons/spinner-primary.svg"
              alt=""
              width={16}
              height={16}
              className="animate-spin shrink-0"
            />
            <span className="font-label text-label-sm text-primary">
              {submitStepText}
            </span>
          </div>
        )}

        <Button
          variant={isSoldOut ? "secondary" : "primary"}
          size="lg"
          fullWidth
          disabled={isSubmitting || isPastEvent}
          onClick={onSubmitPrimary}
        >
          {primaryCtaLabel}
        </Button>

        <p className="font-label text-label-sm text-on-surface-variant text-center">
          {isSoldOut
            ? "No charge until auto-promoted · Leave waitlist anytime"
            : "Instant confirmation code · Free cancellation up to 24h before event"}
        </p>
      </section>
    </aside>
  );
}

