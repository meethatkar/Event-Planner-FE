import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/outer-components";
import { formatInr } from "@/types/dashboard";
import {
  getEventAvailabilityDisplay,
  type EventSummary,
} from "@/types/events";

interface EventCardProps {
  event: EventSummary;
}

/** Pure presentational discovery card with cover, scarcity badge, and occupancy bar. */
export function EventCard({ event }: EventCardProps) {
  const availability = getEventAvailabilityDisplay(event);
  const isHighlighted = availability.isSoldOut || availability.isUrgent;
  const seatLabelClass = isHighlighted
    ? "text-on-secondary-container"
    : "text-on-surface-variant";
  const trackClass = isHighlighted ? "bg-secondary-container" : "bg-outline";
  const fillClass = isHighlighted ? "bg-secondary" : "bg-primary";

  return (
    <Link
      href={`/events/${event.id}`}
      className="group h-full flex flex-col bg-surface border border-outline rounded-md overflow-hidden hover:border-primary/50 transition-colors duration-[100ms] ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      <div className="relative aspect-video bg-background overflow-hidden">
        <Image
          unoptimized
          src={event.imageSrc}
          alt={event.imageAlt}
          fill
          className="object-cover"
        />
        <span className="absolute top-3 right-3">
          <Badge role="status" variant={availability.badgeVariant} uppercase>
            {availability.badgeText}
          </Badge>
        </span>
      </div>

      <div className="p-4 flex-1 flex flex-col justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <p className="font-body text-body-sm text-primary tabular-nums">
            {event.dateLabel}
          </p>
          <h2 className="font-title text-title-md-mobile sm:text-title-md text-on-surface group-hover:text-primary transition-colors duration-[100ms] ease-state-change">
            {event.title}
          </h2>
          <p className="font-body text-body-sm text-on-surface-variant">
            {event.city} · {event.venue}
          </p>
        </div>

        <div className="flex flex-col gap-2 pt-2 border-t border-outline">
          <div className="flex items-center justify-between gap-2">
            <span className="font-title text-title-md-mobile sm:text-title-md text-on-surface tabular-nums">
              {formatInr(event.priceInr)}
            </span>
            <span
              className={`font-label text-label-sm ${seatLabelClass} tabular-nums`}
            >
              {availability.seatLabel}
            </span>
          </div>
          <div
            className={`w-full h-1.5 rounded-full ${trackClass} overflow-hidden`}
          >
            <div
              className={`h-full rounded-full ${fillClass}`}
              style={{ width: `${availability.occupancyPct}%` }}
            />
          </div>
        </div>
      </div>
    </Link>
  );
}

