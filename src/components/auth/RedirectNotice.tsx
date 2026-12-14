import { AlertBanner } from "@/components/outer-components/AlertBanner";

interface RedirectNoticeProps {
  actionLabel: string;
  redirectPath: string | null;
}

/** Displays redirect context when an unauthenticated user is routed from a protected page. */
export function RedirectNotice({
  actionLabel,
  redirectPath,
}: RedirectNoticeProps) {
  if (!redirectPath) {
    return null;
  }

  return (
    <AlertBanner variant="info" iconSrc="/icons/event-available.svg">
      <p className="font-label text-label-sm text-on-surface">
        {actionLabel}{" "}
        <span className="font-semibold text-primary">{redirectPath}</span>.
      </p>
    </AlertBanner>
  );
}

