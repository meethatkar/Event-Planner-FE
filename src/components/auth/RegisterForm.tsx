"use client";

import { AlertBanner } from "@/components/outer-components/AlertBanner";
import { Button } from "@/components/outer-components/Button";
import { InputField } from "@/components/outer-components/InputField";
import { PasswordField } from "@/components/outer-components/PasswordField";
import { RedirectNotice } from "@/components/auth/RedirectNotice";
import { RoleSelector } from "@/components/auth/RoleSelector";
import { useRegisterForm } from "@/hooks/useRegisterForm";

interface RegisterFormProps {
  redirectPath: string | null;
}

/** Client boundary for registration form state and submission. */
export function RegisterForm({ redirectPath }: RegisterFormProps) {
  const form = useRegisterForm(redirectPath);

  return (
    <>
      <RedirectNotice
        actionLabel="Create an account to continue to"
        redirectPath={redirectPath}
      />

      <form onSubmit={form.submit} noValidate className="flex flex-col gap-4">
        <InputField
          id="signup-name"
          name="fullName"
          type="text"
          autoComplete="name"
          required
          label="Full name"
          placeholder="Priya Nair"
          value={form.fullName}
          onChange={(event) => form.updateFullName(event.target.value)}
          onBlur={form.trimFullName}
          error={form.fieldErrors.fullName}
        />

        <InputField
          id="signup-email"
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
          id="signup-password"
          name="password"
          autoComplete="new-password"
          required
          label="Password"
          placeholder="Minimum 8 characters"
          value={form.password}
          onChange={(event) => form.updatePassword(event.target.value)}
          error={form.fieldErrors.password}
        />

        <RoleSelector
          selectedRole={form.role}
          onSelectRole={form.selectRole}
          error={form.fieldErrors.role}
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
          loadingLabel="Creating account..."
        >
          Create Account
        </Button>
      </form>
    </>
  );
}

