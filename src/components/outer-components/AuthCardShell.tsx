import type { ReactNode } from "react";
import { BrandMark } from "@/components/outer-components/BrandMark";

interface AuthCardShellProps {
  headingId: string;
  title: string;
  subtitle: string;
  children: ReactNode;
  footer: ReactNode;
}

/** Centered layout shell shared by authentication routes. */
export function AuthCardShell({
  headingId,
  title,
  subtitle,
  children,
  footer,
}: AuthCardShellProps) {
  return (
    <main className="min-h-screen w-full flex flex-col items-center justify-center px-4 py-8">
      <div className="w-full max-w-[420px] flex flex-col items-center gap-6">
        <BrandMark />
        <section
          aria-labelledby={headingId}
          className="w-full bg-surface border border-outline rounded-md p-6 sm:p-8 flex flex-col gap-6"
        >
          <header className="flex flex-col gap-1.5">
            <h1
              id={headingId}
              className="font-headline text-headline-md-mobile sm:text-headline-md text-on-surface text-balance"
            >
              {title}
            </h1>
            <p className="font-body text-body-sm text-on-surface-variant text-pretty">
              {subtitle}
            </p>
          </header>
          {children}
        </section>
        {footer}
      </div>
    </main>
  );
}

