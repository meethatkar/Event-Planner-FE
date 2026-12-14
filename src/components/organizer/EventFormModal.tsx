"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import {
  AlertBanner,
  Button,
  InputField,
  Modal,
  SelectField,
  TextAreaField,
  type SelectOption,
} from "@/components/outer-components";
import { useMinFutureDateTimeLocal } from "@/hooks/useMinFutureDateTimeLocal";
import { EVENT_CATEGORY_FILTERS } from "@/types/events";
import {
  formatDateTimeLocalInput,
  type EventFormValues,
  type OrganizerEventRow,
} from "@/types/organizer";

interface EventFormModalProps {
  isOpen: boolean;
  editingEvent: OrganizerEventRow | null;
  isSaving: boolean;
  error: string | null;
  onClose: () => void;
  onSubmit: (values: EventFormValues) => void;
}

const CATEGORY_OPTIONS: readonly SelectOption[] = EVENT_CATEGORY_FILTERS.filter(
  (c) => c !== "All",
).map((category) => ({ value: category, label: category }));

function buildInitialValues(
  editingEvent: OrganizerEventRow | null,
): EventFormValues {
  if (!editingEvent) {
    return {
      title: "",
      description: "",
      category: "Tech",
      coverImageUrl: "/images/events/tech-conf.svg",
      city: "",
      venue: "",
      eventDateLocal: "",
      totalCapacity: "",
      ticketPrice: "",
    };
  }
  return {
    title: editingEvent.title,
    description: editingEvent.description,
    category: editingEvent.category,
    coverImageUrl: editingEvent.coverImageUrl || "/images/events/tech-conf.svg",
    city: editingEvent.city,
    venue: editingEvent.venue,
    eventDateLocal: formatDateTimeLocalInput(editingEvent.eventDateIso),
    totalCapacity: String(editingEvent.totalCapacity),
    ticketPrice: String(editingEvent.ticketPriceInr),
  };
}

function EventFormModalContent({
  editingEvent,
  isSaving,
  error,
  onClose,
  onSubmit,
}: Omit<EventFormModalProps, "isOpen">) {
  const [values, setValues] = useState<EventFormValues>(() =>
    buildInitialValues(editingEvent),
  );
  const minDateTimeLocal = useMinFutureDateTimeLocal();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit(values);
  };

  return (
    <>
      <div className="flex items-center justify-between">
        <h2
          id="event-modal-title"
          className="font-headline text-headline-md-mobile sm:text-headline-md text-on-surface"
        >
          {editingEvent ? "Edit Event" : "Create Event"}
        </h2>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-[8px] text-on-surface-variant hover:bg-background"
        >
          <Image
            unoptimized
            src="/icons/close.svg"
            alt=""
            width={20}
            height={20}
          />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
        <fieldset className="flex flex-col gap-3">
          <legend className="font-label text-label-sm uppercase tracking-wide text-on-surface-variant mb-1">
            1. Basics
          </legend>
          <InputField
            id="event-title"
            label="Event title"
            required
            placeholder="Event Title (e.g. React Conf Mumbai)"
            value={values.title}
            onChange={(e) => setValues({ ...values, title: e.target.value })}
          />
          <SelectField
            id="event-category"
            label="Event category"
            value={values.category}
            options={CATEGORY_OPTIONS}
            onChange={(category) => setValues({ ...values, category })}
          />
          <TextAreaField
            id="event-description"
            label="Description"
            optionalHint="(optional)"
            rows={2}
            placeholder="Key topics, format, and what the ticket includes..."
            value={values.description}
            onChange={(e) =>
              setValues({ ...values, description: e.target.value })
            }
          />
        </fieldset>

        <fieldset className="flex flex-col gap-3">
          <legend className="font-label text-label-sm uppercase tracking-wide text-on-surface-variant mb-1">
            2. Schedule &amp; Venue
          </legend>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <InputField
              id="event-date"
              label="Date & time"
              type="datetime-local"
              min={minDateTimeLocal}
              required
              value={values.eventDateLocal}
              onChange={(e) =>
                setValues({ ...values, eventDateLocal: e.target.value })
              }
            />
            <InputField
              id="event-city"
              label="City"
              required
              placeholder="City (e.g. Mumbai)"
              value={values.city}
              onChange={(e) => setValues({ ...values, city: e.target.value })}
            />
          </div>
          <InputField
            id="event-venue"
            label="Venue name & address"
            required
            placeholder="Venue Name & Address"
            value={values.venue}
            onChange={(e) => setValues({ ...values, venue: e.target.value })}
          />
        </fieldset>

        <fieldset className="flex flex-col gap-3">
          <legend className="font-label text-label-sm uppercase tracking-wide text-on-surface-variant mb-1">
            3. Capacity &amp; Pricing
          </legend>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <InputField
              id="event-capacity"
              label="Total capacity"
              type="number"
              min={1}
              required
              placeholder="Total Capacity (e.g. 100)"
              value={values.totalCapacity}
              onChange={(e) =>
                setValues({ ...values, totalCapacity: e.target.value })
              }
              className="tabular-nums"
            />
            <InputField
              id="event-price"
              label="Ticket price (₹)"
              type="number"
              min={0}
              step="0.01"
              required
              placeholder="Ticket Price ₹ (e.g. 1499.00)"
              value={values.ticketPrice}
              onChange={(e) =>
                setValues({ ...values, ticketPrice: e.target.value })
              }
              className="tabular-nums"
            />
          </div>
        </fieldset>

        {error && <AlertBanner variant="error">{error}</AlertBanner>}

        <div className="flex justify-end gap-2 pt-2">
          <Button
            variant="outline"
            size="md"
            disabled={isSaving}
            onClick={onClose}
            className="font-medium"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            variant="primary"
            size="md"
            isLoading={isSaving}
            loadingLabel="Saving..."
          >
            {editingEvent ? "Save Changes" : "Publish Event"}
          </Button>
        </div>
      </form>
    </>
  );
}

/** Modal for creating or editing a capacity-managed event. */
export function EventFormModal(props: EventFormModalProps) {
  return (
    <Modal
      isOpen={props.isOpen}
      onClose={props.onClose}
      titleId="event-modal-title"
      maxWidth="lg"
    >
      {props.isOpen && (
        <EventFormModalContent
          key={props.editingEvent?.id ?? "new"}
          editingEvent={props.editingEvent}
          isSaving={props.isSaving}
          error={props.error}
          onClose={props.onClose}
          onSubmit={props.onSubmit}
        />
      )}
    </Modal>
  );
}

