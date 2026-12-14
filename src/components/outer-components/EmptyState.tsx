import Image from "next/image";
import Link from "next/link";

interface EmptyStateProps {
  iconSrc: string;
  title: string;
  description: string;
  actionLabel: string;
  actionHref: string;
}

/** Pure presentational empty state panel with icon, message, and primary CTA link. */
export function EmptyState({
  iconSrc,
  title,
  description,
  actionLabel,
  actionHref,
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
      <Link
        href={actionHref}
        className="min-h-[44px] px-5 rounded-[8px] bg-primary hover:bg-primary-hover text-on-primary font-body text-body-sm font-semibold inline-flex items-center justify-center transition-colors duration-[100ms] ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
      >
        {actionLabel}
      </Link>
    </section>
  );
}

