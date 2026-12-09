"use client";

import { useCallback, useSyncExternalStore } from "react";

import { createDemoProjects } from "@/data/mockProjects";
import {
  PROJECT_CATEGORIES,
  PROJECT_PRIORITIES,
  PROJECT_STATUSES,
  type Project,
  type ProjectInput,
  type ProjectPatch,
  type ProjectStatus,
} from "@/types/project";

export const PROJECTS_STORAGE_KEY = "clientpulse:projects:v1";

/** Naikkan versi ini bila bentuk data tersimpan berubah. */
const STORAGE_VERSION = 1;

interface StoredProjects {
  version: number;
  projects: Project[];
}

export interface UseProjectsResult {
  projects: Project[];
  /**
   * `false` selama render server dan render hidrasi pertama di client.
   * Gunakan untuk menahan UI yang bergantung pada data localStorage sampai
   * data asli selesai dibaca, sehingga tidak terjadi hydration mismatch.
   */
  isHydrated: boolean;
  addProject: (input: ProjectInput) => Project;
  updateProject: (id: string, patch: ProjectPatch) => void;
  deleteProject: (id: string) => void;
  updateProjectStatus: (id: string, status: ProjectStatus) => void;
  resetToDemo: () => void;
}

let hasWarnedStorage = false;

function warnStorageFailure(error: unknown): void {
  if (hasWarnedStorage) return;
  hasWarnedStorage = true;
  console.warn(
    "[useProjects] localStorage tidak dapat diakses; perubahan hanya bertahan selama sesi ini.",
    error,
  );
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isOneOf<T extends string>(
  value: unknown,
  options: readonly T[],
): value is T {
  return typeof value === "string" && options.some((option) => option === value);
}

const DATE_ONLY_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

function isProject(value: unknown): value is Project {
  if (!isRecord(value)) return false;

  return (
    typeof value.id === "string" &&
    value.id.length > 0 &&
    typeof value.name === "string" &&
    typeof value.clientName === "string" &&
    isOneOf(value.category, PROJECT_CATEGORIES) &&
    isOneOf(value.status, PROJECT_STATUSES) &&
    isOneOf(value.priority, PROJECT_PRIORITIES) &&
    typeof value.budget === "number" &&
    Number.isFinite(value.budget) &&
    value.budget >= 0 &&
    typeof value.deadline === "string" &&
    DATE_ONLY_PATTERN.test(value.deadline) &&
    typeof value.progress === "number" &&
    Number.isInteger(value.progress) &&
    value.progress >= 0 &&
    value.progress <= 100 &&
    typeof value.description === "string" &&
    typeof value.createdAt === "string" &&
    !Number.isNaN(Date.parse(value.createdAt))
  );
}

/**
 * Membaca payload tersimpan. Mendukung envelope `{ version, projects }`
 * maupun array mentah dari versi lama. Entri korup dibuang; `null` berarti
 * tidak ada data valid sehingga pemanggil boleh memakai data demo.
 */
function parseStoredProjects(raw: string | null): Project[] | null {
  if (!raw) return null;

  try {
    const parsed: unknown = JSON.parse(raw);
    const candidates: unknown[] | null = Array.isArray(parsed)
      ? parsed
      : isRecord(parsed) && Array.isArray(parsed.projects)
        ? parsed.projects
        : null;

    if (!candidates) return null;

    const valid = candidates.filter(isProject);
    if (valid.length !== candidates.length && valid.length === 0) return null;

    return valid;
  } catch {
    return null;
  }
}

function readStoredProjects(): Project[] | null {
  if (typeof window === "undefined") return null;

  try {
    return parseStoredProjects(
      window.localStorage.getItem(PROJECTS_STORAGE_KEY),
    );
  } catch (error) {
    warnStorageFailure(error);
    return null;
  }
}

function clampProgress(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(100, Math.max(0, Math.round(value)));
}

function sanitizeBudget(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.round(value));
}

function applyPatch(project: Project, patch: ProjectPatch): Project {
  // `patch` sudah dibatasi oleh tipe, tetapi `id`/`createdAt` tetap ditimpa
  // terakhir agar identitas proyek tidak bisa berubah saat runtime.
  const merged: Project = {
    ...project,
    ...patch,
    id: project.id,
    createdAt: project.createdAt,
  };

  return {
    ...merged,
    budget: sanitizeBudget(merged.budget),
    progress: clampProgress(merged.progress),
  };
}

function createProjectId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }

  return `prj-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

/*
 * Store eksternal minimal.
 *
 * `useSyncExternalStore` membaca `getServerSnapshot` saat render server dan
 * hidrasi, lalu `getSnapshot` setelah mount. Karena keduanya mengembalikan
 * data demo yang identik, markup server dan client selalu cocok; data
 * localStorage baru dipakai setelah hidrasi selesai.
 */

/** Snapshot stabil untuk server dan hidrasi; tidak pernah dimutasi. */
const SERVER_SNAPSHOT: Project[] = createDemoProjects();

let clientSnapshot: Project[] | null = null;
const listeners = new Set<() => void>();

function emitChange(): void {
  for (const listener of listeners) {
    listener();
  }
}

function getSnapshot(): Project[] {
  if (clientSnapshot === null) {
    clientSnapshot = readStoredProjects() ?? SERVER_SNAPSHOT;
  }
  return clientSnapshot;
}

function getServerSnapshot(): Project[] {
  return SERVER_SNAPSHOT;
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);

  function handleStorage(event: StorageEvent): void {
    if (event.key !== null && event.key !== PROJECTS_STORAGE_KEY) return;

    // Paksa pembacaan ulang; `null` juga menangani `localStorage.clear()`.
    clientSnapshot = null;
    listener();
  }

  window.addEventListener("storage", handleStorage);

  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", handleStorage);
  };
}

function writeProjects(next: Project[]): void {
  clientSnapshot = next;

  try {
    const payload: StoredProjects = {
      version: STORAGE_VERSION,
      projects: next,
    };
    window.localStorage.setItem(
      PROJECTS_STORAGE_KEY,
      JSON.stringify(payload),
    );
  } catch (error) {
    warnStorageFailure(error);
  }

  emitChange();
}

function subscribeHydration(): () => void {
  return () => {};
}

function getHydratedSnapshot(): boolean {
  return true;
}

function getHydratedServerSnapshot(): boolean {
  return false;
}

/**
 * State proyek ClientPulse dengan persistensi localStorage.
 *
 * Hidup sebagai satu store bersama: semua komponen yang memanggil hook ini
 * melihat data yang sama, dan perubahan dari tab lain ikut tersinkron melalui
 * event `storage`. Setiap aksi menulis ke localStorage secara atomik bersama
 * pembaruan state, sehingga tidak perlu efek persistensi terpisah.
 */
export function useProjects(): UseProjectsResult {
  const projects = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );
  const isHydrated = useSyncExternalStore(
    subscribeHydration,
    getHydratedSnapshot,
    getHydratedServerSnapshot,
  );

  const addProject = useCallback((input: ProjectInput): Project => {
    const project: Project = {
      ...input,
      id: createProjectId(),
      createdAt: new Date().toISOString(),
      budget: sanitizeBudget(input.budget),
      progress: clampProgress(input.progress),
    };

    writeProjects([project, ...getSnapshot()]);
    return project;
  }, []);

  const updateProject = useCallback((id: string, patch: ProjectPatch): void => {
    writeProjects(
      getSnapshot().map((project) =>
        project.id === id ? applyPatch(project, patch) : project,
      ),
    );
  }, []);

  const deleteProject = useCallback((id: string): void => {
    writeProjects(getSnapshot().filter((project) => project.id !== id));
  }, []);

  const updateProjectStatus = useCallback(
    (id: string, status: ProjectStatus): void => {
      writeProjects(
        getSnapshot().map((project) =>
          project.id === id ? { ...project, status } : project,
        ),
      );
    },
    [],
  );

  const resetToDemo = useCallback((): void => {
    writeProjects(createDemoProjects());
  }, []);

  return {
    projects,
    isHydrated,
    addProject,
    updateProject,
    deleteProject,
    updateProjectStatus,
    resetToDemo,
  };
}
