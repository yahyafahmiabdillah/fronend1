import type { Project } from "@/types/project";

/** Nilai yang bisa dibaca spreadsheet sebagai rumus diberi prefix aman. */
const FORMULA_PREFIX = /^[=+\-@\t\r]/;

function textCell(value: string): string {
  const guarded = FORMULA_PREFIX.test(value) ? `'${value}` : value;
  return `"${guarded.replace(/"/g, '""')}"`;
}

/**
 * CSV dengan kutipan ganda pada setiap field sehingga koma, newline, dan
 * tanda kutip di dalam data tidak merusak kolom. BOM ditambahkan saat unduhan
 * agar Excel membaca karakter Indonesia sebagai UTF-8.
 */
export function buildProjectsCsv(projects: Project[]): string {
  const header = [
    "No",
    "Nama Proyek",
    "Klien",
    "Kategori",
    "Status",
    "Prioritas",
    "Budget (IDR)",
    "Deadline",
    "Progress (%)",
    "Deskripsi",
    "Dibuat (ISO)",
  ]
    .map(textCell)
    .join(",");

  const rows = projects.map((project, index) =>
    [
      String(index + 1),
      textCell(project.name),
      textCell(project.clientName),
      textCell(project.category),
      textCell(project.status),
      textCell(project.priority),
      String(project.budget),
      textCell(project.deadline),
      String(project.progress),
      textCell(project.description),
      textCell(project.createdAt),
    ].join(","),
  );

  return [header, ...rows].join("\r\n");
}

/** Mengunduh proyek yang sedang tampil dan mengembalikan nama file-nya. */
export function downloadProjectsCsv(projects: Project[]): string {
  const filename = `clientpulse-proyek-${new Date().toISOString().slice(0, 10)}.csv`;
  const blob = new Blob([`\uFEFF${buildProjectsCsv(projects)}`], {
    type: "text/csv;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);

  return filename;
}
