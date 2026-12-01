import { store } from '../store.js';

export const meta = { key:'letters', name:'Huruf', hint:'Huruf besar dan kecil', cls:'c-purple', title:'Huruf', subtitle:'Kenali huruf besar dan kecil' };

export const items = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(v=>({name:v, value:v, small:v.toLowerCase()}));

// Kontrol khusus huruf: Besar/Kecil + Urut/Acak dalam 1 baris
export function controls(item){
  return `
    <div class="reading-panel" style="margin-bottom:18px">
      <div class="case-toggle four">
        <button class="case-btn ${store.letterCase==='upper'?'active':''}" data-action="letter-case" data-value="upper">Besar (${item.value})</button>
        <button class="case-btn ${store.letterCase==='lower'?'active':''}" data-action="letter-case" data-value="lower">Kecil (${item.small})</button>
        <button class="case-btn ${store.letterOrder==='urut'?'active':''}" data-action="letter-order" data-value="urut">Urut A-Z</button>
        <button class="case-btn ${store.letterOrder==='acak'?'active':''}" data-action="letter-order" data-value="acak">Acak</button>
      </div>
    </div>`;
}

export function visual(item){
  const ch = store.letterCase==='upper' ? item.value : item.small;
  return `<span class="big-letter">${ch}</span>`;
}
export function label(item){ return store.letterCase==='upper' ? item.value : item.small; }
// Suara selalu huruf langsung kecil, tanpa kata "besar"
export function speakText(item){ return item.small; }

export function nextIndex(current, step){
  if(store.letterOrder==='acak'){
    let n;
    do{ n=Math.floor(Math.random()*items.length); }while(n===current);
    return n;
  }
  return Math.max(0, Math.min(items.length-1, current+step));
}
export function isSequential(){ return store.letterOrder!=='acak'; }
export function nextLabel(){ return store.letterOrder==='acak' ? 'Acak' : 'Berikutnya'; }
