import Image from "next/image";

interface PaginationBarProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

/** Pure presentational server-side pagination bar. */
export function PaginationBar({
  page,
  totalPages,
  onPageChange,
}: PaginationBarProps) {
  const pageNumbers = Array.from({ length: totalPages }, (_, idx) => idx + 1);

  return (
    <nav
      aria-label="Event pagination"
      className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-outline"
    >
      <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
        Page {page} of {totalPages}
      </p>

      <div className="flex items-center gap-2">
        <button
          type="button"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
          className="inline-flex items-center gap-1 min-h-[44px] px-4 rounded-[8px] border border-outline bg-surface text-on-surface disabled:text-on-surface-variant disabled:opacity-40 disabled:cursor-not-allowed hover:bg-background font-body text-body-sm transition-colors duration-[100ms] ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <Image
            unoptimized
            src="/icons/chevron-left.svg"
            alt=""
            width={18}
            height={18}
          />
          <span>Previous</span>
        </button>

        {pageNumbers.map((pageNum) => {
          const isCurrent = pageNum === page;
          const btnClasses = isCurrent
            ? "bg-primary text-on-primary font-semibold"
            : "border border-outline bg-surface text-on-surface hover:bg-background";

          return (
            <button
              key={pageNum}
              type="button"
              aria-current={isCurrent ? "page" : undefined}
              onClick={() => onPageChange(pageNum)}
              className={`inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-[8px] font-body text-body-sm tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${btnClasses}`}
            >
              {pageNum}
            </button>
          );
        })}

        <button
          type="button"
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
          className="inline-flex items-center gap-1 min-h-[44px] px-4 rounded-[8px] border border-outline bg-surface text-on-surface disabled:text-on-surface-variant disabled:opacity-40 disabled:cursor-not-allowed hover:bg-background font-body text-body-sm transition-colors duration-[100ms] ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <span>Next</span>
          <Image
            unoptimized
            src="/icons/chevron-right.svg"
            alt=""
            width={18}
            height={18}
          />
        </button>
      </div>
    </nav>
  );
}

