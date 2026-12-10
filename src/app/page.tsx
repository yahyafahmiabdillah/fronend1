"use client";

import { useCallback, useMemo, useState } from "react";
import {
  ArrowDownUp,
  ChevronDown,
  CircleDot,
  Download,
  Moon,
  Plus,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Sun,
  X,
} from "lucide-react";

import DeleteConfirmModal from "@/components/DeleteConfirmModal";
import ModalShell from "@/components/ModalShell";
import ProjectList from "@/components/ProjectList";
import ProjectModal from "@/components/ProjectModal";
import StatsCards from "@/components/StatsCards";
import Toast, { type ToastMessage } from "@/components/Toast";
import { useProjects } from "@/hooks/useProjects";
import { downloadProjectsCsv } from "@/lib/exportCsv";
import {
  DEFAULT_PROJECT_FILTERS,
  PROJECT_CATEGORIES,
  PROJECT_PRIORITIES,
  SORT_OPTIONS,
  SORT_OPTION_LABELS,
  type Project,
  type ProjectCategoryFilter,
  type ProjectFilters,
  type ProjectInput,
  type ProjectPriorityFilter,
  type ProjectStatusFilter,
  type SortOption,
} from "@/types/project";

const THEME_STORAGE_KEY = "clientpulse:theme";

const STATUS_TABS: { value: ProjectStatusFilter; label: string }[] = [
  { value: "All", label: "Semua" },
  { value: "In Progress", label: "In Progress" },
  { value: "Review", label: "Review" },
  { value: "Completed", label: "Completed" },
];

const CONTROL_CLASS =
  "h-10 rounded-md border border-border-strong bg-surface text-sm text-foreground transition-colors duration-fast ease-standard hover:bg-surface-sunken focus-visible:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

type ModalState =
  | { mode: "create" }
  | { mode: "edit"; project: Project }
  | null;

export default function Home() {
  const {
    projects,
    isHydrated,
    addProject,
    updateProject,
    deleteProject,
    updateProjectStatus,
    resetToDemo,
  } = useProjects();

  const [filters, setFilters] = useState<ProjectFilters>(() => ({
    ...DEFAULT_PROJECT_FILTERS,
  }));
  const [modal, setModal] = useState<ModalState>(null);
  const [deleteTarget, setDeleteTarget] = useState<Project | null>(null);
  const [resetOpen, setResetOpen] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const statusCounts = useMemo(() => {
    const counts: Record<ProjectStatusFilter, number> = {
      All: projects.length,
      "In Progress": 0,
      Review: 0,
      Completed: 0,
    };
    for (const project of projects) counts[project.status] += 1;
    return counts;
  }, [projects]);

  const visibleProjects = useMemo(() => {
    const query = filters.search.trim().toLowerCase();

    const matched = projects.filter((project) => {
      if (filters.status !== "All" && project.status !== filters.status) {
        return false;
      }
      if (filters.priority !== "All" && project.priority !== filters.priority) {
        return false;
      }
      if (filters.category !== "All" && project.category !== filters.category) {
        return false;
      }
      if (!query) return true;

      return [project.name, project.clientName, project.category, project.description].some(
        (value) => value.toLowerCase().includes(query),
      );
    });

    const sorted = [...matched];
    if (filters.sort === "budget-desc") {
      sorted.sort(
        (a, b) => b.budget - a.budget || Date.parse(b.createdAt) - Date.parse(a.createdAt),
      );
    } else if (filters.sort === "deadline-asc") {
      sorted.sort(
        (a, b) =>
          a.deadline.localeCompare(b.deadline) ||
          Date.parse(b.createdAt) - Date.parse(a.createdAt),
      );
    } else {
      sorted.sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
    }

    return sorted;
  }, [projects, filters]);

  const hasActiveFilters =
    filters.search.trim() !== "" ||
    filters.status !== "All" ||
    filters.priority !== "All" ||
    filters.category !== "All";

  const openCreate = useCallback(() => setModal({ mode: "create" }), []);
  const openEdit = useCallback(
    (project: Project) => setModal({ mode: "edit", project }),
    [],
  );
  const closeModal = useCallback(() => setModal(null), []);
  const dismissToast = useCallback(() => setToast(null), []);

  const showToast = useCallback((text: string): void => {
    setToast({ id: Date.now(), text });
  }, []);

  function handleSubmit(input: ProjectInput): void {
    if (modal?.mode === "edit") {
      updateProject(modal.project.id, input);
      showToast("Proyek berhasil diperbarui.");
    } else {
      addProject(input);
      showToast("Proyek berhasil ditambahkan.");
    }
    setModal(null);
  }

  function handleDeleteConfirm(): void {
    if (deleteTarget) {
      deleteProject(deleteTarget.id);
      showToast("Proyek berhasil dihapus.");
    }
    setDeleteTarget(null);
  }

  function handleResetConfirm(): void {
    resetToDemo();
    setFilters({ ...DEFAULT_PROJECT_FILTERS });
    setResetOpen(false);
    showToast("Data demo berhasil dipulihkan.");
  }

  function handleExport(): void {
    const count = visibleProjects.length;
    if (count === 0) {
      showToast("Tidak ada proyek untuk diekspor.");
      return;
    }
    downloadProjectsCsv(visibleProjects);
    showToast(`${count} proyek diekspor ke CSV.`);
  }

  function toggleTheme(): void {
    const isDark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem(THEME_STORAGE_KEY, isDark ? "dark" : "light");
    } catch {
      // Preferensi tetap berlaku untuk sesi ini bila localStorage tertutup.
    }
  }

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="sticky top-0 z-30 border-b border-border bg-surface">
        <div className="mx-auto flex h-16 w-full max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-rail text-rail-accent">
              <svg
                viewBox="0 0 24 24"
                width="20"
                height="20"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2 19H8V13H14V7H20"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="square"
                />
                <rect x="17" y="4" width="6" height="6" fill="currentColor" />
              </svg>
            </span>
            <div className="min-w-0">
              <span className="block truncate font-heading text-base font-semibold tracking-tight text-foreground">
                ClientPulse
              </span>
              <span className="hidden text-xs text-muted sm:block">
                Meja operasional studio
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <span className="hidden items-center gap-1.5 rounded-sm bg-surface-sunken px-2 py-1 text-xs text-muted xl:inline-flex">
              <CircleDot className="size-3" strokeWidth={2} aria-hidden="true" />
              Data demo
            </span>
            <button
              type="button"
              onClick={toggleTheme}
              className="flex size-10 items-center justify-center rounded-md border border-border-strong bg-surface text-muted transition-colors duration-fast ease-standard hover:bg-surface-sunken hover:text-foreground"
            >
              <Moon
                className="size-[18px] dark:hidden"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <Sun
                className="hidden size-[18px] dark:block"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span className="sr-only dark:hidden">Aktifkan mode gelap</span>
              <span className="sr-only hidden dark:block">
                Aktifkan mode terang
              </span>
            </button>
            <button
              type="button"
              onClick={handleExport}
              aria-label="Export CSV"
              className="inline-flex size-10 items-center justify-center rounded-md border border-border-strong bg-surface text-foreground transition-colors duration-fast ease-standard hover:bg-surface-sunken md:w-auto md:px-3"
            >
              <Download
                className="size-4"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span className="ml-2 hidden md:inline">Export CSV</span>
            </button>
            <button
              type="button"
              onClick={() => setResetOpen(true)}
              aria-label="Reset demo data"
              className="inline-flex size-10 items-center justify-center rounded-md border border-border-strong bg-surface text-foreground transition-colors duration-fast ease-standard hover:bg-surface-sunken lg:w-auto lg:px-3"
            >
              <RotateCcw
                className="size-4"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span className="ml-2 hidden lg:inline">Reset demo data</span>
            </button>
            <button
              type="button"
              onClick={openCreate}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-accent px-3 text-sm font-medium text-accent-foreground transition-colors duration-fast ease-standard hover:bg-accent-hover active:scale-[0.99] sm:px-4"
            >
              <Plus className="size-4" strokeWidth={1.75} aria-hidden="true" />
              <span className="hidden sm:inline">Proyek baru</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-heading text-4xl font-bold leading-[1.05] tracking-[-0.03em] text-foreground lg:text-5xl">
              Ringkasan proyek
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              Satu layar untuk melihat proyek yang perlu perhatian, yang segera
              jatuh tempo, dan kondisi kontrak portofolio.
            </p>
          </div>
        </div>

        <div className="mt-8">
          <StatsCards projects={projects} />
        </div>

        <section aria-labelledby="projects-heading" className="mt-10">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2
                id="projects-heading"
                className="font-heading text-2xl font-semibold tracking-tight text-foreground"
              >
                Daftar proyek
              </h2>
              <p className="mt-1 text-sm text-muted">
                <span className="figure tabular-nums text-foreground">
                  {visibleProjects.length}
                </span>{" "}
                dari{" "}
                <span className="figure tabular-nums text-foreground">
                  {projects.length}
                </span>{" "}
                proyek ditampilkan
              </p>
            </div>
          </div>

          <div className="mt-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full lg:max-w-sm">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-subtle"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <input
                type="search"
                value={filters.search}
                onChange={(event) =>
                  setFilters((previous) => ({
                    ...previous,
                    search: event.target.value,
                  }))
                }
                aria-label="Cari proyek, klien, atau kategori"
                placeholder="Cari proyek, klien, atau kategori…"
                className="h-10 w-full rounded-md border border-border-strong bg-surface pl-9 pr-10 text-sm text-foreground placeholder:text-subtle transition-colors duration-fast ease-standard focus-visible:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              />
              {filters.search ? (
                <button
                  type="button"
                  onClick={() =>
                    setFilters((previous) => ({ ...previous, search: "" }))
                  }
                  aria-label="Hapus pencarian"
                  className="absolute right-1 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-md text-muted transition-colors duration-fast ease-standard hover:bg-surface-sunken hover:text-foreground"
                >
                  <X className="size-4" strokeWidth={1.75} aria-hidden="true" />
                </button>
              ) : null}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <SlidersHorizontal
                  className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-subtle"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <select
                  value={filters.priority}
                  onChange={(event) =>
                    setFilters((previous) => ({
                      ...previous,
                      priority: event.target.value as ProjectPriorityFilter,
                    }))
                  }
                  aria-label="Filter prioritas"
                  className={`${CONTROL_CLASS} appearance-none pl-9 pr-8`}
                >
                  <option value="All">Semua prioritas</option>
                  {PROJECT_PRIORITIES.map((priority) => (
                    <option key={priority} value={priority}>
                      {priority}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute right-2.5 top-1/2 size-3.5 -translate-y-1/2 text-subtle"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </div>

              <div className="relative">
                <select
                  value={filters.category}
                  onChange={(event) =>
                    setFilters((previous) => ({
                      ...previous,
                      category: event.target.value as ProjectCategoryFilter,
                    }))
                  }
                  aria-label="Filter kategori"
                  className={`${CONTROL_CLASS} appearance-none px-3 pr-8`}
                >
                  <option value="All">Semua kategori</option>
                  {PROJECT_CATEGORIES.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute right-2.5 top-1/2 size-3.5 -translate-y-1/2 text-subtle"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </div>

              <div className="relative">
                <ArrowDownUp
                  className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-subtle"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <select
                  value={filters.sort}
                  onChange={(event) =>
                    setFilters((previous) => ({
                      ...previous,
                      sort: event.target.value as SortOption,
                    }))
                  }
                  aria-label="Urutkan proyek"
                  className={`${CONTROL_CLASS} appearance-none pl-9 pr-8`}
                >
                  {SORT_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {SORT_OPTION_LABELS[option]}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute right-2.5 top-1/2 size-3.5 -translate-y-1/2 text-subtle"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>

          <div
            role="group"
            aria-label="Filter status proyek"
            className="mt-4 flex flex-wrap gap-2"
          >
            {STATUS_TABS.map((tab) => {
              const selected = filters.status === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  aria-pressed={selected}
                  onClick={() =>
                    setFilters((previous) => ({
                      ...previous,
                      status: tab.value,
                    }))
                  }
                  className={`inline-flex h-10 items-center gap-1.5 rounded-md px-3 text-sm font-medium transition-colors duration-fast ease-standard ${
                    selected
                      ? "border border-accent bg-accent-soft text-accent-soft-foreground"
                      : "border border-transparent text-muted hover:bg-surface-sunken hover:text-foreground"
                  }`}
                >
                  {tab.label}
                  <span
                    className={`figure tabular-nums rounded-sm px-1.5 py-0.5 text-xs ${
                      selected ? "bg-accent/10" : "bg-surface-sunken"
                    }`}
                  >
                    {statusCounts[tab.value]}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-5">
            <ProjectList
              projects={visibleProjects}
              totalCount={projects.length}
              isHydrated={isHydrated}
              hasActiveFilters={hasActiveFilters}
              onEdit={openEdit}
              onDelete={setDeleteTarget}
              onStatusChange={updateProjectStatus}
              onClearFilters={() =>
                setFilters({ ...DEFAULT_PROJECT_FILTERS })
              }
              onCreate={openCreate}
            />
          </div>
        </section>

        <footer className="mt-12 border-t border-border pt-6 text-xs leading-relaxed text-muted">
          ClientPulse · Data proyek bersifat demo dan disintetis untuk
          keperluan portofolio. Perubahan Anda tersimpan di browser ini.
        </footer>
      </main>

      {modal ? (
        <ProjectModal
          project={modal.mode === "edit" ? modal.project : null}
          onClose={closeModal}
          onSubmit={handleSubmit}
        />
      ) : null}

      {deleteTarget ? (
        <DeleteConfirmModal
          project={deleteTarget}
          onCancel={() => setDeleteTarget(null)}
          onConfirm={handleDeleteConfirm}
        />
      ) : null}

      {resetOpen ? (
        <ModalShell
          titleId="reset-modal-title"
          descriptionId="reset-modal-description"
          variant="alertdialog"
          onClose={() => setResetOpen(false)}
        >
          <div className="flex items-start gap-4 pr-10">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-md bg-status-review-soft text-status-review">
              <RotateCcw
                className="size-5"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </span>
            <div>
              <h2
                id="reset-modal-title"
                className="font-heading text-xl font-semibold tracking-tight text-foreground"
              >
                Reset ke data demo?
              </h2>
              <p
                id="reset-modal-description"
                className="mt-1 text-sm text-muted"
              >
                Seluruh proyek yang Anda tambahkan atau ubah akan digantikan
                dengan enam proyek demo awal.
              </p>
            </div>
          </div>
          <div className="mt-6 flex flex-col-reverse gap-3 pb-5 sm:flex-row sm:justify-end sm:pb-6">
            <button
              type="button"
              onClick={() => setResetOpen(false)}
              className="inline-flex h-10 items-center justify-center rounded-md border border-border-strong bg-surface px-4 text-sm font-medium text-foreground transition-colors duration-fast ease-standard hover:bg-surface-sunken"
            >
              Batal
            </button>
            <button
              type="button"
              onClick={handleResetConfirm}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-accent px-4 text-sm font-medium text-accent-foreground transition-colors duration-fast ease-standard hover:bg-accent-hover active:scale-[0.99]"
            >
              <RotateCcw
                className="size-4"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              Ya, reset data
            </button>
          </div>
        </ModalShell>
      ) : null}

      <Toast toast={toast} onDismiss={dismissToast} />
    </div>
  );
}
