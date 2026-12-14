import { Badge, type BadgeVariant } from "@/components/outer-components";
import type { DashboardTab } from "@/types/dashboard";

interface DashboardTabsProps {
  activeTab: DashboardTab;
  bookingsCount: number;
  waitlistsCount: number;
  unreadCount: number;
  onSelectTab: (tab: DashboardTab) => void;
}

interface TabConfig {
  id: DashboardTab;
  label: string;
  badgeVariant: BadgeVariant;
}

const TAB_CONFIGS: readonly TabConfig[] = [
  { id: "bookings", label: "My Bookings", badgeVariant: "primary" },
  { id: "waitlists", label: "My Waitlists", badgeVariant: "secondary" },
  { id: "notifications", label: "Notifications", badgeVariant: "primary-solid" },
];

/** Pure presentational tab bar with count badges for bookings, waitlists, and alerts. */
export function DashboardTabs({
  activeTab,
  bookingsCount,
  waitlistsCount,
  unreadCount,
  onSelectTab,
}: DashboardTabsProps) {
  const countsByTab: Record<DashboardTab, number> = {
    bookings: bookingsCount,
    waitlists: waitlistsCount,
    notifications: unreadCount,
  };

  return (
    <div
      role="tablist"
      aria-label="Attendee dashboard sections"
      className="flex items-center gap-2 border-b border-outline overflow-x-auto"
    >
      {TAB_CONFIGS.map((tab) => {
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
            <Badge variant={tab.badgeVariant} size="sm" tabularNums>
              {countsByTab[tab.id]}
            </Badge>
          </button>
        );
      })}
    </div>
  );
}

