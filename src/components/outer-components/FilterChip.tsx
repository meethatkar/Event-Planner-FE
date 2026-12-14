interface FilterChipProps {
  label: string;
  isActive: boolean;
  onClick: () => void;
}

/** Pure presentational toggle pill chip for category filters. */
export function FilterChip({ label, isActive, onClick }: FilterChipProps) {
  const chipClasses = isActive
    ? "bg-primary text-on-primary"
    : "bg-surface border border-outline text-on-surface-variant hover:text-on-surface hover:bg-background";

  return (
    <button
      type="button"
      aria-pressed={isActive}
      onClick={onClick}
      className={`shrink-0 min-h-[44px] px-4 rounded-full font-body text-body-sm font-medium transition-colors duration-[100ms] ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${chipClasses}`}
    >
      {label}
    </button>
  );
}

