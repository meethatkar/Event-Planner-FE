import type { OrganizerTab } from "@/types/organizer";

interface OrganizerTabsProps {
  activeTab: OrganizerTab;
  onSelectTab: (tab: OrganizerTab) => void;
}

const ORGANIZER_TABS: readonly { id: OrganizerTab; label: string }[] = [
  { id: "events", label: "My Events" },
  { id: "attendees", label: "Attendees & Check-In" },
  { id: "promos", label: "Promo Codes" },
];

/** Pure presentational workspace tab bar for Organizer Console. */
export function OrganizerTabs({ activeTab, onSelectTab }: OrganizerTabsProps) {
  return (
    <div
      role="tablist"
      aria-label="Organizer workspace sections"
      className="flex items-center gap-2 border-b border-outline overflow-x-auto"
    >
      {ORGANIZER_TABS.map((tab) => {
        const isActive = activeTab === tab.id;
        const tabClasses = isActive
          ? "border-primary text-primary font-semibold"
          : "border-transparent text-on-surface-variant hover:text-on-surface";

        return (
          <button
            key={tab.id}
            id={`tab-${tab.id}`}
            role="tab"
            type="button"
            aria-selected={isActive}
            aria-controls={`panel-${tab.id}`}
            onClick={() => onSelectTab(tab.id)}
            className={`shrink-0 inline-flex items-center gap-2 min-h-[44px] px-4 border-b-2 font-body text-body-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${tabClasses}`}
          >
            <span>{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}

