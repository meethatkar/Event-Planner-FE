"use client";

import { useRouter } from "next/navigation";
import { useCallback, useState, type FormEvent } from "react";
import { useAuthSubmission } from "@/hooks/useAuthSubmission";
import { loginUser } from "@/services/authService";
import { useAuthStore } from "@/store/authStore";
import {
  hasFieldErrors,
  validateEmailAndPassword,
  type LoginFieldName,
} from "@/types/auth";

export function useLoginForm(redirectPath: string | null) {
  const router = useRouter();
  const { authenticate } = useAuthStore();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const submission = useAuthSubmission<LoginFieldName>();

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

  const submit = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      const trimmedEmail = email.trim();
      setEmail(trimmedEmail);
      submission.clearFeedback();

      const validationErrors = validateEmailAndPassword(trimmedEmail, password);
      submission.setFieldErrors(validationErrors);
      if (hasFieldErrors(validationErrors)) {
        return;
      }

      await submission.execute(
        () =>
          loginUser({
            email: trimmedEmail,
            password,
            redirectPath,
          }),
        (session) => {
          authenticate(session.user, session.token);
          router.push(session.redirectTo);
        },
      );
    },
    [email, password, redirectPath, submission, authenticate, router],
  );

  return {
    email,
    password,
    fieldErrors: submission.fieldErrors,
    isSubmitting: submission.isSubmitting,
    statusMessage: submission.statusMessage,
    formError: submission.formError,
    updateEmail,
    trimEmail,
    updatePassword,
    submit,
  };
}
