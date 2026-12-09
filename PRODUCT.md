# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Pemilik studio dan project manager di agensi digital kecil (2–15 orang) yang menangani sekitar 6–30 proyek aktif dari banyak klien sekaligus. Mereka bekerja terutama di desktop pada jam kerja, berpindah cepat antara triase pagi, rapat klien, dan pengecekan budget atau deadline. Kebutuhan utamanya adalah jawaban dalam hitungan detik: proyek mana yang berisiko, apa yang jatuh tempo, dan bagaimana kondisi keuangan portofolio.

## Product Purpose

ClientPulse menyatukan status proyek, prioritas, progress, budget Rupiah, dan deadline dalam satu dashboard operasional. Sebagai proyek portofolio, keberhasilannya adalah membuktikan kualitas desain dan engineering melalui alur yang terasa seperti produk nyata, dengan data demo yang jujur dan jelas.

## Positioning

ClientPulse bukan CRM atau alat kolaborasi serba bisa. Fokusnya adalah pandangan operasional harian agensi: satu layar untuk memutuskan proyek mana yang perlu perhatian, bukan tempat menyimpan seluruh percakapan klien.

## Operating Context

Penggunaan desktop-first di siang hari dengan mode terang, dan malam hari dengan mode gelap. Antarmuka berbahasa Indonesia, nominal dalam Rupiah, tanggal dalam format `YYYY-MM-DD`, dan persentase progress 0–100. Alur utama: memindai portofolio, memfilter dan mengurutkan proyek, membuka detail, lalu mengubah status atau data proyek.

## Capabilities and Constraints

Operasi proyek lokal: tambah, ubah, hapus, ubah status, dan reset ke data demo. Filter berdasarkan status, prioritas, dan kategori; urutkan berdasarkan terbaru, budget tertinggi, atau deadline terdekat. Data bertahan di `localStorage` dan aman terhadap hydration mismatch. Tidak ada backend, autentikasi, multi-pengguna, atau sinkronisasi cloud. Data awal berisi enam proyek mock. Target aksesibilitas WCAG 2.2 AA.

## Brand Commitments

Nama ClientPulse. Nada tenang, presisi, dan tanpa hype. Antarmuka harus terasa seperti alat kerja yang dibuat dengan sengaja, bukan template dashboard generik. Arah visual Operate-mode dan pilihan tipografi/palet yang diminta pengguna bersifat mengikat dan dicatat di `DESIGN.md`.

## Evidence on Hand

Enam proyek demo realistis di `src/data/mockProjects.ts`. Tidak ada klien nyata, testimoni, logo, metrik bisnis, atau studi kasus. Jangan mengarang bukti komersial atau mengklaim data demo sebagai data pelanggan sungguhan.

## Product Principles

1. **Jawaban sebelum eksplorasi.** Informasi yang paling menentukan keputusan tampil lebih dulu; detail menyusul.
2. **Angka yang bisa dipercaya.** Rupiah, tanggal, persentase, dan hitungan selalu tepat, sejajar, dan mudah dibandingkan.
3. **Tenang tetapi waspada.** Warna dipakai untuk membawa makna, bukan mengisi ruang; risiko harus terlihat tanpa membuat layar berteriak.
4. **State yang jujur.** Kosong, memuat, galat, dan data demo ditampilkan apa adanya, bukan disamarkan.
5. **Demo yang jujur.** Data sintetis tidak boleh menyamar sebagai bukti nyata.

## Accessibility & Inclusion

Target WCAG 2.2 AA: teks tubuh minimal 4.5:1, teks besar dan batas kontrol minimal 3:1, fokus keyboard selalu terlihat, status tidak pernah disampaikan lewat warna saja, target sentuh minimal 44×44 px, dan animasi menghormati `prefers-reduced-motion`.
