import Image from "next/image";
import { Button, Modal } from "@/components/outer-components";
import type { BookingItem } from "@/types/dashboard";

interface CancelBookingModalProps {
  booking: BookingItem | null;
  isSubmitting: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

/** Confirmation dialog displaying cancellation cutoff rules and FIFO waitlist impact. */
export function CancelBookingModal({
  booking,
  isSubmitting,
  onClose,
  onConfirm,
}: CancelBookingModalProps) {
  const isPastCutoff = booking?.isPastCancellationCutoff ?? false;

  return (
    <Modal
      isOpen={booking !== null}
      onClose={onClose}
      titleId="cancel-modal-title"
      maxWidth="md"
    >
      <div className="flex items-start gap-3">
        <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-error-container shrink-0">
          <Image
            unoptimized
            src="/icons/warning.svg"
            alt=""
            width={20}
            height={20}
          />
        </span>
        <div className="flex flex-col gap-1">
          <h2
            id="cancel-modal-title"
            className="font-title text-title-md-mobile sm:text-title-md text-on-surface"
          >
            Cancel this booking?
          </h2>
          <p className="font-body text-body-sm font-semibold text-on-surface">
            {booking?.eventName}
          </p>
        </div>
      </div>

      <div className="bg-background border border-outline rounded-[8px] p-3.5 flex flex-col gap-2 text-body-sm text-on-surface-variant">
        <p className="tabular-nums">
          Cancellation cutoff: {booking?.cancellationCutoffLabel}.
        </p>
        <p>
          <span className="font-semibold text-on-surface">
            This action is permanent.
          </span>{" "}
          Your freed seat(s) will immediately promote the next attendee on the
          FIFO waitlist.
        </p>
      </div>

      <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5 pt-2">
        <Button
          variant="outline"
          size="md"
          disabled={isSubmitting}
          onClick={onClose}
          className="font-medium"
        >
          Keep My Ticket
        </Button>
        <Button
          variant="danger"
          size="md"
          disabled={isPastCutoff}
          isLoading={isSubmitting}
          loadingLabel="Cancelling..."
          onClick={onConfirm}
        >
          {isPastCutoff ? "Cutoff Passed" : "Confirm Cancellation"}
        </Button>
      </div>
    </Modal>
  );
}

