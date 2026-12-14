import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

interface TaskFlowHeaderProps {
  backHref: string;
  backLabel: string;
  rightSlot?: ReactNode;
}

/** Sticky 64px task-flow header with back navigation and optional right status slot. */
export function TaskFlowHeader({
  backHref,
  backLabel,
  rightSlot,
}: TaskFlowHeaderProps) {
  return (
    <header className="sticky top-0 z-40 h-16 bg-surface border-b border-outline">
      <div className="max-w-[1280px] mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        <Link
          href={backHref}
          className="inline-flex items-center gap-2 min-h-[44px] pr-3 rounded-[8px] font-body text-body-sm text-on-surface-variant hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <Image
            unoptimized
            src="/icons/arrow-back.svg"
            alt=""
            width={20}
            height={20}
          />
          <span>{backLabel}</span>
        </Link>
        {rightSlot}
      </div>
    </header>
  );
}

