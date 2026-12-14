import Image from "next/image";
import { Modal } from "@/components/outer-components";

interface QrTicketModalProps {
  ticketCode: string | null;
  onClose: () => void;
}

/** Modal showing a venue-scannable QR pass and monospace ticket code. */
export function QrTicketModal({ ticketCode, onClose }: QrTicketModalProps) {
  return (
    <Modal
      isOpen={ticketCode !== null}
      onClose={onClose}
      titleId="qr-modal-title"
      maxWidth="sm"
    >
      <div className="w-full flex items-center justify-between">
        <h2
          id="qr-modal-title"
          className="font-title text-title-md-mobile sm:text-title-md text-on-surface"
        >
          Venue Entry Pass
        </h2>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close ticket pass"
          className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-[8px] text-on-surface-variant hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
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

      <div className="p-4 bg-background border border-outline rounded-md flex flex-col items-center gap-3 w-full text-center">
        <Image
          unoptimized
          src="/icons/qr-sample.svg"
          alt="Ticket QR Code"
          width={144}
          height={144}
        />
        <p className="font-mono text-headline-md text-on-surface tracking-wider select-all">
          {ticketCode}
        </p>
      </div>

      <p className="font-label text-label-sm text-on-surface-variant text-center">
        Present this code to the organizer at the venue gate.
      </p>
    </Modal>
  );
}

