import { store } from './store.js';
import { speak, openVoice, closeVoice, testVoice, saveVoiceFromUI, initVoices } from './speech.js';
import { animalSVG } from './icons.js';
import { iconSVG } from './icons.js';
import { modules, getModule } from './modules/registry.js';
import { soundIcon, backIcon, nextIcon, prevIcon } from './ui.js';
import * as readingModule from './modules/reading.js';

function $(id){ return document.getElementById(id); }

function renderHome(){
  $('home-grid').innerHTML = modules.map(m=>`
    <button class="category ${m.meta.cls}" data-category="${m.meta.key}" aria-label="Belajar ${m.meta.name}">
      <span class="art">${iconSVG(m.meta.key, animalSVG)}</span>
      <span><span class="name">${m.meta.name}</span><br><span class="hint">${m.meta.hint}</span></span>
    </button>`).join('');
}

function openCategory(key){
  const mod = getModule(key);
  if(!mod) return;
  store.activeCategory = key;
  $('home').classList.remove('active');
  $('lesson').classList.add('active');
  $('category-title').textContent = mod.meta.title;
  $('category-subtitle').textContent = mod.meta.subtitle;
  if(mod.custom){
    readingModule.render($('lesson-content'));
  } else {
    store.activeItems = mod.items;
    store.activeIndex = 0;
    renderItem(mod);
  }
  window.scrollTo({top:0, behavior:'smooth'});
}

function goHome(){
  if('speechSynthesis' in window) speechSynthesis.cancel();
  $('lesson').classList.remove('active');
  $('home').classList.add('active');
}

function currentModule(){ return getModule(store.activeCategory); }

function move(step){
  const mod = currentModule();
  if(!mod || mod.custom) return;
  if(mod.nextIndex){
    store.activeIndex = mod.nextIndex(store.activeIndex, step);
  } else {
    store.activeIndex = Math.max(0, Math.min(store.activeItems.length-1, store.activeIndex+step));
  }
  renderItem(mod);
}

function renderItem(mod){
  mod = mod || currentModule();
  if(!mod || mod.custom) return;
  const item = store.activeItems[store.activeIndex];
  const visual = mod.visual(item);
  const label = mod.label(item);
  const say = mod.speakText(item);
  const controls = mod.controls ? mod.controls(item) : '';
  let nextLabel = 'Berikutnya', prevDis = '', nextDis = '';
  if(mod.nextLabel){
    nextLabel = mod.nextLabel();
    const seq = mod.isSequential ? mod.isSequential() : true;
    prevDis = seq && store.activeIndex===0 ? 'disabled' : '';
    nextDis = seq && store.activeIndex===store.activeItems.length-1 ? 'disabled' : '';
  } else {
    prevDis = store.activeIndex===0 ? 'disabled' : '';
    nextDis = store.activeIndex===store.activeItems.length-1 ? 'disabled' : '';
  }
  $('lesson-content').innerHTML = `
    ${controls}
    <div class="lesson-card">
      <div class="lesson-visual">${visual}</div>
      <div class="lesson-name">${label}</div>
      ${item.desc ? `<div class="lesson-desc">${item.desc}</div>` : ``}
      <div class="lesson-actions">
        <button class="sound" data-say="${say}">${soundIcon} Dengarkan</button>
      </div>
    </div>
    <div class="nav-row">
      <button class="nav-btn" data-action="move" data-value="-1" ${prevDis}>${prevIcon} Sebelumnya</button>
      <span class="counter">${store.activeIndex+1} / ${store.activeItems.length}</span>
      <button class="nav-btn primary" data-action="move" data-value="1" ${nextDis}>${nextLabel} ${nextIcon}</button>
    </div>`;
}

// Delegasi klik global: tanpa onclick inline
document.addEventListener('click', (e)=>{
  if(e.target.id==='voice-backdrop'){ closeVoice(); return; }
  const sayEl = e.target.closest('[data-say]');
  if(sayEl){ speak(sayEl.dataset.say); return; }

  const catEl = e.target.closest('[data-category]');
  if(catEl){ openCategory(catEl.dataset.category); return; }

  const actEl = e.target.closest('[data-action]');
  if(!actEl) return;
  const action = actEl.dataset.action;
  const value = actEl.dataset.value;

  if(action==='go-home') goHome();
  else if(action==='open-voice') openVoice();
  else if(action==='close-voice') closeVoice();
  else if(action==='test-voice') testVoice();
  else if(action==='move') move(parseInt(value,10));
  else if(action==='letter-case'){ store.letterCase=value; renderItem(); }
  else if(action==='letter-order'){ store.letterOrder=value; renderItem(); }
  else if(action==='number-order'){ store.numberOrder=value; renderItem(); }
  else if(action==='animal-order'){ store.animalOrder=value; renderItem(); }
  else if(action==='shape-order'){ store.shapeOrder=value; renderItem(); }
  else if(action==='hijaiyyah-order'){ store.hijaiyyahOrder=value; renderItem(); }
  else if(readingModule.handleAction(action, value)){ /* ditangani modul reading */ }
});

document.addEventListener('change', (e)=>{
  if(e.target.id==='voice-select') saveVoiceFromUI();
});
document.addEventListener('input', (e)=>{
  if(e.target.id==='rate' || e.target.id==='pitch') saveVoiceFromUI();
});

document.addEventListener('keydown', (e)=>{
  if(!$('lesson').classList.contains('active')) return;
  if(store.activeCategory==='reading') return;
  if(e.key==='ArrowRight') move(1);
  if(e.key==='ArrowLeft') move(-1);
});

renderHome();
initVoices();
