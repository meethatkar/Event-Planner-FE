"use client";

import { useRouter } from "next/navigation";
import { useCallback, useState, type FormEvent } from "react";
import { useAuthSubmission } from "@/hooks/useAuthSubmission";
import { registerUser } from "@/services/authService";
import { useAuthStore } from "@/store/authStore";
import {
  hasFieldErrors,
  validateRegisterFields,
  type RegisterFieldName,
  type UserRole,
} from "@/types/auth";

export function useRegisterForm(redirectPath: string | null) {
  const router = useRouter();
  const { authenticate } = useAuthStore();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<UserRole>("ATTENDEE");
  const submission = useAuthSubmission<RegisterFieldName>();

  const updateFullName = useCallback(
    (value: string) => {
      setFullName(value);
      submission.clearFieldError("fullName");
    },
    [submission],
  );

  const trimFullName = useCallback(() => {
    setFullName((current) => current.trim());
  }, []);

  const updateEmail = useCallback(
    (value: string) => {
      setEmail(value);
      submission.clearFieldError("email");
    },
    [submission],
  );

  const trimEmail = useCallback(() => {
    setEmail((current) => current.trim());
  }, []);

  const updatePassword = useCallback(
    (value: string) => {
      setPassword(value);
      submission.clearFieldError("password");
    },
    [submission],
  );

  const selectRole = useCallback(
    (nextRole: UserRole) => {
      setRole(nextRole);
      submission.clearFieldError("role");
    },
    [submission],
  );

  const submit = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      const trimmedName = fullName.trim();
      const trimmedEmail = email.trim();
      setFullName(trimmedName);
      setEmail(trimmedEmail);
      submission.clearFeedback();

      const validationErrors = validateRegisterFields(
        trimmedName,
        trimmedEmail,
        password,
        role,
      );
      submission.setFieldErrors(validationErrors);
      if (hasFieldErrors(validationErrors)) {
        return;
      }

      await submission.execute(
        () =>
          registerUser({
            fullName: trimmedName,
            email: trimmedEmail,
            password,
            role,
            redirectPath,
          }),
        (session) => {
          authenticate(session.user, session.token);
          router.push(session.redirectTo);
        },
      );
    },
    [
      fullName,
      email,
      password,
      role,
      redirectPath,
      submission,
      authenticate,
      router,
    ],
  );

  return {
    fullName,
    email,
    password,
    role,
    fieldErrors: submission.fieldErrors,
    isSubmitting: submission.isSubmitting,
    statusMessage: submission.statusMessage,
    formError: submission.formError,
    updateFullName,
    trimFullName,
    updateEmail,
    trimEmail,
    updatePassword,
    selectRole,
    submit,
  };
}
