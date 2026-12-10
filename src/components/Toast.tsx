"use client";

import { useEffect } from "react";
import { CircleCheck, X } from "lucide-react";

export interface ToastMessage {
  id: number;
  text: string;
}

interface ToastProps {
  toast: ToastMessage | null;
  onDismiss: () => void;
}

const TOAST_DURATION = 3000;

/** Notifikasi state ringan yang hilang sendiri setelah tiga detik. */
export default function Toast({ toast, onDismiss }: ToastProps) {
  const toastId = toast?.id;

  useEffect(() => {
    if (toastId === undefined) return;
    const timer = window.setTimeout(onDismiss, TOAST_DURATION);
    return () => window.clearTimeout(timer);
  }, [toastId, onDismiss]);

  if (!toast) return null;

  return (
    <div
      key={toast.id}
      role="status"
      aria-live="polite"
      className="toast-in fixed bottom-4 right-4 z-[60] flex max-w-[calc(100vw-2rem)] items-center gap-3 rounded-md border border-border bg-surface-raised px-4 py-3 shadow-overlay sm:bottom-6 sm:right-6"
    >
      <span className="flex size-8 shrink-0 items-center justify-center rounded-sm bg-status-completed-soft text-status-completed">
        <CircleCheck
          className="size-[18px]"
          strokeWidth={1.75}
          aria-hidden="true"
        />
      </span>
      <p className="text-sm font-medium text-foreground">{toast.text}</p>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Tutup notifikasi"
        className="ml-1 flex size-8 shrink-0 items-center justify-center rounded-md text-muted transition-colors duration-fast ease-standard hover:bg-surface-sunken hover:text-foreground"
      >
        <X className="size-4" strokeWidth={1.75} aria-hidden="true" />
      </button>
    </div>
  );
}
