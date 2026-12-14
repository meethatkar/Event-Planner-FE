"use client";

import { useEffect, type ReactNode } from "react";

type ModalMaxWidth = "sm" | "md" | "lg";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  titleId: string;
  maxWidth?: ModalMaxWidth;
  bare?: boolean;
  children: ReactNode;
}

const WIDTH_CLASSES: Record<ModalMaxWidth, string> = {
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-lg",
};

/** Accessible backdrop modal supporting Escape key and backdrop dismissal. */
export function Modal({
  isOpen,
  onClose,
  titleId,
  maxWidth = "md",
  bare = false,
  children,
}: ModalProps) {
  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const containerStyle = bare
    ? "w-full max-h-[90vh] overflow-y-auto"
    : "bg-surface border border-outline rounded-lg w-full p-6 flex flex-col gap-4 max-h-[90vh] overflow-y-auto";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-50 bg-on-surface/50 flex items-center justify-center p-4"
    >
      <div className={`${containerStyle} ${WIDTH_CLASSES[maxWidth]}`}>
        {children}
      </div>
    </div>
  );
}
