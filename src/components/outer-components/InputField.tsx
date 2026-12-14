import type { InputHTMLAttributes, ReactNode } from "react";

interface InputFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  error?: string;
  endAdornment?: ReactNode;
}

const DEFAULT_INPUT_STATE_CLASSES =
  "border-outline focus:border-primary focus:ring-primary/20";
const ERROR_INPUT_STATE_CLASSES =
  "border-error focus:border-error focus:ring-error/20";

/** Pure presentational form input with accessible label, error alert, and optional end adornment. */
export function InputField({
  id,
  label,
  error,
  endAdornment,
  className = "",
  ...inputProps
}: InputFieldProps) {
  const errorId = `${id}-error`;
  const hasError = Boolean(error);
  const paddingClass = endAdornment ? "pl-3.5 pr-11" : "px-3.5";
  const stateClasses = hasError
    ? ERROR_INPUT_STATE_CLASSES
    : DEFAULT_INPUT_STATE_CLASSES;

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="font-body text-body-sm text-on-surface">
        {label}
      </label>
      <div className="relative flex items-center">
        <input
          id={id}
          aria-invalid={hasError || undefined}
          aria-describedby={hasError ? errorId : undefined}
          className={`min-h-[44px] w-full rounded-[8px] border bg-surface ${paddingClass} text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:ring-2 ${stateClasses} ${className}`.trim()}
          {...inputProps}
        />
        {endAdornment}
      </div>
      {hasError && (
        <span
          id={errorId}
          role="alert"
          className="font-label text-label-sm text-error"
        >
          {error}
        </span>
      )}
    </div>
  );
}

