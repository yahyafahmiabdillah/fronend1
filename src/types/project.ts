/**
 * Model domain ClientPulse.
 *
 * Konvensi tanggal:
 * - `deadline` memakai format kalender `YYYY-MM-DD` (tanpa zona waktu).
 * - `createdAt` memakai ISO 8601 lengkap agar urutan "terbaru" tetap presisi.
 * - `budget` adalah bilangan bulat Rupiah (IDR), bukan string terformat.
 */

export const PROJECT_STATUSES = [
  "In Progress",
  "Review",
  "Completed",
] as const;

export type ProjectStatus = (typeof PROJECT_STATUSES)[number];

export const PROJECT_PRIORITIES = ["Low", "Medium", "High"] as const;

export type ProjectPriority = (typeof PROJECT_PRIORITIES)[number];

export const PROJECT_CATEGORIES = [
  "Web App",
  "Mobile App",
  "UI/UX Design",
  "API Integration",
] as const;

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

export interface Project {
  /** Identifier unik, dibuat di client (UUID). */
  id: string;
  name: string;
  clientName: string;
  category: ProjectCategory;
  status: ProjectStatus;
  priority: ProjectPriority;
  /** Nominal kontrak dalam Rupiah, bilangan bulat. */
  budget: number;
  /** Tenggat dalam format `YYYY-MM-DD`. */
  deadline: string;
  /** Persentase penyelesaian, 0–100. */
  progress: number;
  description: string;
  /** Waktu pembuatan proyek, ISO 8601. */
  createdAt: string;
}

/** Data yang dikirim formulir; `id` dan `createdAt` dibuat oleh hook. */
export type ProjectInput = Omit<Project, "id" | "createdAt">;

/** Perubahan parsial; `id` dan `createdAt` sengaja tidak dapat diubah. */
export type ProjectPatch = Partial<ProjectInput>;

export const SORT_OPTIONS = ["newest", "budget-desc", "deadline-asc"] as const;

export type SortOption = (typeof SORT_OPTIONS)[number];

/** Nilai sentinel `"All"` dipakai agar filter tunggal bisa berarti "tanpa filter". */
export type ProjectStatusFilter = ProjectStatus | "All";
export type ProjectPriorityFilter = ProjectPriority | "All";
export type ProjectCategoryFilter = ProjectCategory | "All";

export interface ProjectFilters {
  /** Kata kunci untuk nama proyek, klien, kategori, dan deskripsi. */
  search: string;
  status: ProjectStatusFilter;
  priority: ProjectPriorityFilter;
  category: ProjectCategoryFilter;
  sort: SortOption;
}

/** Filter netral: semua proyek, diurutkan dari yang terbaru. */
export const DEFAULT_PROJECT_FILTERS: ProjectFilters = {
  search: "",
  status: "All",
  priority: "All",
  category: "All",
  sort: "newest",
};

export const SORT_OPTION_LABELS: Record<SortOption, string> = {
  newest: "Terbaru",
  "budget-desc": "Budget tertinggi",
  "deadline-asc": "Deadline terdekat",
};
