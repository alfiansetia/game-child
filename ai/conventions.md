# Konvensi

## Bahasa dan konten
- Semua teks UI Bahasa Indonesia. Judul memakai huruf biasa, bukan capslock.
- Contoh yang benar: `Berikutnya`, `Acak`, `Dengarkan`, `Urut A-Z`.
- Dilarang menambahkan emoji/emoticon di teks, SVG, nama file, maupun komentar yang tampil ke user.

## Kode
- ES modules (`import`/`export`), tanpa framework/build.
- Dilarang `onclick="..."` inline di HTML/JS template. Gunakan:
  - `data-category="hewan"` untuk buka modul
  - `data-action="move" data-value="1"` untuk navigasi dan aksi lain
  - `data-say="teks"` untuk tombol suara
  - Penanganan terpusat di `js/app.js`, aksi khusus reading di `reading.js handleAction()`.
- Suara: panggil `speak(teks)` dari `js/speech.js`. Jangan panggil `speechSynthesis` langsung di modul.
- Huruf: suara selalu huruf kecil langsung (`a`, bukan `huruf besar A`). Tampilan mengikuti `letterCase`.
- Angka: label hanya nama (`Enam`), bukan `6 — Enam`. Visual besar sudah menunjukkan angka.
- CSS baru taruh di `css/style.css`. Ukuran tombol sentuh minimal ~56px. Nilai besar pakai `vh` agar muat layar laptop (contoh: `clamp(120px,24vh,190px)`).

## Visual hewan
- Sumber utama: `hewan/*.png`. `visual()` mengembalikan `<img class="animal-img" ...>`.
- `alt` wajib diisi nama hewan. Tambahkan `loading="lazy"`.
- Kategori memakai `hewan/kucing.png` sebagai ikon.
- Jangan mengembalikan ke SVG hewan kecuali user meminta eksplisit.

## State
- Tambah state baru di `js/store.js`, jangan bikin variabel global di modul.
- Mode acak: `letterOrder`, `numberOrder`, `animalOrder` berisi `'urut'` atau `'acak'`.
- Suku kata: `readingConsonant` (selalu huruf besar A-Z), `readingCase`, `readingVowelCase`.
