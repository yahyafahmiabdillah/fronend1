"use client";

import {
  CalendarDays,
  ChevronDown,
  Pencil,
  Plus,
  Trash2,
} from "lucide-react";

import { formatIDR } from "@/lib/format";
import {
  PROJECT_STATUSES,
  type Project,
  type ProjectPriority,
  type ProjectStatus,
} from "@/types/project";

interface ProjectListProps {
  projects: Project[];
  totalCount: number;
  isHydrated: boolean;
  hasActiveFilters: boolean;
  onEdit: (project: Project) => void;
  onDelete: (project: Project) => void;
  onStatusChange: (id: string, status: ProjectStatus) => void;
  onClearFilters: () => void;
  onCreate: () => void;
}

const STATUS_STYLE: Record<
  ProjectStatus,
  { badge: string; dot: string }
> = {
  "In Progress": {
    badge: "bg-status-progress-soft text-status-progress",
    dot: "bg-status-progress",
  },
  Review: {
    badge: "bg-status-review-soft text-status-review",
    dot: "bg-status-review",
  },
  Completed: {
    badge: "bg-status-completed-soft text-status-completed",
    dot: "bg-status-completed",
  },
};

const PRIORITY_STYLE: Record<
  ProjectPriority,
  { level: number; text: string; bar: string }
> = {
  Low: { level: 1, text: "text-priority-low", bar: "bg-priority-low" },
  Medium: { level: 2, text: "text-priority-medium", bar: "bg-priority-medium" },
  High: { level: 3, text: "text-priority-high", bar: "bg-priority-high" },
};

function StatusSelect({
  project,
  onStatusChange,
}: {
  project: Project;
  onStatusChange: (id: string, status: ProjectStatus) => void;
}) {
  const style = STATUS_STYLE[project.status];

  return (
    <div className="relative inline-flex shrink-0 items-center">
      <span
        className={`pointer-events-none absolute left-2 size-1.5 rounded-full ${style.dot}`}
        aria-hidden="true"
      />
      <select
        value={project.status}
        onChange={(event) =>
          onStatusChange(project.id, event.target.value as ProjectStatus)
        }
        aria-label={`Ubah status proyek ${project.name}`}
        className={`h-8 w-[126px] appearance-none rounded-sm border border-transparent pl-5 pr-7 text-sm font-medium transition-colors duration-fast ease-standard hover:border-border-strong focus-visible:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface ${style.badge}`}
      >
        {PROJECT_STATUSES.map((status) => (
          <option key={status} value={status}>
            {status}
          </option>
        ))}
      </select>
      <ChevronDown
        className="pointer-events-none absolute right-2 size-3.5"
        strokeWidth={2}
        aria-hidden="true"
      />
    </div>
  );
}

function PriorityIndicator({ priority }: { priority: ProjectPriority }) {
  const style = PRIORITY_STYLE[priority];

  return (
    <span
      className={`inline-flex items-center gap-2 text-sm font-medium ${style.text}`}
    >
      <span className="flex h-4 items-end gap-[2px]" aria-hidden="true">
        {[0, 1, 2].map((index) => (
          <span
            key={index}
            className={`w-[3px] rounded-xs ${index < style.level ? style.bar : "bg-surface-sunken"}`}
            style={{ height: `${6 + index * 4}px` }}
          />
        ))}
      </span>
      {priority}
    </span>
  );
}

function ProgressBar({ value }: { value: number }) {
  return (
    <div className="flex items-center gap-3">
      <div
        role="progressbar"
        aria-label={`Progress ${value}%`}
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={100}
        className="h-1.5 flex-1 overflow-hidden rounded-full bg-surface-sunken"
      >
        <div
          className="h-full rounded-full bg-status-progress transition-[width] duration-slow ease-standard"
          style={{ width: `${value}%` }}
        />
      </div>
      <span className="figure tabular-nums w-10 shrink-0 text-right text-xs text-muted">
        {value}%
      </span>
    </div>
  );
}

function ActionButtons({
  project,
  onEdit,
  onDelete,
  size = "md",
}: {
  project: Project;
  onEdit: (project: Project) => void;
  onDelete: (project: Project) => void;
  size?: "md" | "lg";
}) {
  const buttonSize = size === "lg" ? "size-11" : "size-10";

  return (
    <div className="inline-flex items-center gap-1">
      <button
        type="button"
        onClick={() => onEdit(project)}
        aria-label={`Edit proyek ${project.name}`}
        className={`flex ${buttonSize} items-center justify-center rounded-md text-muted transition-colors duration-fast ease-standard hover:bg-surface-sunken hover:text-foreground`}
      >
        <Pencil className="size-4" strokeWidth={1.75} aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={() => onDelete(project)}
        aria-label={`Hapus proyek ${project.name}`}
        className={`flex ${buttonSize} items-center justify-center rounded-md text-muted transition-colors duration-fast ease-standard hover:bg-priority-high-soft hover:text-priority-high`}
      >
        <Trash2 className="size-4" strokeWidth={1.75} aria-hidden="true" />
      </button>
    </div>
  );
}

function EmptyState({
  totalCount,
  hasActiveFilters,
  onClearFilters,
  onCreate,
}: Pick<
  ProjectListProps,
  "totalCount" | "hasActiveFilters" | "onClearFilters" | "onCreate"
>) {
  const isPristine = totalCount === 0;

  return (
    <div className="rounded-lg border border-border bg-surface px-6 py-14 text-center">
      <svg
        viewBox="0 0 80 32"
        width="80"
        height="32"
        className="mx-auto text-accent"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M2 28H20V20H38V12H54V6"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="square"
        />
        <rect x="50" y="2" width="8" height="8" fill="currentColor" />
      </svg>
      <h3 className="mt-5 font-heading text-lg font-semibold text-foreground">
        {isPristine ? "Belum ada proyek" : "Tidak ada proyek yang cocok"}
      </h3>
      <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-muted">
        {isPristine
          ? "Tambahkan proyek pertama untuk mulai memantau status, prioritas, dan deadline."
          : hasActiveFilters
            ? "Coba kata kunci lain atau longgarkan filter status, prioritas, dan kategori."
            : "Ubah kata kunci pencarian untuk menemukan proyek yang Anda cari."}
      </p>
      <button
        type="button"
        onClick={isPristine ? onCreate : onClearFilters}
        className="mt-6 inline-flex h-10 items-center justify-center gap-2 rounded-md border border-border-strong bg-surface px-4 text-sm font-medium text-foreground transition-colors duration-fast ease-standard hover:bg-surface-sunken"
      >
        {isPristine ? (
          <Plus className="size-4" strokeWidth={1.75} aria-hidden="true" />
        ) : null}
        {isPristine ? "Tambah proyek" : "Reset filter"}
      </button>
    </div>
  );
}

/** Daftar proyek: tabel padat di desktop, kartu bertumpuk di mobile. */
export default function ProjectList({
  projects,
  totalCount,
  isHydrated,
  hasActiveFilters,
  onEdit,
  onDelete,
  onStatusChange,
  onClearFilters,
  onCreate,
}: ProjectListProps) {
  if (projects.length === 0) {
    return (
      <EmptyState
        totalCount={totalCount}
        hasActiveFilters={hasActiveFilters}
        onClearFilters={onClearFilters}
        onCreate={onCreate}
      />
    );
  }

  return (
    <div aria-busy={!isHydrated}>
      <div className="hidden overflow-x-auto rounded-lg border border-border bg-surface md:block">
        <table className="w-full border-collapse text-left">
          <thead className="bg-surface-sunken">
            <tr className="border-b border-border">
              <th scope="col" className="micro-label px-4 py-3 text-muted">
                Proyek
              </th>
              <th scope="col" className="micro-label px-4 py-3 text-muted">
                Status
              </th>
              <th scope="col" className="micro-label px-4 py-3 text-muted">
                Prioritas
              </th>
              <th scope="col" className="micro-label px-4 py-3 text-muted">
                Progress
              </th>
              <th
                scope="col"
                className="micro-label px-4 py-3 text-right text-muted"
              >
                Budget
              </th>
              <th scope="col" className="micro-label px-4 py-3 text-muted">
                Deadline
              </th>
              <th
                scope="col"
                className="micro-label px-4 py-3 text-right text-muted"
              >
                Aksi
              </th>
            </tr>
          </thead>
          <tbody>
            {projects.map((project) => (
              <tr
                key={project.id}
                className="border-b border-border last:border-0 transition-colors duration-fast ease-standard hover:bg-surface-sunken/60"
              >
                <td className="px-4 py-3">
                  <p className="font-heading text-[15px] font-semibold leading-snug text-foreground">
                    {project.name}
                  </p>
                  <p className="mt-1 text-sm text-muted">
                    {project.clientName}
                    <span className="mx-1.5 text-subtle" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-subtle">{project.category}</span>
                  </p>
                </td>
                <td className="px-4 py-3">
                  <StatusSelect
                    project={project}
                    onStatusChange={onStatusChange}
                  />
                </td>
                <td className="px-4 py-3">
                  <PriorityIndicator priority={project.priority} />
                </td>
                <td className="w-40 px-4 py-3">
                  <ProgressBar value={project.progress} />
                </td>
                <td className="figure tabular-nums whitespace-nowrap px-4 py-3 text-right text-sm text-foreground">
                  {formatIDR(project.budget)}
                </td>
                <td className="figure tabular-nums whitespace-nowrap px-4 py-3 text-sm text-muted">
                  {project.deadline}
                </td>
                <td className="px-4 py-3 text-right">
                  <ActionButtons
                    project={project}
                    onEdit={onEdit}
                    onDelete={onDelete}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="space-y-3 md:hidden">
        {projects.map((project) => (
          <article
            key={project.id}
            className="rounded-lg border border-border bg-surface p-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h3 className="font-heading text-base font-semibold leading-snug text-foreground">
                  {project.name}
                </h3>
                <p className="mt-1 text-sm text-muted">{project.clientName}</p>
                <p className="mt-0.5 text-xs text-subtle">{project.category}</p>
              </div>
              <StatusSelect project={project} onStatusChange={onStatusChange} />
            </div>

            <div className="mt-4 flex items-center justify-between gap-3 border-t border-border pt-3">
              <PriorityIndicator priority={project.priority} />
              <span className="figure tabular-nums text-sm text-foreground">
                {formatIDR(project.budget)}
              </span>
            </div>

            <div className="mt-3">
              <ProgressBar value={project.progress} />
            </div>

            <div className="mt-4 flex items-center justify-between gap-3 border-t border-border pt-3">
              <span className="inline-flex items-center gap-2 text-sm text-muted">
                <CalendarDays
                  className="size-4 text-subtle"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span className="figure tabular-nums">{project.deadline}</span>
              </span>
              <ActionButtons
                project={project}
                onEdit={onEdit}
                onDelete={onDelete}
                size="lg"
              />
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
