"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";

interface ModalShellProps {
  /** Id dari elemen judul modal, dipakai sebagai `aria-labelledby`. */
  titleId: string;
  descriptionId?: string;
  onClose: () => void;
  children: ReactNode;
  variant?: "dialog" | "alertdialog";
  width?: "md" | "lg";
}

const FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  '[tabindex]:not([tabindex="-1"])',
].join(", ");

/**
 * Kerangka overlay bersama untuk semua dialog ClientPulse.
 *
 * Menangani Escape, klik backdrop, penguncian scroll, fokus awal, jebakan
 * fokus, dan pengembalian fokus saat dialog ditutup.
 */
export default function ModalShell({
  titleId,
  descriptionId,
  onClose,
  children,
  variant = "dialog",
  width = "md",
}: ModalShellProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;

    function getFocusable(): HTMLElement[] {
      const panel = panelRef.current;
      if (!panel) return [];
      return Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR));
    }

    getFocusable()[0]?.focus();

    function handleKeyDown(event: KeyboardEvent): void {
      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current();
        return;
      }

      if (event.key !== "Tab") return;

      const focusable = getFocusable();
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus();
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-rail/50 p-4 sm:p-6 dark:bg-rail/70"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onCloseRef.current();
      }}
    >
      <div
        ref={panelRef}
        role={variant}
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        className={`relative max-h-[90dvh] w-full overflow-y-auto rounded-xl border border-border bg-surface-raised p-5 pb-0 shadow-modal sm:p-6 sm:pb-0 ${
          width === "lg" ? "max-w-2xl" : "max-w-lg"
        }`}
      >
        {children}
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup dialog"
          className="absolute right-4 top-4 flex size-10 items-center justify-center rounded-md text-muted transition-colors duration-fast ease-standard hover:bg-surface-sunken hover:text-foreground"
        >
          <X className="size-[18px]" strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
