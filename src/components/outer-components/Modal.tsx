"use client";

import { useEffect, type ReactNode } from "react";

type ModalMaxWidth = "sm" | "md";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  titleId: string;
  maxWidth?: ModalMaxWidth;
  children: ReactNode;
}

const WIDTH_CLASSES: Record<ModalMaxWidth, string> = {
  sm: "max-w-sm",
  md: "max-w-md",
};

/** Accessible backdrop modal supporting Escape key and backdrop dismissal. */
export function Modal({
  isOpen,
  onClose,
  titleId,
  maxWidth = "md",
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
      <div
        className={`bg-surface border border-outline rounded-lg w-full p-6 flex flex-col gap-4 ${WIDTH_CLASSES[maxWidth]}`}
      >
        {children}
      </div>
    </div>
  );
}

