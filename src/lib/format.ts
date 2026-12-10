/**
 * Format angka ClientPulse.
 *
 * Sengaja tidak memakai `Intl.NumberFormat` agar hasil render server dan client
 * identik tanpa bergantung pada ICU browser. Semua nilai uang sudah berupa
 * bilangan bulat Rupiah di model domain.
 */
export function formatIDR(value: number): string {
  const rounded = Math.round(value);
  const sign = rounded < 0 ? "-" : "";
  const digits = Math.abs(rounded)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ".");

  return `${sign}Rp${digits}`;
}
