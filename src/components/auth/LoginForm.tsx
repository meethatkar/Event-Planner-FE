"use client";

import { AlertBanner } from "@/components/outer-components/AlertBanner";
import { Button } from "@/components/outer-components/Button";
import { InputField } from "@/components/outer-components/InputField";
import { PasswordField } from "@/components/outer-components/PasswordField";
import { RedirectNotice } from "@/components/auth/RedirectNotice";
import { useLoginForm } from "@/hooks/useLoginForm";

interface LoginFormProps {
  redirectPath: string | null;
}

/** Client boundary for sign-in form state and submission. */
export function LoginForm({ redirectPath }: LoginFormProps) {
  const form = useLoginForm(redirectPath);

  return (
    <>
      <RedirectNotice
        actionLabel="Sign in to continue to"
        redirectPath={redirectPath}
      />

      <form onSubmit={form.submit} noValidate className="flex flex-col gap-4">
        <InputField
          id="login-email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          required
          label="Email address"
          placeholder="priya.nair@example.com"
          value={form.email}
          onChange={(event) => form.updateEmail(event.target.value)}
          onBlur={form.trimEmail}
          error={form.fieldErrors.email}
        />

        <PasswordField
          id="login-password"
          name="password"
          autoComplete="current-password"
          required
          label="Password"
          placeholder="Enter your password"
          value={form.password}
          onChange={(event) => form.updatePassword(event.target.value)}
          error={form.fieldErrors.password}
        />

        {form.formError && (
          <AlertBanner variant="error">{form.formError}</AlertBanner>
        )}

        {form.statusMessage && (
          <AlertBanner variant="success">{form.statusMessage}</AlertBanner>
        )}

        <Button
          type="submit"
          variant="primary"
          fullWidth
          isLoading={form.isSubmitting}
          loadingLabel="Signing in..."
        >
          Sign In
        </Button>
      </form>
    </>
  );
}

