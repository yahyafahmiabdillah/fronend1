import type { Project } from "@/types/project";

/**
 * Data demo ClientPulse.
 *
 * Sengaja berupa konstanta statis (tanpa `Date.now()` atau `Math.random()`)
 * supaya hasil render server dan client identik saat hydration.
 */
export const mockProjects: Project[] = [
  {
    id: "prj-001",
    name: "Dashboard Analitik Penjualan",
    clientName: "PT Rejeki Abadi Retail",
    category: "Web App",
    status: "In Progress",
    priority: "High",
    budget: 240_000_000,
    deadline: "2027-02-15",
    progress: 48,
    description:
      "Dashboard web untuk memantau performa penjualan lintas wilayah, margin produk, dan pencapaian target bulanan. Data ditarik dari ERP melalui API internal dan disajikan dalam grafik interaktif.",
    createdAt: "2026-12-02T10:15:00+07:00",
  },
  {
    id: "prj-002",
    name: "Aplikasi Absensi & Cuti Karyawan",
    clientName: "RS Bunda Sehat",
    category: "Mobile App",
    status: "In Progress",
    priority: "Low",
    budget: 120_000_000,
    deadline: "2027-03-31",
    progress: 26,
    description:
      "Aplikasi mobile absensi berbasis lokasi untuk 180 karyawan rumah sakit, lengkap dengan pengajuan cuti, persetujuan berjenjang, dan rekap payroll bulanan.",
    createdAt: "2026-11-25T14:05:00+07:00",
  },
  {
    id: "prj-003",
    name: "Aplikasi Kasir Multi-Cabang",
    clientName: "PT Sumber Pangan Nusantara",
    category: "Mobile App",
    status: "In Progress",
    priority: "High",
    budget: 185_000_000,
    deadline: "2027-01-30",
    progress: 72,
    description:
      "Aplikasi kasir Android untuk 24 cabang dengan sinkronisasi stok real-time, mode offline, dan rekap penjualan harian. Terintegrasi dengan printer thermal serta dashboard pemilik usaha.",
    createdAt: "2026-11-18T09:30:00+07:00",
  },
  {
    id: "prj-004",
    name: "Sistem Booking Klinik Terpadu",
    clientName: "Klinik Sehat Bersama",
    category: "Web App",
    status: "Review",
    priority: "High",
    budget: 150_000_000,
    deadline: "2026-12-19",
    progress: 88,
    description:
      "Platform reservasi dokter dan layanan klinik dengan jadwal real-time, pembayaran DP, dan pengingat WhatsApp. Saat ini dalam tahap review bersama tim operasional klinik.",
    createdAt: "2026-10-21T16:40:00+07:00",
  },
  {
    id: "prj-005",
    name: "Redesign Website Korporat",
    clientName: "PT Graha Mandiri Properti",
    category: "UI/UX Design",
    status: "Review",
    priority: "Medium",
    budget: 95_000_000,
    deadline: "2026-12-22",
    progress: 92,
    description:
      "Perombakan total situs perusahaan: riset pengguna, design system baru, dan 12 halaman responsif. Fokus pada kredibilitas merek dan kemudahan calon klien menemukan layanan.",
    createdAt: "2026-10-06T11:20:00+07:00",
  },
  {
    id: "prj-006",
    name: "Integrasi Payment Gateway",
    clientName: "Kopi Nusantara Digital",
    category: "API Integration",
    status: "Completed",
    priority: "Medium",
    budget: 65_000_000,
    deadline: "2026-11-30",
    progress: 100,
    description:
      "Integrasi Virtual Account dan e-wallet ke sistem e-commerce yang sudah berjalan, termasuk rekonsiliasi otomatis, webhook, dan halaman status pembayaran. Proyek sudah live.",
    createdAt: "2026-09-12T08:00:00+07:00",
  },
];

/**
 * Mengembalikan salinan baru data demo agar state tidak pernah memutasi
 * konstanta `mockProjects` secara langsung.
 */
export function createDemoProjects(): Project[] {
  return mockProjects.map((project) => ({ ...project }));
}
