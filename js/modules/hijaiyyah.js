import { store } from '../store.js';

export const meta = { key:'hijaiyyah', name:'Hijaiyyah', hint:'Huruf Arab Alif sampai Ya', cls:'c-teal', title:'Hijaiyyah', subtitle:'Kenali huruf Arab Alif sampai Ya' };

// 28 huruf hijaiyyah urutan Alif Ba Ta (standar belajar anak Indonesia)
export const items = [
  {name:'Alif', arab:'ا'},
  {name:'Ba', arab:'ب'},
  {name:'Ta', arab:'ت'},
  {name:'Tsa', arab:'ث'},
  {name:'Jim', arab:'ج'},
  {name:'Ha', arab:'ح'},
  {name:'Kha', arab:'خ'},
  {name:'Dal', arab:'د'},
  {name:'Dzal', arab:'ذ'},
  {name:'Ra', arab:'ر'},
  {name:'Zai', arab:'ز'},
  {name:'Sin', arab:'س'},
  {name:'Syin', arab:'ش'},
  {name:'Shad', arab:'ص'},
  {name:'Dhad', arab:'ض'},
  {name:'Tha', arab:'ط'},
  {name:'Zha', arab:'ظ'},
  {name:'Ain', arab:'ع'},
  {name:'Ghain', arab:'غ'},
  {name:'Fa', arab:'ف'},
  {name:'Qaf', arab:'ق'},
  {name:'Kaf', arab:'ك'},
  {name:'Lam', arab:'ل'},
  {name:'Mim', arab:'م'},
  {name:'Nun', arab:'ن'},
  {name:'Wawu', arab:'و'},
  {name:'Ha', arab:'ه'},
  {name:'Ya', arab:'ي'},
];

export function visual(item){ return `<span class="big-hijaiyyah" lang="ar" dir="rtl">${item.arab}</span>`; }
export function label(item){ return item.name; }
// Suara memakai nama Indonesia (Alif, Ba, ...) agar jelas di suara id-ID
export function speakText(item){ return item.name; }

export function controls(){
  return `
    <div class="reading-panel" style="margin-bottom:12px">
      <div class="case-toggle">
        <button class="case-btn ${store.hijaiyyahOrder==='urut'?'active':''}" data-action="hijaiyyah-order" data-value="urut">Urut</button>
        <button class="case-btn ${store.hijaiyyahOrder==='acak'?'active':''}" data-action="hijaiyyah-order" data-value="acak">Acak</button>
      </div>
    </div>`;
}

export function nextIndex(current, step){
  if(store.hijaiyyahOrder==='acak'){
    let n;
    do{ n=Math.floor(Math.random()*items.length); }while(n===current);
    return n;
  }
  return Math.max(0, Math.min(items.length-1, current+step));
}
export function isSequential(){ return store.hijaiyyahOrder!=='acak'; }
export function nextLabel(){ return store.hijaiyyahOrder==='acak' ? 'Acak' : 'Berikutnya'; }
