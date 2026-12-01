import { shapeSVG } from '../icons.js';
import { store } from '../store.js';

export const meta = { key:'shapes', name:'Bentuk', hint:'Lingkaran, kotak, dan lainnya', cls:'c-yellow', title:'Bentuk', subtitle:'Kenali berbagai bentuk' };

export const items = [
  {name:'Lingkaran', kind:'Lingkaran', color:'#6C9DCC'},
  {name:'Persegi', kind:'Persegi', color:'#E9A44A'},
  {name:'Persegi panjang', kind:'Persegi panjang', color:'#6BB07A'},
  {name:'Segitiga', kind:'Segitiga', color:'#9A83C7'},
  {name:'Bintang', kind:'Bintang', color:'#E9C65F'},
  {name:'Hati', kind:'Hati', color:'#E07A8A'},
  {name:'Oval', kind:'Oval', color:'#5E9BCC'},
  {name:'Trapesium', kind:'Trapesium', color:'#D08A4E'},
  {name:'Jajar Genjang', kind:'Jajar Genjang', color:'#4FA89B'},
  {name:'Belah Ketupat', kind:'Belah Ketupat', color:'#B678D0'},
  {name:'Layang-layang', kind:'Layang-layang', color:'#E88BB0'},
  {name:'Segi Lima', kind:'Segi Lima', color:'#6BAE7B'},
  {name:'Segi Enam', kind:'Segi Enam', color:'#5E92CC'},
  {name:'Bulan', kind:'Bulan', color:'#D9A83E'},
  {name:'Panah', kind:'Panah', color:'#E68A4B'},
];

export function visual(item){ return shapeSVG(item.kind, item.color); }
export function label(item){ return item.name; }
export function speakText(item){ return item.name; }

export function controls(){
  return `
    <div class="reading-panel" style="margin-bottom:12px">
      <div class="case-toggle">
        <button class="case-btn ${store.shapeOrder==='urut'?'active':''}" data-action="shape-order" data-value="urut">Urut</button>
        <button class="case-btn ${store.shapeOrder==='acak'?'active':''}" data-action="shape-order" data-value="acak">Acak</button>
      </div>
    </div>`;
}

export function nextIndex(current, step){
  if(store.shapeOrder==='acak'){
    let n;
    do{ n=Math.floor(Math.random()*items.length); }while(n===current);
    return n;
  }
  return Math.max(0, Math.min(items.length-1, current+step));
}
export function isSequential(){ return store.shapeOrder!=='acak'; }
export function nextLabel(){ return store.shapeOrder==='acak' ? 'Acak' : 'Berikutnya'; }
