import { Button, Modal } from "@/components/outer-components";
import type { OrganizerEventRow } from "@/types/organizer";

interface CancelEventModalProps {
  event: OrganizerEventRow | null;
  isSubmitting: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

/** Confirmation dialog for cancelling a published event. */
export function CancelEventModal({
  event,
  isSubmitting,
  onClose,
  onConfirm,
}: CancelEventModalProps) {
  return (
    <Modal
      isOpen={event !== null}
      onClose={onClose}
      titleId="cancel-event-title"
      maxWidth="md"
    >
      <h2
        id="cancel-event-title"
        className="font-title text-title-md text-on-surface"
      >
        Cancel this event?
      </h2>
      <p className="font-body text-body-sm text-on-surface-variant">
        Cancelling &ldquo;{event?.title}&rdquo; is permanent and notifies all
        confirmed attendees and waitlisted users.
      </p>
      <div className="flex justify-end gap-2">
        <Button
          variant="outline"
          size="md"
          disabled={isSubmitting}
          onClick={onClose}
          className="font-medium"
        >
          Keep Event
        </Button>
        <Button
          variant="danger"
          size="md"
          isLoading={isSubmitting}
          loadingLabel="Cancelling..."
          onClick={onConfirm}
        >
          Cancel Event
        </Button>
      </div>
    </Modal>
  );
}

