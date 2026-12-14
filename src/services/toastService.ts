import { toast, type ToastOptions } from "react-toastify";

const DEFAULT_OPTIONS: ToastOptions = {
  position: "top-right",
  autoClose: 3500,
};

export function notifySuccess(message: string, toastId?: string): void {
  toast.success(message, toastId ? { ...DEFAULT_OPTIONS, toastId } : DEFAULT_OPTIONS);
}

export function notifyError(message: string, toastId?: string): void {
  toast.error(message, toastId ? { ...DEFAULT_OPTIONS, toastId } : DEFAULT_OPTIONS);
}

export function notifyInfo(message: string, toastId?: string): void {
  toast.info(message, toastId ? { ...DEFAULT_OPTIONS, toastId } : DEFAULT_OPTIONS);
}

export function notifyWarning(message: string, toastId?: string): void {
  toast.warning(message, toastId ? { ...DEFAULT_OPTIONS, toastId } : DEFAULT_OPTIONS);
}

