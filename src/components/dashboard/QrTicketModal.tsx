import { Modal } from "@/components/outer-components";
import {
  AutoPromotedPassCard,
  TicketQrCard,
} from "@/components/tickets";
import type { TicketPassDetails } from "@/types/tickets";

interface QrTicketModalProps {
  pass: TicketPassDetails | null;
  onClose: () => void;
  onRequestCancel: () => void;
}

/** Modal displaying the synced auto-promoted pass or venue QR ticket card. */
export function QrTicketModal({
  pass,
  onClose,
  onRequestCancel,
}: QrTicketModalProps) {
  return (
    <Modal
      isOpen={pass !== null}
      onClose={onClose}
      titleId="pass-modal-title"
      maxWidth="md"
      bare
    >
      {pass &&
        (pass.isAutoPromoted ? (
          <AutoPromotedPassCard
            pass={pass}
            titleId="pass-modal-title"
            onClose={onClose}
          />
        ) : (
          <TicketQrCard
            pass={pass}
            titleId="pass-modal-title"
            showInlineStatus
            onRequestCancel={onRequestCancel}
            onClose={onClose}
          />
        ))}
    </Modal>
  );
}
