import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthFooterLink, LoginForm } from "@/components/auth";
import { AuthCardShell } from "@/components/outer-components";
import { extractSafeRedirectParam } from "@/types/auth";

export const metadata: Metadata = {
  title: "Sign In — QueuePass",
  description:
    "Sign in to access your QueuePass tickets, waitlist positions, or organizer console.",
};

interface LoginPageProps {
  searchParams: Promise<{ redirect?: string | string[] }>;
}

function renderLoginShell(redirectPath: string | null) {
  return (
    <AuthCardShell
      headingId="login-heading"
      title="Sign in to your account"
      subtitle="Access your tickets, waitlist positions, or organizer console."
      footer={
        <AuthFooterLink
          promptText="New to QueuePass?"
          linkText="Create account"
          href="/register"
          redirectPath={redirectPath}
        />
      }
    >
      <LoginForm redirectPath={redirectPath} />
    </AuthCardShell>
  );
}

async function LoginContent({ searchParams }: LoginPageProps) {
  const params = await searchParams;
  return renderLoginShell(extractSafeRedirectParam(params.redirect));
}

export default function LoginPage({ searchParams }: LoginPageProps) {
  return (
    <Suspense fallback={renderLoginShell(null)}>
      <LoginContent searchParams={searchParams} />
    </Suspense>
  );
}
