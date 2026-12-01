import { store } from '../store.js';
import { speak } from '../speech.js';

export const meta = { key:'reading', name:'Membaca', hint:'Mulai dari bunyi huruf', cls:'c-white', title:'Belajar Membaca', subtitle:'Dengarkan dan ikuti bunyinya' };
export const custom = true;

export const CONSONANTS = ['B','C','D','F','G','H','J','K','L','M','N','P','Q','R','S','T','V','W','X','Y','Z'];
export const VOWELS = ['A','I','U','E','O'];
const WORDS = ['BOLA','BUKU','MAMA','PAPA','SAPI','SUSU'];

// Dipanggil oleh app.js saat kategori reading dibuka
export function render(container, ui){
  container.innerHTML = `
    <div class="tabs" role="tablist">
      <button class="tab active" data-action="reading-tab" data-value="vowels">Vokal</button>
      <button class="tab" data-action="reading-tab" data-value="syllables">Suku kata</button>
      <button class="tab" data-action="reading-tab" data-value="words">Kata</button>
    </div><div id="reading-area"></div>`;
  show('vowels');
}

export function show(type){
  document.querySelectorAll('.tab').forEach(t=>t.classList.toggle('active', t.dataset.value===type));
  const area = document.getElementById('reading-area');
  if(!area) return;
  if(type==='vowels'){
    const fmt = s => store.readingVowelCase==='upper' ? s : s.toLowerCase();
    area.innerHTML = `<div class="lesson-card">
      <div class="reading-panel">
        <div class="case-toggle">
          <button class="case-btn ${store.readingVowelCase==='upper'?'active':''}" data-action="vowel-case" data-value="upper">Huruf Besar</button>
          <button class="case-btn ${store.readingVowelCase==='lower'?'active':''}" data-action="vowel-case" data-value="lower">Huruf Kecil</button>
        </div>
      </div>
      <div class="syllable-grid" style="max-width:460px">${VOWELS.map(x=>`<button class="syllable" data-say="${x}">${fmt(x)}</button>`).join('')}</div>
      <div class="lesson-actions" style="margin-top:20px"><button class="sound" data-say="A I U E O">Dengarkan Semua</button></div></div>`;
  } else if(type==='syllables'){
    renderSyllables(area);
  } else {
    const disp = w => store.readingCase==='upper' ? w : w.toLowerCase();
    area.innerHTML = `<div class="lesson-card">
      <div class="syllable-grid word-grid">${WORDS.map(x=>`<button class="syllable" data-say="${x}">${disp(x)}</button>`).join('')}</div></div>`;
  }
}

function fmtSyl(s){ return store.readingCase==='upper' ? s : s.toLowerCase(); }

function renderSyllables(area){
  const idx = CONSONANTS.indexOf(store.readingConsonant);
  const syls = VOWELS.map(v=>store.readingConsonant+v);
  const sylsDisp = syls.map(fmtSyl);
  area.innerHTML = `<div class="lesson-card">
    <div class="reading-panel">
      <div class="case-toggle">
        <button class="case-btn ${store.readingCase==='upper'?'active':''}" data-action="syllable-case" data-value="upper">Besar (B)</button>
        <button class="case-btn ${store.readingCase==='lower'?'active':''}" data-action="syllable-case" data-value="lower">Kecil (b)</button>
      </div>
      <div class="consonant-grid">${CONSONANTS.map(c=>{
        const d = store.readingCase==='upper'?c:c.toLowerCase();
        return `<button class="consonant ${c===store.readingConsonant?'active':''}" data-action="consonant" data-value="${c}">${d}</button>`;
      }).join('')}</div>
    </div>
    <div class="syllable-focus">${syls.map((s,i)=>`<button class="syllable" data-say="${s}">${sylsDisp[i]}</button>`).join('')}</div>
    <div class="mini-nav">
      <button class="mini-btn" data-action="consonant-step" data-value="-1" ${idx===0?'disabled':''}>Sebelumnya</button>
      <button class="mini-btn go" data-say="${syls.join(' ')}">Dengarkan Semua</button>
      <button class="mini-btn" data-action="consonant-step" data-value="1" ${idx===CONSONANTS.length-1?'disabled':''}>Berikutnya</button>
    </div>
  </div>`;
}

export function handleAction(action, value){
  if(action==='vowel-case'){ store.readingVowelCase=value; show('vowels'); return true; }
  if(action==='syllable-case'){ store.readingCase=value; show('syllables'); return true; }
  if(action==='consonant'){ store.readingConsonant=value; show('syllables'); speak(value); return true; }
  if(action==='consonant-step'){
    const i = CONSONANTS.indexOf(store.readingConsonant);
    store.readingConsonant = CONSONANTS[Math.max(0, Math.min(CONSONANTS.length-1, i+parseInt(value,10)))];
    show('syllables'); return true;
  }
  if(action==='reading-tab'){ show(value); return true; }
  return false;
}
