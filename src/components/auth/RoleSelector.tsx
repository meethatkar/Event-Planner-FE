import type { UserRole } from "@/types/auth";

interface RoleOption {
  value: UserRole;
  title: string;
  description: string;
}

const ROLE_OPTIONS: readonly RoleOption[] = [
  {
    value: "ATTENDEE",
    title: "Attendee",
    description: "Book & join waitlists",
  },
  {
    value: "ORGANIZER",
    title: "Organizer",
    description: "Host & manage events",
  },
];

interface RoleSelectorProps {
  selectedRole: UserRole;
  onSelectRole: (role: UserRole) => void;
  error?: string;
}

/** Pure presentational segmented radiogroup for choosing Attendee or Organizer role. */
export function RoleSelector({
  selectedRole,
  onSelectRole,
  error,
}: RoleSelectorProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <span id="role-label" className="font-body text-body-sm text-on-surface">
        I want to
      </span>
      <div
        role="radiogroup"
        aria-labelledby="role-label"
        className="grid grid-cols-1 sm:grid-cols-2 gap-2"
      >
        {ROLE_OPTIONS.map((option) => {
          const isSelected = selectedRole === option.value;
          const containerClasses = isSelected
            ? "border-2 border-primary bg-primary/5"
            : "border border-outline bg-surface hover:bg-background";
          const titleColorClass = isSelected
            ? "text-primary"
            : "text-on-surface";

          return (
            <button
              key={option.value}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => onSelectRole(option.value)}
              className={`flex flex-col items-start text-left min-h-[44px] p-3 rounded-[8px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-[100ms] ease-state-change ${containerClasses}`}
            >
              <span
                className={`font-body text-body-sm font-semibold ${titleColorClass}`}
              >
                {option.title}
              </span>
              <span className="font-label text-label-sm text-on-surface-variant mt-0.5">
                {option.description}
              </span>
            </button>
          );
        })}
      </div>
      {error && (
        <span role="alert" className="font-label text-label-sm text-error">
          {error}
        </span>
      )}
    </div>
  );
}

