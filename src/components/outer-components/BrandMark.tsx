import Image from "next/image";
import Link from "next/link";

interface BrandMarkProps {
  href?: string;
}

/** Pure presentational QueuePass logo lockup matching the design system. */
export function BrandMark({ href = "/" }: BrandMarkProps) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2.5 min-h-[44px] px-2 rounded-[8px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      <span
        aria-hidden="true"
        className="inline-flex items-center justify-center w-9 h-9 rounded-[8px] bg-primary text-on-primary"
      >
        <Image
          unoptimized
          src="/icons/ticket.svg"
          alt=""
          width={20}
          height={20}
        />
      </span>
      <span className="font-headline text-headline-md-mobile sm:text-headline-md text-on-surface">
        QueuePass
      </span>
    </Link>
  );
}

