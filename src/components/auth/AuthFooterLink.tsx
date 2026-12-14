import Link from "next/link";

interface AuthFooterLinkProps {
  promptText: string;
  linkText: string;
  href: string;
  redirectPath: string | null;
}

/** Bottom auth switch link preserving safe redirect targets across /login and /register. */
export function AuthFooterLink({
  promptText,
  linkText,
  href,
  redirectPath,
}: AuthFooterLinkProps) {
  const targetHref = redirectPath
    ? `${href}?redirect=${encodeURIComponent(redirectPath)}`
    : href;

  return (
    <p className="font-body text-body-sm text-on-surface-variant text-center">
      {promptText}{" "}
      <Link
        href={targetHref}
        className="font-semibold text-primary hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-[6px] px-1 py-1"
      >
        {linkText}
      </Link>
    </p>
  );
}

