let voiceURI = localStorage.getItem('ls_voiceURI') || '';
let voiceRate = parseFloat(localStorage.getItem('ls_rate') || '0.82');
let voicePitch = parseFloat(localStorage.getItem('ls_pitch') || '1.05');

export function getSettings(){ return { voiceURI, voiceRate, voicePitch }; }
export function getVoices(){ return ('speechSynthesis' in window) ? speechSynthesis.getVoices() : []; }

export function pickVoice(){
  const vs = getVoices();
  if(!vs.length) return null;
  return vs.find(v=>v.voiceURI===voiceURI) || vs.find(v=>v.lang && v.lang.toLowerCase().startsWith('id')) || vs[0];
}

export function speak(text){
  if(!('speechSynthesis' in window)){ alert('Browser ini belum mendukung suara.'); return; }
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang='id-ID'; u.rate=voiceRate; u.pitch=voicePitch;
  const v = pickVoice();
  if(v){ u.voice=v; u.lang=v.lang; }
  speechSynthesis.speak(u);
}

export function refreshVoiceList(){
  const sel = document.getElementById('voice-select');
  if(!sel) return;
  const vs = getVoices();
  if(!vs.length){ sel.innerHTML = '<option>Memuat suara...</option>'; return; }
  const idVoices = vs.filter(v=>v.lang && v.lang.toLowerCase().startsWith('id'));
  const others = vs.filter(v=>!(v.lang && v.lang.toLowerCase().startsWith('id')));
  const ordered = [...idVoices, ...others];
  const current = pickVoice();
  sel.innerHTML = ordered.map(v=>`<option value="${v.voiceURI}" ${current && v.voiceURI===current.voiceURI?'selected':''}>${v.name} (${v.lang})${v.default?' - bawaan':''}</option>`).join('');
  if(!voiceURI && idVoices.length){ voiceURI = idVoices[0].voiceURI; localStorage.setItem('ls_voiceURI', voiceURI); }
}

export function saveVoiceFromUI(){
  const sel = document.getElementById('voice-select');
  voiceURI = sel.value;
  voiceRate = parseFloat(document.getElementById('rate').value);
  voicePitch = parseFloat(document.getElementById('pitch').value);
  document.getElementById('rate-val').textContent = voiceRate.toFixed(2);
  document.getElementById('pitch-val').textContent = voicePitch.toFixed(2);
  localStorage.setItem('ls_voiceURI', voiceURI);
  localStorage.setItem('ls_rate', String(voiceRate));
  localStorage.setItem('ls_pitch', String(voicePitch));
}

export function openVoice(){
  document.getElementById('voice-backdrop').classList.add('open');
  refreshVoiceList();
  document.getElementById('rate').value = voiceRate;
  document.getElementById('pitch').value = voicePitch;
  document.getElementById('rate-val').textContent = voiceRate.toFixed(2);
  document.getElementById('pitch-val').textContent = voicePitch.toFixed(2);
}

export function closeVoice(){ document.getElementById('voice-backdrop').classList.remove('open'); }
export function testVoice(){ speak('Halo, ini contoh suara untuk belajar. A ba ca da.'); }

export function initVoices(){
  if(!('speechSynthesis' in window)) return;
  speechSynthesis.onvoiceschanged = ()=>refreshVoiceList();
  setTimeout(()=>refreshVoiceList(), 500);
}
