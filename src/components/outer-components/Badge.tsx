import Image from "next/image";
import type { ReactNode } from "react";

export type BadgeVariant =
  | "primary"
  | "primary-solid"
  | "secondary"
  | "success"
  | "error"
  | "neutral";

type BadgeSize = "sm" | "md";

interface BadgeProps {
  variant?: BadgeVariant;
  size?: BadgeSize;
  iconSrc?: string;
  uppercase?: boolean;
  tabularNums?: boolean;
  role?: "status";
  children: ReactNode;
}

const BADGE_VARIANTS: Record<BadgeVariant, string> = {
  primary: "bg-primary/10 text-primary",
  "primary-solid": "bg-primary text-on-primary",
  secondary: "bg-secondary-container text-on-secondary-container",
  success: "bg-success-container text-on-success-container",
  error: "bg-error-container text-on-error-container",
  neutral: "bg-background text-on-surface-variant",
};

const BADGE_SIZES: Record<BadgeSize, string> = {
  sm: "min-w-6 h-5 px-1.5",
  md: "px-2.5 py-1",
};

/** Pure presentational status or numeric pill badge. */
export function Badge({
  variant = "neutral",
  size = "md",
  iconSrc,
  uppercase = false,
  tabularNums = false,
  role,
  children,
}: BadgeProps) {
  const caseClass = uppercase ? "uppercase tracking-wide" : "";
  const numClass = tabularNums ? "tabular-nums" : "";

  return (
    <span
      role={role}
      className={`inline-flex items-center justify-center gap-1.5 rounded-full font-label text-label-sm ${BADGE_SIZES[size]} ${BADGE_VARIANTS[variant]} ${caseClass} ${numClass}`.trim()}
    >
      {iconSrc && (
        <Image
          unoptimized
          src={iconSrc}
          alt=""
          width={14}
          height={14}
          className="shrink-0"
        />
      )}
      <span>{children}</span>
    </span>
  );
}

