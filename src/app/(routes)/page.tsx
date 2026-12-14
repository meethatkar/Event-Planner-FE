import Link from "next/link";
import { BrandMark } from "@/components/outer-components/BrandMark";

export default function HomePage() {
  return (
    <main className="flex-1 w-full flex flex-col items-center justify-center px-gutter-md py-gutter-xl">
      <div className="w-full max-w-md flex flex-col items-center gap-gutter-lg">
        <BrandMark />
        <section
          aria-labelledby="workspace-heading"
          className="w-full bg-surface border border-outline rounded-md p-gutter-lg sm:p-gutter-xl flex flex-col gap-gutter-md text-center"
        >
          <div className="flex flex-col gap-gutter-sm">
            <h1
              id="workspace-heading"
              className="font-headline text-headline-md-mobile sm:text-headline-md text-on-surface"
            >
              Event Ticketing &amp; Auto-Waitlist
            </h1>
            <p className="font-body text-body-sm text-on-surface-variant">
              Sign in or create an account to book events or manage capacity.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-gutter-sm">
            <Link
              href="/login"
              className="h-12 flex-1 inline-flex items-center justify-center rounded-[8px] bg-primary hover:bg-primary-hover text-on-primary font-body text-body-md font-semibold transition-colors duration-[100ms] ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              Sign In
            </Link>
            <Link
              href="/register"
              className="h-12 flex-1 inline-flex items-center justify-center rounded-[8px] border border-outline bg-surface hover:bg-background text-on-surface font-body text-body-md font-semibold transition-colors duration-[100ms] ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              Create Account
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
