import type { TextareaHTMLAttributes } from "react";

interface TextAreaFieldProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  id: string;
  label: string;
  optionalHint?: string;
}

/** Pure presentational labeled textarea matching InputField focus and border tokens. */
export function TextAreaField({
  id,
  label,
  optionalHint,
  className = "",
  ...textareaProps
}: TextAreaFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="font-body text-body-sm text-on-surface">
        {label}{" "}
        {optionalHint && (
          <span className="text-on-surface-variant">{optionalHint}</span>
        )}
      </label>
      <textarea
        id={id}
        className={`w-full rounded-[8px] border border-outline bg-surface p-3 text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 ${className}`.trim()}
        {...textareaProps}
      />
    </div>
  );
}

