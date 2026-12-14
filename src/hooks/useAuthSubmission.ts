"use client";

import { useCallback, useState } from "react";
import { HttpServiceError } from "@/types/api";
import type { AuthSessionResponse, FieldErrors } from "@/types/auth";

export function useAuthSubmission<TField extends string>() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors<TField>>({});

  const clearFeedback = useCallback(() => {
    setStatusMessage(null);
    setFormError(null);
  }, []);

  const clearFieldError = useCallback((field: TField) => {
    setFieldErrors((current) => {
      if (!current[field]) {
        return current;
      }
      const next = { ...current };
      delete next[field];
      return next;
    });
  }, []);

  const execute = useCallback(
    async (
      runRequest: () => Promise<AuthSessionResponse>,
      onAuthenticated: (session: AuthSessionResponse) => void,
    ) => {
      setIsSubmitting(true);
      setStatusMessage(null);
      setFormError(null);

      try {
        const session = await runRequest();
        onAuthenticated(session);
        setStatusMessage(session.message);
      } catch (error: unknown) {
        if (error instanceof HttpServiceError) {
          setFieldErrors(error.fieldErrors as FieldErrors<TField>);
          setFormError(error.message);
        } else {
          setFormError("Unable to complete request. Please try again.");
        }
      } finally {
        setIsSubmitting(false);
      }
    },
    [],
  );

  return {
    isSubmitting,
    statusMessage,
    formError,
    fieldErrors,
    setFieldErrors,
    clearFeedback,
    clearFieldError,
    execute,
  };
}

