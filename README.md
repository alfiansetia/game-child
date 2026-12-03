# LittleSteps — Belajar Sambil Bermain

Aplikasi belajar anak (TK / awal SD) berbahasa Indonesia: Hewan, Bentuk, Warna, Angka, Huruf, Hijaiyyah, dan Membaca. Tanpa emoticon, ringan, jalan offline, dan mudah ditambah modul baru.

## Fitur
- **6 modul**: Hewan (78 gambar PNG), Bentuk, Warna, Angka 0-10, Huruf A-Z, Hijaiyyah (28 huruf Alif-Ya), Membaca (Vokal / Suku kata konsonan B-Z / Kata).
- **Huruf besar/kecil**: toggle Besar/Kecil di modul Huruf dan Suku kata.
- **Mode acak**: Huruf, Angka, Hewan, Bentuk, dan Hijaiyyah punya opsi Urut/Acak. Tombol Berikutnya berubah jadi Acak saat mode acak aktif.
- **Suara Bahasa Indonesia**: Web Speech API + pengaturan suara (tombol gerigi kanan bawah) — pilih suara, kecepatan, nada, tersimpan di `localStorage`.
- **Ramah anak**: tombol dan huruf besar, satu ketuk satu bunyi, navigasi keyboard kiri/kanan, muat di layar laptop tanpa scroll jauh.

## Cara jalan
ES modules butuh server HTTP (tidak bisa `file://` langsung):

```bash
cd game-child
python3 -m http.server 8000
# buka http://localhost:8000
```

atau pakai `npx serve .`.

## Struktur
```
index.html            -> shell saja (tanpa logika inline)
css/style.css         -> seluruh tampilan
js/app.js             -> router home/lesson, render umum, delegasi klik
js/store.js           -> state global
js/speech.js          -> speak() + pengaturan suara
js/icons.js           -> SVG bentuk & ikon (tanpa emoji)
js/ui.js              -> ikon tombol kecil
js/modules/
  registry.js         -> daftar modul (tambah modul cukup edit sini)
  animals.js          -> 78 hewan dari hewan/*.png + Urut/Acak
  shapes.js / colors.js / numbers.js / letters.js / hijaiyyah.js
  reading.js          -> tab Vokal / Suku kata / Kata
hewan/*.png           -> gambar hewan (nama file kebab-case)
ai/                   -> aturan kerja AI (wajib dibaca sebelum ubah kode)
littlesteps-demo.html -> referensi awal (arsip)
```

## Tambah hewan baru
1. Taruh PNG di `hewan/`, misal `hewan/koala-bayi.png`.
2. Tambahkan nama filenya (tanpa `.png`) ke array `FILES` di `js/modules/animals.js`.
3. Nama tampil otomatis dari nama file (`koala-bayi` → `Koala Bayi`).

## Tambah modul baru (misal Kendaraan)
1. Buat `js/modules/vehicles.js` mengikuti kontrak modul list (lihat `ai/structure.md`).
2. Daftarkan di `js/modules/registry.js`: 1 baris import + 1 baris array.
3. Selesai — home, navigasi, suara, dan keyboard langsung jalan.

## Aturan main
- Dilarang emoticon/emoji di UI dan materi.
- Tanpa `onclick` inline — pakai `data-category`, `data-action`, `data-say`.
- Suara hanya lewat `speak()` dari `js/speech.js`.
- Detail lengkap: baca `ai/README.md` dulu.
