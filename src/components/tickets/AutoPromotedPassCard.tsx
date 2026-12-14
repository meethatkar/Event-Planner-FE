import Image from "next/image";
import Link from "next/link";
import { Badge, Button } from "@/components/outer-components";
import { PassQrBlock } from "@/components/tickets/PassQrBlock";
import { formatInr } from "@/types/dashboard";
import type { TicketPassDetails } from "@/types/tickets";

interface AutoPromotedPassCardProps {
  pass: TicketPassDetails;
  titleId?: string;
  onClose?: () => void;
}

/** Shared auto-promoted event pass card used on /show-pass and inside dashboard modals. */
export function AutoPromotedPassCard({
  pass,
  titleId,
  onClose,
}: AutoPromotedPassCardProps) {
  const seatLabel =
    pass.ticketCount === 1 ? "1 Seat" : `${pass.ticketCount} Seats`;

  return (
    <article className="w-full max-w-md bg-surface border border-outline rounded-lg overflow-hidden mx-auto">
      <div className="relative aspect-video bg-background">
        <Image
          unoptimized
          src={pass.bannerImageSrc}
          alt={pass.eventName}
          fill
          className="object-cover"
        />
        <span className="absolute top-3 right-3">
          <Badge
            variant={pass.status === "CANCELLED" ? "error" : "success"}
            uppercase
          >
            {pass.status === "PROMOTED" ? "CONFIRMED" : pass.status}
          </Badge>
        </span>
      </div>

      <div className="p-6 flex flex-col gap-5">
        <div className="flex flex-col gap-1">
          {pass.promotedDateLabel && (
            <span className="font-label text-label-sm uppercase tracking-wide text-on-success-container">
              {pass.promotedDateLabel}
            </span>
          )}
          <h1
            id={titleId}
            className="font-headline text-headline-md-mobile sm:text-headline-md text-on-surface"
          >
            {pass.eventName}
          </h1>
          <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
            {pass.timeRangeLabel}
          </p>
          <p className="font-body text-body-sm text-on-surface-variant">
            {pass.venueLabel}
          </p>
        </div>

        <PassQrBlock
          ticketCode={pass.ticketCode}
          label="Pass Confirmation Code"
          qrSize={152}
        />

        <div className="grid grid-cols-2 gap-3 pt-2 border-t border-outline">
          <div className="flex flex-col">
            <span className="font-label text-label-sm text-on-surface-variant">
              Attendee
            </span>
            <span className="font-body text-body-sm font-semibold text-on-surface">
              {pass.holderName}
            </span>
          </div>
          <div className="flex flex-col text-right">
            <span className="font-label text-label-sm text-on-surface-variant">
              Admits &amp; Paid
            </span>
            <span className="font-body text-body-sm font-semibold text-on-surface tabular-nums">
              {seatLabel} · {formatInr(pass.priceInr)}
            </span>
          </div>
        </div>

        {onClose ? (
          <Button variant="primary" size="lg" fullWidth onClick={onClose}>
            Done
          </Button>
        ) : (
          <Link
            href="/dashboard"
            className="w-full h-12 inline-flex items-center justify-center rounded-[8px] bg-primary hover:bg-primary-hover text-on-primary font-body text-body-md font-semibold transition-colors duration-[100ms] ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            Done
          </Link>
        )}
      </div>
    </article>
  );
}

