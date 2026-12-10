"use client";

import { Trash2, TriangleAlert } from "lucide-react";

import ModalShell from "@/components/ModalShell";
import { formatIDR } from "@/lib/format";
import type { Project } from "@/types/project";

interface DeleteConfirmModalProps {
  project: Project;
  onCancel: () => void;
  onConfirm: () => void;
}

/** Konfirmasi penghapusan yang menyebut nama proyek secara eksplisit. */
export default function DeleteConfirmModal({
  project,
  onCancel,
  onConfirm,
}: DeleteConfirmModalProps) {
  return (
    <ModalShell
      titleId="delete-modal-title"
      descriptionId="delete-modal-description"
      variant="alertdialog"
      onClose={onCancel}
    >
      <div className="flex items-start gap-4 pr-10">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-md bg-priority-high-soft text-priority-high">
          <TriangleAlert className="size-5" strokeWidth={1.75} aria-hidden="true" />
        </span>
        <div>
          <h2
            id="delete-modal-title"
            className="font-heading text-xl font-semibold tracking-tight text-foreground"
          >
            Hapus proyek ini?
          </h2>
          <p id="delete-modal-description" className="mt-1 text-sm text-muted">
            Tindakan ini tidak dapat dibatalkan.
          </p>
        </div>
      </div>

      <div className="mt-6 rounded-md border border-border bg-surface-sunken/50 p-4">
        <p className="micro-label text-muted">Proyek yang akan dihapus</p>
        <p className="mt-2 font-heading text-base font-semibold leading-snug text-foreground">
          {project.name}
        </p>
        <p className="mt-1 text-sm text-muted">{project.clientName}</p>
        <p className="figure tabular-nums mt-3 text-sm text-foreground">
          {formatIDR(project.budget)}
        </p>
      </div>

      <div className="mt-6 flex flex-col-reverse gap-3 pb-5 sm:flex-row sm:justify-end sm:pb-6">
        <button
          type="button"
          onClick={onCancel}
          className="inline-flex h-10 items-center justify-center rounded-md border border-border-strong bg-surface px-4 text-sm font-medium text-foreground transition-colors duration-fast ease-standard hover:bg-surface-sunken"
        >
          Batal
        </button>
        <button
          type="button"
          onClick={onConfirm}
          className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-danger px-4 text-sm font-medium text-accent-foreground transition-colors duration-fast ease-standard hover:bg-priority-high active:scale-[0.99]"
        >
          <Trash2 className="size-4" strokeWidth={1.75} aria-hidden="true" />
          Ya, hapus proyek
        </button>
      </div>
    </ModalShell>
  );
}
