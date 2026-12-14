"use client";

import Image from "next/image";
import type { InputHTMLAttributes } from "react";
import { InputField } from "@/components/outer-components/InputField";
import { usePasswordVisibility } from "@/hooks/usePasswordVisibility";

interface PasswordFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  id: string;
  label: string;
  error?: string;
}

/** Password input composing InputField with a static-SVG visibility toggle button. */
export function PasswordField({
  id,
  label,
  error,
  ...inputProps
}: PasswordFieldProps) {
  const { isPasswordVisible, togglePasswordVisibility } =
    usePasswordVisibility();

  const toggleButton = (
    <button
      type="button"
      onClick={togglePasswordVisibility}
      aria-label={isPasswordVisible ? "Hide password" : "Show password"}
      aria-pressed={isPasswordVisible}
      className="absolute right-0 inline-flex items-center justify-center min-h-[44px] min-w-[44px] text-on-surface-variant hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-[8px]"
    >
      <Image
        unoptimized
        src={
          isPasswordVisible
            ? "/icons/visibility-off.svg"
            : "/icons/visibility.svg"
        }
        alt=""
        width={20}
        height={20}
      />
    </button>
  );

  return (
    <InputField
      id={id}
      label={label}
      error={error}
      type={isPasswordVisible ? "text" : "password"}
      endAdornment={toggleButton}
      {...inputProps}
    />
  );
}

