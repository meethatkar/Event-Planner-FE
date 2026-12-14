"use client";

import Link from "next/link";
import { EventCard } from "@/components/events";
import {
  AlertBanner,
  Button,
  EmptyState,
  InputField,
  SelectField,
  TaskFlowHeader,
  TextAreaField,
  type SelectOption,
} from "@/components/outer-components";
import { useCreateEventForm } from "@/hooks/useCreateEventForm";
import { EVENT_CATEGORY_FILTERS } from "@/types/events";
import { EVENT_COVER_PRESETS } from "@/types/organizer";

const CATEGORY_OPTIONS: readonly SelectOption[] = EVENT_CATEGORY_FILTERS.filter(
  (c) => c !== "All",
).map((category) => ({ value: category, label: category }));

/** Client boundary for creating and publishing a new event with live card preview. */
export function CreateEventFormView() {
  const form = useCreateEventForm();
  const showRoleGuard =
    form.isHydrated && form.isAuthenticated && !form.isOrganizerRole;

  return (
    <div className="min-h-screen flex flex-col">
      <TaskFlowHeader
        backHref="/organizer"
        backLabel="Back to Organizer Console"
        rightSlot={
          <span className="font-label text-label-sm text-on-surface-variant">
            New Event Draft
          </span>
        }
      />

      <main className="flex-1 w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-6">
        {showRoleGuard ? (
          <EmptyState
            iconSrc="/icons/warning.svg"
            title="Organizer access required"
            description="Only Organizer accounts can create and publish new events."
            actionLabel="Switch to Organizer Account"
            actionHref="/login?redirect=/create-event"
          />
        ) : (
          <>
            <header className="flex flex-col gap-1">
              <h1 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-on-surface">
                Create Event
              </h1>
              <p className="font-body text-body-md text-on-surface-variant">
                Configure event details, capacity limits, and ticket pricing in
                three quick steps.
              </p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <form
                onSubmit={form.submit}
                noValidate
                className="lg:col-span-8 flex flex-col gap-6"
              >
                <section className="bg-surface border border-outline rounded-md p-6 flex flex-col gap-4">
                  <h2 className="font-headline text-headline-md-mobile sm:text-headline-md text-on-surface">
                    1. Basics
                  </h2>

                  <InputField
                    id="ev-title"
                    label="Event title *"
                    required
                    placeholder="e.g. React Systems & Concurrency Workshop"
                    value={form.values.title}
                    onChange={(e) => form.updateField("title", e.target.value)}
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <span className="font-body text-body-sm text-on-surface">
                        Category
                      </span>
                      <SelectField
                        id="ev-category"
                        label="Category"
                        value={form.values.category}
                        options={CATEGORY_OPTIONS}
                        onChange={(value) =>
                          form.updateField("category", value)
                        }
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <span className="font-body text-body-sm text-on-surface">
                        Cover image preset
                      </span>
                      <SelectField
                        id="ev-cover"
                        label="Cover image preset"
                        value={form.values.coverImageUrl}
                        options={EVENT_COVER_PRESETS}
                        onChange={(value) =>
                          form.updateField("coverImageUrl", value)
                        }
                      />
                    </div>
                  </div>

                  <TextAreaField
                    id="ev-desc"
                    label="Description"
                    rows={3}
                    placeholder="What attendees will learn, experience, and receive with their ticket..."
                    value={form.values.description}
                    onChange={(e) =>
                      form.updateField("description", e.target.value)
                    }
                  />
                </section>

                <section className="bg-surface border border-outline rounded-md p-6 flex flex-col gap-4">
                  <h2 className="font-headline text-headline-md-mobile sm:text-headline-md text-on-surface">
                    2. Schedule &amp; Venue
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <InputField
                      id="ev-date"
                      label="Start date & time *"
                      type="datetime-local"
                      min={form.minDateTimeLocal}
                      required
                      error={form.dateError ?? undefined}
                      value={form.values.eventDateLocal}
                      onChange={(e) =>
                        form.updateField("eventDateLocal", e.target.value)
                      }
                      className="tabular-nums"
                    />
                    <InputField
                      id="ev-city"
                      label="City *"
                      required
                      placeholder="Bengaluru"
                      value={form.values.city}
                      onChange={(e) => form.updateField("city", e.target.value)}
                    />
                  </div>

                  <InputField
                    id="ev-venue"
                    label="Venue name & address *"
                    required
                    placeholder="Indiranagar 100ft Road Studio"
                    value={form.values.venue}
                    onChange={(e) => form.updateField("venue", e.target.value)}
                  />
                </section>

                <section className="bg-surface border border-outline rounded-md p-6 flex flex-col gap-4">
                  <h2 className="font-headline text-headline-md-mobile sm:text-headline-md text-on-surface">
                    3. Capacity &amp; Pricing
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <InputField
                        id="ev-capacity"
                        label="Total capacity *"
                        type="number"
                        min={1}
                        required
                        value={form.values.totalCapacity}
                        onChange={(e) =>
                          form.updateField("totalCapacity", e.target.value)
                        }
                        className="tabular-nums"
                      />
                      <span className="font-label text-label-sm text-on-surface-variant">
                        Auto-waitlist activates automatically at 0 seats left
                      </span>
                    </div>

                    <InputField
                      id="ev-price"
                      label="Ticket price (₹) *"
                      type="number"
                      min={0}
                      step="0.01"
                      required
                      value={form.values.ticketPrice}
                      onChange={(e) =>
                        form.updateField("ticketPrice", e.target.value)
                      }
                      className="tabular-nums"
                    />
                  </div>
                </section>

                {form.errorMessage && (
                  <AlertBanner variant="error">{form.errorMessage}</AlertBanner>
                )}

                {form.successMessage && (
                  <AlertBanner variant="success">
                    {form.successMessage}
                  </AlertBanner>
                )}

                <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
                  <Link
                    href="/organizer"
                    className="h-12 px-5 inline-flex items-center justify-center rounded-[8px] border border-outline bg-surface text-on-surface hover:bg-background font-body text-body-sm font-medium"
                  >
                    Cancel
                  </Link>
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    isLoading={form.isSubmitting}
                    loadingLabel="Publishing..."
                    className="px-8"
                  >
                    Publish Event
                  </Button>
                </div>
              </form>

              <aside className="lg:col-span-4 lg:sticky lg:top-24 flex flex-col gap-3">
                <span className="font-label text-label-sm uppercase tracking-wide text-on-surface-variant">
                  Live Attendee Card Preview
                </span>
                <div className="pointer-events-none">
                  <EventCard event={form.previewEvent} />
                </div>
              </aside>
            </div>
          </>
        )}
      </main>
    </div>
  );
}

