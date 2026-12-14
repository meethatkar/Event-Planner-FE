import Image from "next/image";
import {
  Badge,
  Button,
  SelectField,
  type SelectOption,
} from "@/components/outer-components";
import type { OrganizerEventRow, OrganizerPromoRow } from "@/types/organizer";

interface OrganizerPromosPanelProps {
  events: OrganizerEventRow[];
  selectedEventId: string;
  promos: OrganizerPromoRow[];
  isLoading: boolean;
  onSelectEvent: (eventId: string) => void;
  onOpenCreatePromo: () => void;
}

/** Promo codes management table with event selector and New Promo Code trigger. */
export function OrganizerPromosPanel({
  events,
  selectedEventId,
  promos,
  isLoading,
  onSelectEvent,
  onOpenCreatePromo,
}: OrganizerPromosPanelProps) {
  const eventOptions: SelectOption[] = events.map((ev) => ({
    value: ev.id,
    label: ev.title,
  }));

  return (
    <section
      id="panel-promos"
      role="tabpanel"
      aria-labelledby="tab-promos"
      className="flex flex-col gap-4"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          {eventOptions.length > 0 && (
            <SelectField
              id="promo-event-select"
              label="Select event for promo codes"
              value={selectedEventId}
              options={eventOptions}
              onChange={onSelectEvent}
            />
          )}
          <p className="font-body text-body-sm text-on-surface-variant">
            Manage percentage and fixed-amount discount codes.
          </p>
        </div>

        <Button
          variant="primary"
          size="md"
          onClick={onOpenCreatePromo}
          className="self-start sm:self-auto"
        >
          <span className="inline-flex items-center gap-1.5">
            <Image
              unoptimized
              src="/icons/plus-white.svg"
              alt=""
              width={18}
              height={18}
            />
            <span>New Promo Code</span>
          </span>
        </Button>
      </div>

      {isLoading ? (
        <div className="h-44 bg-surface border border-outline rounded-md animate-pulse" />
      ) : promos.length === 0 ? (
        <div className="bg-surface border border-outline rounded-md p-8 text-center font-body text-body-sm text-on-surface-variant">
          No promo codes configured for this event yet.
        </div>
      ) : (
        <div className="bg-surface border border-outline rounded-md overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-outline bg-background">
                <th
                  scope="col"
                  className="py-3.5 px-4 font-label text-label-sm uppercase tracking-wide text-on-surface-variant"
                >
                  Code
                </th>
                <th
                  scope="col"
                  className="py-3.5 px-4 font-label text-label-sm uppercase tracking-wide text-on-surface-variant"
                >
                  Discount
                </th>
                <th
                  scope="col"
                  className="py-3.5 px-4 font-label text-label-sm uppercase tracking-wide text-on-surface-variant"
                >
                  Redemptions
                </th>
                <th
                  scope="col"
                  className="py-3.5 px-4 font-label text-label-sm uppercase tracking-wide text-on-surface-variant"
                >
                  Expires
                </th>
                <th
                  scope="col"
                  className="py-3.5 px-4 font-label text-label-sm uppercase tracking-wide text-on-surface-variant"
                >
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline">
              {promos.map((promo) => (
                <tr key={promo.id}>
                  <td className="py-3.5 px-4 font-mono text-body-sm text-on-surface">
                    {promo.code}
                  </td>
                  <td className="py-3.5 px-4 font-body text-body-sm text-on-surface tabular-nums">
                    {promo.discountLabel}
                  </td>
                  <td className="py-3.5 px-4 font-body text-body-sm text-on-surface-variant tabular-nums">
                    {promo.redemptionsLabel}
                  </td>
                  <td className="py-3.5 px-4 font-body text-body-sm text-on-surface-variant tabular-nums">
                    {promo.expiresLabel}
                  </td>
                  <td className="py-3.5 px-4">
                    <Badge
                      variant={promo.isActive ? "success" : "neutral"}
                      uppercase
                    >
                      {promo.isActive ? "ACTIVE" : "EXPIRED"}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

