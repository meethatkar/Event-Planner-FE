import {
  FilterChip,
  SearchInput,
  SelectField,
  type SelectOption,
} from "@/components/outer-components";
import {
  EVENT_CATEGORY_FILTERS,
  EVENT_CITIES,
  type EventCategoryFilter,
  type EventSearchParams,
  type EventSortOption,
} from "@/types/events";

interface EventFiltersBarProps {
  filters: EventSearchParams;
  onQueryChange: (query: string) => void;
  onClearSearch: () => void;
  onSelectCategory: (category: EventCategoryFilter) => void;
  onSelectCity: (city: string) => void;
  onToggleOpenOnly: () => void;
  onSelectSort: (sort: EventSortOption) => void;
}

const CITY_OPTIONS: readonly SelectOption[] = EVENT_CITIES.map((city) => ({
  value: city,
  label: city === "All" ? "All Cities" : city,
}));

const SORT_OPTIONS: readonly SelectOption[] = [
  { value: "eventDate", label: "Sort: Soonest" },
  { value: "ticketPrice", label: "Sort: Price Low–High" },
];

/** Pure presentational search bar, category chips, city/sort selects, and open-only toggle. */
export function EventFiltersBar({
  filters,
  onQueryChange,
  onClearSearch,
  onSelectCategory,
  onSelectCity,
  onToggleOpenOnly,
  onSelectSort,
}: EventFiltersBarProps) {
  const openOnlyBtnClasses = filters.openOnly
    ? "border-primary bg-primary/5 text-primary font-semibold"
    : "border-outline bg-surface text-on-surface-variant hover:text-on-surface hover:bg-background";
  const openOnlyDotClass = filters.openOnly ? "bg-success" : "bg-outline";

  return (
    <>
      <SearchInput
        id="search-input"
        value={filters.query}
        placeholder="Search events, venues, or cities (e.g. React, Bengaluru, Acoustic)..."
        ariaLabel="Search events by title, city, or venue"
        onChange={onQueryChange}
        onClear={onClearSearch}
      />

      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
        <div
          role="group"
          aria-label="Filter by category"
          className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0"
        >
          {EVENT_CATEGORY_FILTERS.map((category) => (
            <FilterChip
              key={category}
              label={category}
              isActive={filters.category === category}
              onClick={() => onSelectCategory(category)}
            />
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <SelectField
            id="city-filter"
            label="Filter by city"
            value={filters.city}
            options={CITY_OPTIONS}
            onChange={onSelectCity}
          />

          <button
            type="button"
            aria-pressed={filters.openOnly}
            onClick={onToggleOpenOnly}
            className={`inline-flex items-center gap-2 min-h-[44px] px-3.5 rounded-[8px] border font-body text-body-sm transition-colors duration-[100ms] ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${openOnlyBtnClasses}`}
          >
            <span
              aria-hidden="true"
              className={`w-2 h-2 rounded-full ${openOnlyDotClass}`}
            />
            <span>Open Only</span>
          </button>

          <SelectField
            id="sort-select"
            label="Sort events"
            value={filters.sort}
            options={SORT_OPTIONS}
            onChange={(value) => onSelectSort(value as EventSortOption)}
          />
        </div>
      </div>
    </>
  );
}

