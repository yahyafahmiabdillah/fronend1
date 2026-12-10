"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { Plus, Save, TriangleAlert } from "lucide-react";

import ModalShell from "@/components/ModalShell";
import {
  PROJECT_CATEGORIES,
  PROJECT_PRIORITIES,
  PROJECT_STATUSES,
  type Project,
  type ProjectCategory,
  type ProjectInput,
  type ProjectPriority,
  type ProjectStatus,
} from "@/types/project";

interface ProjectModalProps {
  /** `null` membuka mode Tambah; proyek membuka mode Edit. */
  project: Project | null;
  onClose: () => void;
  onSubmit: (input: ProjectInput) => void;
}

type FieldName = "name" | "clientName" | "budget" | "deadline";
type FormErrors = Partial<Record<FieldName, string>>;

interface FormState {
  name: string;
  clientName: string;
  category: ProjectCategory;
  status: ProjectStatus;
  priority: ProjectPriority;
  budget: string;
  deadline: string;
  progress: number;
  description: string;
}

function toFormState(project: Project | null): FormState {
  if (!project) {
    return {
      name: "",
      clientName: "",
      category: PROJECT_CATEGORIES[0],
      status: PROJECT_STATUSES[0],
      priority: PROJECT_PRIORITIES[0],
      budget: "",
      deadline: "",
      progress: 0,
      description: "",
    };
  }

  return {
    name: project.name,
    clientName: project.clientName,
    category: project.category,
    status: project.status,
    priority: project.priority,
    budget: String(project.budget),
    deadline: project.deadline,
    progress: project.progress,
    description: project.description,
  };
}

const CONTROL_CLASS =
  "h-10 w-full rounded-md border bg-surface px-3 text-sm text-foreground placeholder:text-subtle transition-colors duration-fast ease-standard focus-visible:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface-raised dark:[color-scheme:dark]";

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="micro-label block text-muted">
        {label}
      </label>
      {children}
      {error ? (
        <p
          id={`${id}-error`}
          role="alert"
          className="flex items-start gap-1.5 text-sm leading-snug text-danger"
        >
          <TriangleAlert
            className="mt-0.5 size-4 shrink-0"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          {error}
        </p>
      ) : null}
    </div>
  );
}

export default function ProjectModal({
  project,
  onClose,
  onSubmit,
}: ProjectModalProps) {
  const [form, setForm] = useState<FormState>(() => toFormState(project));
  const [errors, setErrors] = useState<FormErrors>({});
  const isEdit = project !== null;

  function setField<K extends keyof FormState>(field: K, value: FormState[K]): void {
    setForm((previous) => ({ ...previous, [field]: value }));
  }

  function clearError(field: FieldName): void {
    setErrors((previous) => ({ ...previous, [field]: undefined }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();

    const nextErrors: FormErrors = {};
    const budgetValue = Number(form.budget);

    if (!form.name.trim()) {
      nextErrors.name = "Nama proyek wajib diisi.";
    }
    if (!form.clientName.trim()) {
      nextErrors.clientName = "Nama klien wajib diisi.";
    }
    if (
      form.budget.trim() === "" ||
      !Number.isFinite(budgetValue) ||
      budgetValue <= 0
    ) {
      nextErrors.budget = "Budget harus lebih dari Rp0.";
    }
    if (!form.deadline) {
      nextErrors.deadline = "Deadline wajib dipilih.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    onSubmit({
      name: form.name.trim(),
      clientName: form.clientName.trim(),
      category: form.category,
      status: form.status,
      priority: form.priority,
      budget: Math.round(budgetValue),
      deadline: form.deadline,
      progress: form.progress,
      description: form.description.trim(),
    });
  }

  return (
    <ModalShell
      titleId="project-modal-title"
      width="lg"
      onClose={onClose}
    >
      <header className="pr-10">
        <h2
          id="project-modal-title"
          className="font-heading text-xl font-semibold tracking-tight text-foreground"
        >
          {isEdit ? "Edit proyek" : "Proyek baru"}
        </h2>
        <p className="mt-1 text-sm text-muted">
          {isEdit
            ? `Perbarui detail ${project.name}.`
            : "Isi detail proyek untuk menambahkannya ke portofolio."}
        </p>
      </header>

      <form noValidate onSubmit={handleSubmit} className="mt-6">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="project-name" label="Nama proyek" error={errors.name}>
            <input
              id="project-name"
              type="text"
              value={form.name}
              onChange={(event) => {
                setField("name", event.target.value);
                if (errors.name) clearError("name");
              }}
              placeholder="Mis. Dashboard Analitik"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "project-name-error" : undefined}
              className={`${CONTROL_CLASS} ${errors.name ? "border-danger" : "border-border-strong"}`}
            />
          </Field>

          <Field id="project-client" label="Nama klien" error={errors.clientName}>
            <input
              id="project-client"
              type="text"
              value={form.clientName}
              onChange={(event) => {
                setField("clientName", event.target.value);
                if (errors.clientName) clearError("clientName");
              }}
              placeholder="Mis. PT Rejeki Abadi"
              aria-invalid={Boolean(errors.clientName)}
              aria-describedby={
                errors.clientName ? "project-client-error" : undefined
              }
              className={`${CONTROL_CLASS} ${errors.clientName ? "border-danger" : "border-border-strong"}`}
            />
          </Field>

          <Field id="project-category" label="Kategori">
            <select
              id="project-category"
              value={form.category}
              onChange={(event) =>
                setField("category", event.target.value as ProjectCategory)
              }
              className={`${CONTROL_CLASS} border-border-strong`}
            >
              {PROJECT_CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </Field>

          <Field id="project-status" label="Status">
            <select
              id="project-status"
              value={form.status}
              onChange={(event) =>
                setField("status", event.target.value as ProjectStatus)
              }
              className={`${CONTROL_CLASS} border-border-strong`}
            >
              {PROJECT_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </Field>

          <Field id="project-priority" label="Prioritas">
            <select
              id="project-priority"
              value={form.priority}
              onChange={(event) =>
                setField("priority", event.target.value as ProjectPriority)
              }
              className={`${CONTROL_CLASS} border-border-strong`}
            >
              {PROJECT_PRIORITIES.map((priority) => (
                <option key={priority} value={priority}>
                  {priority}
                </option>
              ))}
            </select>
          </Field>

          <Field id="project-budget" label="Budget (Rp)" error={errors.budget}>
            <div className="relative">
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 figure text-sm text-subtle">
                Rp
              </span>
              <input
                id="project-budget"
                type="number"
                min={1}
                step={1000}
                inputMode="numeric"
                value={form.budget}
                onChange={(event) => {
                  setField("budget", event.target.value);
                  if (errors.budget) clearError("budget");
                }}
                placeholder="0"
                aria-invalid={Boolean(errors.budget)}
                aria-describedby={errors.budget ? "project-budget-error" : undefined}
                className={`${CONTROL_CLASS} pl-10 ${errors.budget ? "border-danger" : "border-border-strong"}`}
              />
            </div>
          </Field>

          <Field id="project-deadline" label="Deadline" error={errors.deadline}>
            <input
              id="project-deadline"
              type="date"
              value={form.deadline}
              onChange={(event) => {
                setField("deadline", event.target.value);
                if (errors.deadline) clearError("deadline");
              }}
              aria-invalid={Boolean(errors.deadline)}
              aria-describedby={
                errors.deadline ? "project-deadline-error" : undefined
              }
              className={`${CONTROL_CLASS} ${errors.deadline ? "border-danger" : "border-border-strong"}`}
            />
          </Field>
        </div>

        <div className="mt-5 rounded-md border border-border bg-surface-sunken/50 p-4">
          <div className="flex items-center justify-between gap-4">
            <label htmlFor="project-progress" className="micro-label text-muted">
              Progress
            </label>
            <span className="figure tabular-nums text-sm text-foreground">
              {form.progress}%
            </span>
          </div>
          <input
            id="project-progress"
            type="range"
            min={0}
            max={100}
            step={1}
            value={form.progress}
            onChange={(event) => setField("progress", Number(event.target.value))}
            className="mt-4 h-2 w-full cursor-pointer accent-accent"
          />
          <div className="figure tabular-nums mt-2 flex justify-between text-xs text-subtle">
            <span>0%</span>
            <span>100%</span>
          </div>
        </div>

        <div className="mt-5 space-y-2">
          <label htmlFor="project-description" className="micro-label block text-muted">
            Deskripsi
          </label>
          <textarea
            id="project-description"
            value={form.description}
            onChange={(event) => setField("description", event.target.value)}
            rows={3}
            placeholder="Ringkasan singkat ruang lingkup proyek"
            className={`${CONTROL_CLASS} h-auto min-h-20 resize-y py-2 border-border-strong`}
          />
        </div>

        <div className="sticky bottom-0 z-10 -mx-5 mt-6 flex items-center justify-end gap-3 border-t border-border bg-surface-raised px-5 pb-5 pt-4 sm:-mx-6 sm:px-6 sm:pb-6">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 items-center justify-center rounded-md border border-border-strong bg-surface px-4 text-sm font-medium text-foreground transition-colors duration-fast ease-standard hover:bg-surface-sunken"
          >
            Batal
          </button>
          <button
            type="submit"
            className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-accent px-4 text-sm font-medium text-accent-foreground transition-colors duration-fast ease-standard hover:bg-accent-hover active:scale-[0.99]"
          >
            {isEdit ? (
              <Save className="size-4" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Plus className="size-4" strokeWidth={1.75} aria-hidden="true" />
            )}
            {isEdit ? "Simpan perubahan" : "Tambah proyek"}
          </button>
        </div>
      </form>
    </ModalShell>
  );
}
