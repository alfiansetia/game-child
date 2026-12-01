# LittleSteps — Struktur Modul

Tanpa emoticon. Tanpa framework build. ES modules murni agar gampang dibuka dan gampang dikembangkan.

## Struktur
```
index.html          -> shell saja, tanpa logika
css/style.css       -> semua tampilan
js/app.js           -> router + render umum + delegasi klik
js/store.js         -> state global (kategori aktif, huruf besar/kecil, acak, dsb)
js/speech.js        -> Web Speech API + pengaturan suara (tersimpan di localStorage)
js/icons.js         -> semua SVG hewan, bentuk, ikon kategori
js/ui.js            -> ikon tombol kecil
js/modules/
  registry.js       -> DAFTAR MODUL, tambah modul baru cukup edit 2 baris di sini
  animals.js        -> contoh modul list
  shapes.js
  colors.js
  numbers.js
  letters.js        -> contoh modul list + kontrol khusus (Besar/Kecil, Urut/Acak)
  reading.js        -> contoh modul custom (tab Vokal / Suku kata B-Z / Kata)
```

## Cara tambah modul baru (misal Kendaraan)
1. Buat `js/modules/vehicles.js`:
```js
export const meta = { key:'vehicles', name:'Kendaraan', hint:'...', cls:'c-blue', title:'Kendaraan', subtitle:'...' };
export const items = [{name:'Mobil'}, {name:'Motor'}];
export function visual(item){ return `<span class="big-letter">${item.name[0]}</span>`; }
export function label(item){ return item.name; }
export function speakText(item){ return item.name; }
// opsional: export function controls(item){ return `...`; }
```
2. Daftarkan di `js/modules/registry.js`:
```js
import * as vehicles from './vehicles.js';
export const modules = [animals, shapes, colors, numbers, letters, reading, vehicles];
```
3. Selesai. Home, navigasi Sebelumnya/Berikutnya, suara, dan keyboard langsung jalan.

Untuk tampilan khusus (seperti reading yang punya tab), tambah `export const custom = true;` lalu `export function render(container){...}` dan `export function handleAction(action, value){...}`.

## Aturan
- Dilarang emoticon/emoji di kode dan konten. Pakai SVG di `js/icons.js`.
- Suara lewat `speak(teks)` dari `js/speech.js`, jangan panggil `speechSynthesis` langsung.
- Interaksi pakai `data-action` + `data-say` + `data-category`, jangan `onclick` inline.
