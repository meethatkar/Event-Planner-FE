import Image from "next/image";

interface PassQrBlockProps {
  ticketCode: string;
  label: string;
  caption?: string;
  qrSize?: number;
  framed?: boolean;
}

/** Reusable high-contrast QR code and monospace confirmation code block. */
export function PassQrBlock({
  ticketCode,
  label,
  caption,
  qrSize = 152,
  framed = false,
}: PassQrBlockProps) {
  const qrImage = (
    <Image
      unoptimized
      src="/icons/qr-sample.svg"
      alt="Scannable Venue QR Code"
      width={qrSize}
      height={qrSize}
    />
  );

  if (framed) {
    return (
      <div className="p-6 bg-background flex flex-col items-center text-center gap-4 border-b border-outline">
        <div className="p-4 bg-surface border border-outline rounded-md">
          {qrImage}
        </div>
        <div className="flex flex-col gap-1">
          <span className="font-label text-label-sm uppercase tracking-wider text-on-surface-variant">
            {label}
          </span>
          <p className="font-mono text-headline-md text-on-surface tracking-wider select-all">
            {ticketCode}
          </p>
          {caption && (
            <p className="font-label text-label-sm text-on-surface-variant">
              {caption}
            </p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-background border border-outline rounded-md p-5 flex flex-col items-center text-center gap-3">
      {qrImage}
      <div className="flex flex-col gap-0.5">
        <span className="font-label text-label-sm uppercase tracking-wider text-on-surface-variant">
          {label}
        </span>
        <p className="font-mono text-headline-md text-on-surface tracking-wider select-all">
          {ticketCode}
        </p>
      </div>
    </div>
  );
}

