import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthFooterLink } from "@/components/auth/AuthFooterLink";
import { RegisterForm } from "@/components/auth/RegisterForm";
import { AuthCardShell } from "@/components/outer-components/AuthCardShell";
import { extractSafeRedirectParam } from "@/types/auth";

export const metadata: Metadata = {
  title: "Create Account — QueuePass",
  description:
    "Create a QueuePass account to book events in seconds or host capacity-managed experiences.",
};

interface RegisterPageProps {
  searchParams: Promise<{ redirect?: string | string[] }>;
}

function renderRegisterShell(redirectPath: string | null) {
  return (
    <AuthCardShell
      headingId="register-heading"
      title="Create your account"
      subtitle="Book events in seconds or host capacity-managed experiences."
      footer={
        <AuthFooterLink
          promptText="Already have an account?"
          linkText="Sign in"
          href="/login"
          redirectPath={redirectPath}
        />
      }
    >
      <RegisterForm redirectPath={redirectPath} />
    </AuthCardShell>
  );
}

async function RegisterContent({ searchParams }: RegisterPageProps) {
  const params = await searchParams;
  return renderRegisterShell(extractSafeRedirectParam(params.redirect));
}

export default function RegisterPage({ searchParams }: RegisterPageProps) {
  return (
    <Suspense fallback={renderRegisterShell(null)}>
      <RegisterContent searchParams={searchParams} />
    </Suspense>
  );
}
