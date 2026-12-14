import Image from "next/image";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "danger"
  | "danger-outline";

type ButtonSize = "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  loadingLabel?: string;
  fullWidth?: boolean;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-primary hover:bg-primary-hover text-on-primary focus-visible:ring-primary",
  secondary:
    "bg-secondary hover:opacity-95 text-on-secondary focus-visible:ring-secondary",
  outline:
    "border border-outline bg-surface text-on-surface hover:bg-background focus-visible:ring-primary",
  danger:
    "bg-error text-on-error hover:opacity-95 focus-visible:ring-error",
  "danger-outline":
    "border border-error bg-surface text-error hover:bg-error-container focus-visible:ring-error",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  md: "min-h-[44px] px-4 text-body-sm",
  lg: "h-12 px-5 text-body-md",
};

/** Pure presentational button with consistent sizing, focus ring, and loading spinner. */
export function Button({
  variant = "primary",
  size = "lg",
  isLoading = false,
  loadingLabel,
  fullWidth = false,
  disabled,
  type = "button",
  className = "",
  children,
  ...props
}: ButtonProps) {
  const widthClass = fullWidth ? "w-full" : "";

  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      className={`inline-flex items-center justify-center gap-2 rounded-[8px] font-body font-semibold transition-colors duration-[100ms] ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed ${SIZE_CLASSES[size]} ${VARIANT_CLASSES[variant]} ${widthClass} ${className}`.trim()}
      {...props}
    >
      {isLoading && (
        <Image
          unoptimized
          src="/icons/spinner.svg"
          alt=""
          width={20}
          height={20}
          className="animate-spin"
        />
      )}
      <span>{isLoading && loadingLabel ? loadingLabel : children}</span>
    </button>
  );
}
