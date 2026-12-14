import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/outer-components/Button";

interface EmptyStateProps {
  iconSrc: string;
  title: string;
  description: string;
  actionLabel: string;
  actionHref?: string;
  onAction?: () => void;
}

/** Pure presentational empty state panel supporting either link navigation or callback action. */
export function EmptyState({
  iconSrc,
  title,
  description,
  actionLabel,
  actionHref,
  onAction,
}: EmptyStateProps) {
  return (
    <section className="bg-surface border border-outline rounded-md p-10 flex flex-col items-center text-center gap-4">
      <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-background text-on-surface-variant">
        <Image unoptimized src={iconSrc} alt="" width={24} height={24} />
      </span>
      <div className="flex flex-col gap-1 max-w-md">
        <h2 className="font-headline text-headline-md-mobile sm:text-headline-md text-on-surface">
          {title}
        </h2>
        <p className="font-body text-body-sm text-on-surface-variant">
          {description}
        </p>
      </div>
      {onAction ? (
        <Button variant="primary" size="md" onClick={onAction} className="px-5">
          {actionLabel}
        </Button>
      ) : actionHref ? (
        <Link
          href={actionHref}
          className="min-h-[44px] px-5 rounded-[8px] bg-primary hover:bg-primary-hover text-on-primary font-body text-body-sm font-semibold inline-flex items-center justify-center transition-colors duration-[100ms] ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          {actionLabel}
        </Link>
      ) : null}
    </section>
  );
}
