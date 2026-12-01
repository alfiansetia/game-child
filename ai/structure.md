# Struktur

```
index.html            -> shell saja, load css/style.css + js/app.js (type=module)
css/style.css         -> seluruh tampilan
js/app.js             -> bootstrap, router home/lesson, render umum, delegasi klik global
js/store.js           -> state: activeItems/Index/Category, letterCase, letterOrder,
                         numberOrder, animalOrder, readingConsonant/Case/VowelCase
js/speech.js          -> speak(), daftar suara, simpan voiceURI/rate/pitch
js/icons.js           -> animalSVG(), shapeSVG(), iconSVG() (SVG saja, tanpa emoji)
js/ui.js              -> potongan ikon tombol kecil
js/modules/
  registry.js         -> SATU-SATUNYA tempat mendaftarkan modul
  animals.js          -> list dari FILES (hewan/*.png) + kontrol Urut/Acak
  shapes.js           -> list statis + visual SVG
  colors.js           -> list statis
  numbers.js          -> list 0-10 + kontrol Urut/Acak, label = nama saja
  letters.js          -> A-Z + kontrol 1 baris: Besar/Kecil + Urut/Acak
  reading.js          -> custom: tab Vokal / Suku kata (konsonan B-Z + Besar/Kecil) / Kata
hewan/*.png           -> sumber gambar hewan, nama file kebab-case
ai/*.md               -> aturan ini
```

## Kontrak modul list (animals, shapes, colors, numbers, letters)
```js
export const meta = { key, name, hint, cls, title, subtitle };
export const items = [...];
export function visual(item) {}
export function label(item) {}
export function speakText(item) {}
export function controls(item) {}        // opsional, HTML di atas kartu
export function nextIndex(cur, step) {}  // opsional, untuk mode Acak
export function isSequential() {}        // opsional
export function nextLabel() {}           // opsional
```

## Kontrak modul custom (reading)
```js
export const meta = {...};
export const custom = true;
export function render(container) {}
export function handleAction(action, value) {} // return true jika ditangani
```

## Cara tambah modul baru
1. Buat `js/modules/namabaru.js` mengikuti kontrak di atas.
2. Tambah 2 baris di `js/modules/registry.js`: 1 import + 1 entri array.
3. Jangan ubah `app.js` kecuali butuh aksi global baru. Aksi modul ditangani di `handleAction` modul itu sendiri.
