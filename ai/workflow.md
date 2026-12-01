# Alur Kerja Wajib AI

Ikuti urutan ini setiap mengerjakan tugas, sekecil apapun.

## 1. Pahami dulu
- Baca `ai/README.md` + file relevan (`structure.md` bila tambah modul, `conventions.md` bila ubah UI).
- Baca file yang akan diubah sebelum edit. Jangan menebak isi file.

## 2. Ubah minimal
- Edit file yang ada dulu, jangan buat file baru kecuali untuk modul baru atau instruksi di `ai/`.
- Satu perubahan satu tujuan. Jangan mencampur refactor besar dengan perbaikan kecil.
- Setelah hapus elemen/fungsi (misal dots, header, hero), hapus juga referensi JS-nya agar tidak error `null`.

## 3. Verifikasi (wajib)
```bash
# dari folder game-child
for f in js/app.js js/store.js js/speech.js js/icons.js js/ui.js js/modules/*.js; do node --check "$f"; done
python3 -c "import pathlib; s=(pathlib.Path('index.html').read_text()+pathlib.Path('js/modules/animals.js').read_text()); print('emoji:', any(0x1F300<=ord(c)<=0x1FAFF for c in s))"
```
- Semua `node --check` harus OK.
- Tidak boleh ada emoji (rentang U+1F300–U+1FAFF).
- Tidak boleh ada `onclick=` inline baru.
- Pastikan `js/modules/registry.js` tetap valid setelah tambah modul.

## 4. Uji manual (sebutkan ke user)
- Buka `index.html`: Home tampil, tiap modul terbuka.
- Modul list: tombol Sebelumnya/Berikutnya terlihat di layar laptop tanpa scroll jauh.
- Modul Hewan: gambar PNG tampil + `alt` benar + counter `X / 78`.
- Huruf: toggle 1 baris (Besar/Kecil/Urut/Acak) tetap 1 baris di HP.
- Suara: Dengarkan bersuara langsung (huruf kecil, angka = nama, hewan = nama).
- Pengaturan suara (tombol gerigi): ganti suara tersimpan setelah refresh.

## 5. Lapor singkat
- Tulis file yang diubah + perilaku baru dalam 3-8 baris.
- Jangan menampilkan kode panjang kecuali diminta.
- Jika ragu antara 2 pilihan (misal SVG vs PNG), tanya user dengan opsi jelas, jangan berasumsi.
