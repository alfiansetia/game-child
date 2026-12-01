export const meta = { key:'numbers', name:'Angka', hint:'Belajar berhitung', cls:'c-pink', title:'Angka', subtitle:'Ayo kenali angka' };

import { store } from '../store.js';

export const items = [
  {name:'Nol', value:'0'},{name:'Satu', value:'1'},{name:'Dua', value:'2'},
  {name:'Tiga', value:'3'},{name:'Empat', value:'4'},{name:'Lima', value:'5'},
  {name:'Enam', value:'6'},{name:'Tujuh', value:'7'},{name:'Delapan', value:'8'},
  {name:'Sembilan', value:'9'},{name:'Sepuluh', value:'10'},
];

export function visual(item){ return `<span class="big-number">${item.value}</span>`; }
export function label(item){ return item.name; }
export function speakText(item){ return item.name; }

export function controls(){
  return `
    <div class="reading-panel" style="margin-bottom:12px">
      <div class="case-toggle">
        <button class="case-btn ${store.numberOrder==='urut'?'active':''}" data-action="number-order" data-value="urut">Urut 0-10</button>
        <button class="case-btn ${store.numberOrder==='acak'?'active':''}" data-action="number-order" data-value="acak">Acak</button>
      </div>
    </div>`;
}

export function nextIndex(current, step){
  if(store.numberOrder==='acak'){
    let n;
    do{ n=Math.floor(Math.random()*items.length); }while(n===current);
    return n;
  }
  return Math.max(0, Math.min(items.length-1, current+step));
}
export function isSequential(){ return store.numberOrder!=='acak'; }
export function nextLabel(){ return store.numberOrder==='acak' ? 'Acak' : 'Berikutnya'; }
