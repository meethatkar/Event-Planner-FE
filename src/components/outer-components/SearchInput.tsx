import Image from "next/image";

interface SearchInputProps {
  id: string;
  value: string;
  placeholder: string;
  ariaLabel: string;
  onChange: (value: string) => void;
  onClear: () => void;
}

/** Pure presentational search input with left search icon and clear button. */
export function SearchInput({
  id,
  value,
  placeholder,
  ariaLabel,
  onChange,
  onClear,
}: SearchInputProps) {
  return (
    <div className="relative flex items-center">
      <Image
        unoptimized
        src="/icons/search.svg"
        alt=""
        width={20}
        height={20}
        className="absolute left-3.5 pointer-events-none"
      />
      <input
        id={id}
        type="search"
        value={value}
        placeholder={placeholder}
        aria-label={ariaLabel}
        onChange={(event) => onChange(event.target.value)}
        className="min-h-[48px] w-full rounded-md border border-outline bg-surface pl-11 pr-11 text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
      />
      {value.length > 0 && (
        <button
          type="button"
          onClick={onClear}
          aria-label="Clear search"
          className="absolute right-1 inline-flex items-center justify-center min-h-[44px] min-w-[44px] text-on-surface-variant hover:text-on-surface rounded-[8px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <Image
            unoptimized
            src="/icons/close.svg"
            alt=""
            width={18}
            height={18}
          />
        </button>
      )}
    </div>
  );
}

