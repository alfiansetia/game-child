import { store } from '../store.js';

export const meta = { key:'animals', name:'Hewan', hint:'Kenali teman-teman hewan', cls:'c-blue', title:'Hewan', subtitle:'Kenali nama dan suara hewan' };

// Semua file PNG di folder hewan/ — nama file = nama hewan (kebab-case)
const FILES = [
'alpaka','angsa-putih','angsa','anjing-laut','anjing','ayam-betina','ayam-jantan','babi-hutan','babi','badak',
'bangau','bebek-liar','bebek','berang-berang-laut','beruang-cokelat','beruang-hitam','beruang-kutub','buaya','bunglon',
'burung-eksotis-1','burung-eksotis-2','burung-eksotis-3','burung-hantu','burung-pipit','cheetah','chinchilla','domba','elang',
'ferret','flamingo','gagak','gajah','hamster','harimau','hiu','hyena','ikan-badut','jerapah','kadal','kakatua',
'kalkun','kambing','kanguru','katak','kelinci','kerbau','kijang','koala','kobra','kodok',
'kucing','kuda-nil','kuda','kuntul','lumba-lumba','macan-tutul','marmut','merak','merpati','nuri',
'orca','panda-merah','panda','paus','penguin','piton','rajawali','rakun','rubah','rusa',
'salamander','sapi','serigala-abu','serigala','singa-laut','singa','tokek','tupai','ular','unta','zebra'
];

function pretty(n){
  return n.split('-').map(w=>w.charAt(0).toUpperCase()+w.slice(1)).join(' ');
}

export const items = FILES.map(f=>({
  name: pretty(f),
  file: `hewan/${f}.png`,
  desc: `Lihat gambar ${pretty(f)}`
}));

export function visual(item){ return `<img class="animal-img" src="${item.file}" alt="${item.name}" loading="lazy">`; }
export function label(item){ return item.name; }
export function speakText(item){ return item.name; }

export function controls(){
  return `
    <div class="reading-panel" style="margin-bottom:12px">
      <div class="case-toggle">
        <button class="case-btn ${store.animalOrder==='urut'?'active':''}" data-action="animal-order" data-value="urut">Urut</button>
        <button class="case-btn ${store.animalOrder==='acak'?'active':''}" data-action="animal-order" data-value="acak">Acak</button>
      </div>
    </div>`;
}

export function nextIndex(current, step){
  if(store.animalOrder==='acak'){
    let n;
    do{ n=Math.floor(Math.random()*items.length); }while(n===current);
    return n;
  }
  return Math.max(0, Math.min(items.length-1, current+step));
}
export function isSequential(){ return store.animalOrder!=='acak'; }
export function nextLabel(){ return store.animalOrder==='acak' ? 'Acak' : 'Berikutnya'; }
