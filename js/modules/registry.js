import * as animals from './animals.js';
import * as shapes from './shapes.js';
import * as colors from './colors.js';
import * as numbers from './numbers.js';
import * as letters from './letters.js';
import * as reading from './reading.js';
import * as hijaiyyah from './hijaiyyah.js';

// Daftarkan modul baru cukup tambah 1 baris import + 1 baris di array ini.
// Contoh modul baru: buat file js/modules/vehicles.js lalu tambah di sini.
export const modules = [animals, shapes, colors, numbers, letters, reading, hijaiyyah];

export function getModule(key){ return modules.find(m=>m.meta.key===key); }
