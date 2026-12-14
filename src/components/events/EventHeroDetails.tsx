import Image from "next/image";
import { Badge } from "@/components/outer-components";
import type { EventAvailabilityDisplay, EventDetail } from "@/types/events";

interface EventHeroDetailsProps {
  event: EventDetail;
  availableSeats: number;
  availability: EventAvailabilityDisplay;
}

/** Pure presentational left column displaying event cover, metadata, description, and organizer. */
export function EventHeroDetails({
  event,
  availableSeats,
  availability,
}: EventHeroDetailsProps) {
  const booked = Math.max(0, event.totalCapacity - availableSeats);
  const capacityText =
    availableSeats === 0
      ? `${event.totalCapacity} / ${event.totalCapacity} booked (Waitlist open)`
      : `${booked} / ${event.totalCapacity} booked (${availableSeats} left)`;

  return (
    <article className="lg:col-span-8 flex flex-col gap-6">
      <div className="relative aspect-video w-full rounded-md overflow-hidden border border-outline bg-surface">
        <Image
          unoptimized
          src={event.imageSrc}
          alt={event.imageAlt}
          fill
          className="object-cover"
        />
      </div>

      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-surface border border-outline text-on-surface-variant font-label text-label-sm uppercase tracking-wide">
            {event.category}
          </span>
          <Badge role="status" variant={availability.badgeVariant} uppercase>
            {availability.badgeText}
          </Badge>
        </div>

        <h1 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-on-surface text-balance">
          {event.title}
        </h1>
      </div>

      <div className="bg-surface border border-outline rounded-md p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="flex items-start gap-3">
          <Image
            unoptimized
            src="/icons/calendar.svg"
            alt=""
            width={20}
            height={20}
            className="shrink-0 mt-0.5"
          />
          <div className="flex flex-col">
            <span className="font-label text-label-sm text-on-surface-variant">
              Date &amp; Time
            </span>
            <span className="font-body text-body-sm text-on-surface tabular-nums">
              {event.dateLabel}
            </span>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Image
            unoptimized
            src="/icons/location.svg"
            alt=""
            width={20}
            height={20}
            className="shrink-0 mt-0.5"
          />
          <div className="flex flex-col">
            <span className="font-label text-label-sm text-on-surface-variant">
              Venue
            </span>
            <span className="font-body text-body-sm text-on-surface">
              {event.venue}, {event.city}
            </span>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Image
            unoptimized
            src="/icons/group.svg"
            alt=""
            width={20}
            height={20}
            className="shrink-0 mt-0.5"
          />
          <div className="flex flex-col">
            <span className="font-label text-label-sm text-on-surface-variant">
              Live Capacity
            </span>
            <span
              className={`font-body text-body-sm tabular-nums ${
                availability.isSoldOut || availability.isUrgent
                  ? "text-on-secondary-container"
                  : "text-on-surface"
              }`}
            >
              {capacityText}
            </span>
          </div>
        </div>
      </div>

      <section
        aria-labelledby="about-heading"
        className="bg-surface border border-outline rounded-md p-6 flex flex-col gap-3"
      >
        <h2
          id="about-heading"
          className="font-headline text-headline-md-mobile sm:text-headline-md text-on-surface"
        >
          About this event
        </h2>
        {event.descriptionParagraphs.map((paragraph, index) => (
          <p
            key={index}
            className="font-body text-body-md text-on-surface-variant text-pretty max-w-prose"
          >
            {paragraph}
          </p>
        ))}
      </section>

      <section
        aria-label="Event Organizer"
        className="bg-surface border border-outline rounded-md p-5 flex items-center justify-between gap-4"
      >
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-full bg-primary/10 text-primary flex items-center justify-center font-headline text-title-md shrink-0">
            {event.organizerInitials}
          </div>
          <div className="flex flex-col">
            <span className="font-label text-label-sm text-on-surface-variant">
              Hosted by
            </span>
            <span className="font-title text-title-md-mobile sm:text-title-md text-on-surface">
              {event.organizerName}
            </span>
          </div>
        </div>
        {event.isVerifiedOrganizer && (
          <Badge variant="success" iconSrc="/icons/verified.svg">
            Verified Host
          </Badge>
        )}
      </section>
    </article>
  );
}

