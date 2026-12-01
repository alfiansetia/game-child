export const meta = { key:'colors', name:'Warna', hint:'Kenali warna di sekitar kita', cls:'c-green', title:'Warna', subtitle:'Kenali warna-warna' };

export const items = [
  {name:'Merah', color:'#E0635E', desc:'Seperti buah apel'},
  {name:'Biru', color:'#5E92CC', desc:'Seperti langit yang cerah'},
  {name:'Kuning', color:'#E5B83E', desc:'Seperti matahari pagi'},
  {name:'Hijau', color:'#63A06B', desc:'Seperti daun di taman'},
  {name:'Ungu', color:'#8F7AC0', desc:'Seperti bunga anggrek'},
  {name:'Oranye', color:'#E68A4B', desc:'Seperti buah jeruk'},
];

export function visual(item){ return `<span class="color-dot" style="background:${item.color}"></span>`; }
export function label(item){ return item.name; }
export function speakText(item){ return item.name; }
