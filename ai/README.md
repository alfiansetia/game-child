# Aturan AI — LittleSteps

Baca file ini dulu sebelum mengerjakan apapun di repo ini.

## Dokumen
1. `project.md` — tujuan, pengguna, batasan produk.
2. `structure.md` — struktur folder + cara tambah modul.
3. `conventions.md` — gaya kode, bahasa, visual, suara.
4. `workflow.md` — cara kerja yang wajib diikuti AI.

## Prinsip cepat
- Bahasa UI dan komentar: Bahasa Indonesia.
- Dilarang emoticon/emoji di kode, UI, dan konten belajar. Gambar hanya SVG di `js/icons.js` atau PNG di `hewan/`.
- Vanilla ES modules, tanpa build step. `index.html` hanya shell.
- Semua interaksi pakai delegasi `data-action` / `data-say` / `data-category`. Dilarang `onclick` inline.
- Suara hanya lewat `speak()` dari `js/speech.js`.
- Utamakan tombol besar, muat di layar laptop tanpa scroll untuk tombol Next.
- Setiap selesai ubah kode: `node --check` + cek tidak ada emoji + pastikan tidak ada referensi fungsi yang dihapus.
