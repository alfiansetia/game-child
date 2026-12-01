# Proyek LittleSteps

Aplikasi belajar anak (TK / awal SD): Hewan, Bentuk, Warna, Angka, Huruf, Membaca (Vokal / Suku kata B-Z / Kata).

## Pengguna
- Anak 3-7 tahun, tombol harus besar, teks besar, satu ketuk satu bunyi.
- Orang tua / guru mendampingi, butuh pengaturan suara.

## Batasan produk (tidak boleh dilanggar)
1. Tanpa emoticon/emoji dimanapun di UI dan materi.
2. Offline-first: tidak ada dependensi CDN wajib. Semua jalan dari file lokal.
3. Bahasa Indonesia (`lang="id"`, TTS `id-ID`).
4. Muat di layar laptop: kartu + tombol Sebelumnya/Berikutnya harus terlihat tanpa scroll jauh.
5. Aksesibel: `aria-label` pada tombol ikon, `alt` pada tiap gambar hewan.

## Status teknis
- `index.html` + `css/style.css` + `js/` murni, tidak ada bundler.
- Modul terdaftar di `js/modules/registry.js`.
- Hewan memakai PNG dari `hewan/*.png` (78 file). Nama tampil diambil dari nama file.
- Suara: Web Speech API + pilihan suara/kecepatan/nada tersimpan di `localStorage`.
