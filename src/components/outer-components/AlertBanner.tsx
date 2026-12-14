import Image from "next/image";
import type { ReactNode } from "react";

type AlertVariant = "info" | "success" | "error";

interface AlertBannerProps {
  variant: AlertVariant;
  iconSrc?: string;
  children: ReactNode;
}

const BANNER_STYLES: Record<AlertVariant, string> = {
  info: "bg-primary/5 border border-primary/20 text-on-surface",
  success: "bg-success-container text-on-success-container",
  error: "bg-error-container text-on-error-container",
};

/** Pure presentational status/alert banner for form feedback and redirect notices. */
export function AlertBanner({ variant, iconSrc, children }: AlertBannerProps) {
  const role = variant === "error" ? "alert" : "status";

  return (
    <div
      role={role}
      className={`flex items-start gap-2.5 p-3 rounded-[8px] font-body text-body-sm ${BANNER_STYLES[variant]}`}
    >
      {iconSrc && (
        <Image
          unoptimized
          src={iconSrc}
          alt=""
          width={18}
          height={18}
          className="shrink-0 mt-0.5"
        />
      )}
      <div className="min-w-0">{children}</div>
    </div>
  );
}

