import { shapeSVG } from '../icons.js';

export const meta = { key:'shapes', name:'Bentuk', hint:'Lingkaran, kotak, dan lainnya', cls:'c-yellow', title:'Bentuk', subtitle:'Kenali berbagai bentuk' };

export const items = [
  {name:'Lingkaran', kind:'Lingkaran', color:'#6C9DCC'},
  {name:'Persegi', kind:'Persegi', color:'#E9A44A'},
  {name:'Persegi panjang', kind:'Persegi panjang', color:'#6BB07A'},
  {name:'Segitiga', kind:'Segitiga', color:'#9A83C7'},
  {name:'Bintang', kind:'Bintang', color:'#E9C65F'},
  {name:'Hati', kind:'Hati', color:'#E07A8A'},
];

export function visual(item){ return shapeSVG(item.kind, item.color); }
export function label(item){ return item.name; }
export function speakText(item){ return item.name; }
