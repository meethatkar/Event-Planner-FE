import { Modal } from "@/components/outer-components";
import { CancelBookingFormCard } from "@/components/tickets";
import type { TicketPassDetails } from "@/types/tickets";

interface CancelBookingModalProps {
  booking: TicketPassDetails | null;
  onClose: () => void;
  onCancelled: (bookingId: string) => void;
}

/** Pop-up modal embedding the full cancellation reason form and cutoff summary. */
export function CancelBookingModal({
  booking,
  onClose,
  onCancelled,
}: CancelBookingModalProps) {
  return (
    <Modal
      isOpen={booking !== null}
      onClose={onClose}
      titleId="cancel-modal-title"
      maxWidth="lg"
      bare
    >
      {booking && (
        <CancelBookingFormCard
          booking={booking}
          titleId="cancel-modal-title"
          onClose={onClose}
          onCancelled={onCancelled}
        />
      )}
    </Modal>
  );
}
