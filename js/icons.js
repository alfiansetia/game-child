export function animalSVG(kind){
  const wrap = (inner, bg) =>
    `<svg class="animal" viewBox="0 0 200 200" role="img" aria-hidden="true"><circle cx="100" cy="100" r="86" fill="${bg}"/><ellipse cx="100" cy="160" rx="62" ry="9" fill="#253449" opacity=".08"/>${inner}</svg>`;
  const eye = (x,y,r=3.5)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#253449"/><circle cx="${x+1}" cy="${y-1}" r="${(r*0.35).toFixed(1)}" fill="#fff"/>`;
  const legs4 = (xs,y=136,w=10,h=22,c='#5A4A3A')=>xs.map(x=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${c}"/>`).join('');

  if(kind==='Kucing') return wrap(`
    <path d="M52 118 Q34 112 36 92 Q48 100 56 110" stroke="#E59A4E" stroke-width="9" fill="none" stroke-linecap="round"/>
    <ellipse cx="100" cy="122" rx="42" ry="26" fill="#F5AB5E"/>
    <path d="M70 104 L74 138 M88 102 L90 140 M112 102 L112 140" stroke="#D08A3E" stroke-width="5" stroke-linecap="round"/>
    ${legs4([66,84,108,126],138,10,20,'#E59A4E')}
    <circle cx="146" cy="100" r="22" fill="#F5AB5E"/>
    <polygon points="130,86 124,62 144,74" fill="#E59A4E"/><polygon points="162,86 168,62 148,74" fill="#E59A4E"/>
    <polygon points="132,82 128,68 140,76" fill="#F9CFCF"/><polygon points="160,82 164,68 152,76" fill="#F9CFCF"/>
    ${eye(140,98)}${eye(154,98)}
    <path d="M146 106 L142 110 L150 110 Z" fill="#D66E6E"/>
    <path d="M120 118 L128 118 M120 124 L128 124 M164 118 L172 118 M164 124 L172 124" stroke="#8A5A2B" stroke-width="1.8" stroke-linecap="round"/>`, '#FFEFD6');

  if(kind==='Anjing') return wrap(`
    <path d="M56 116 Q40 108 42 90 Q54 96 60 106" stroke="#7A4E2D" stroke-width="10" fill="none" stroke-linecap="round"/>
    <ellipse cx="100" cy="122" rx="42" ry="26" fill="#C68A52"/>
    ${legs4([66,84,108,126],138,11,20,'#A06A3A')}
    <circle cx="146" cy="100" r="23" fill="#C68A52"/>
    <ellipse cx="132" cy="88" rx="9" ry="16" fill="#5E3A1E" transform="rotate(-18 132 88)"/>
    <ellipse cx="146" cy="116" rx="13" ry="10" fill="#F7E6CC"/>
    ${eye(142,96)}${eye(156,96)}
    <ellipse cx="149" cy="110" rx="5" ry="4" fill="#253449"/>
    <path d="M149 114 L149 119 M149 119 Q143 123 139 120 M149 119 Q155 123 159 120" stroke="#253449" stroke-width="1.8" fill="none" stroke-linecap="round"/>`, '#E9DCC8');

  if(kind==='Sapi') return wrap(`
    <ellipse cx="98" cy="120" rx="44" ry="28" fill="#FFFFFF" stroke="#D8D2C4" stroke-width="2"/>
    <ellipse cx="80" cy="112" rx="11" ry="8" fill="#253449"/><ellipse cx="106" cy="128" rx="12" ry="8" fill="#253449"/><ellipse cx="122" cy="110" rx="8" ry="6" fill="#253449"/>
    ${legs4([64,82,106,124],138,11,20,'#E8E2D4')}
    <rect x="64" y="150" width="11" height="6" fill="#5A4A3A"/><rect x="82" y="150" width="11" height="6" fill="#5A4A3A"/><rect x="106" y="150" width="11" height="6" fill="#5A4A3A"/><rect x="124" y="150" width="11" height="6" fill="#5A4A3A"/>
    <circle cx="148" cy="98" r="22" fill="#fff" stroke="#D8D2C4" stroke-width="2"/>
    <path d="M132 84 Q124 66 136 62" fill="none" stroke="#C9BFA9" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="148" cy="110" rx="13" ry="9" fill="#F5C6C6"/>
    <circle cx="148" cy="108" r="2.4" fill="#8A5A5A"/><circle cx="148" cy="108" r="2.4" fill="#8A5A5A"/>
    ${eye(140,94)}${eye(156,94)}
    <ellipse cx="143" cy="107" rx="2.2" ry="3" fill="#7A4A4A"/><ellipse cx="153" cy="107" rx="2.2" ry="3" fill="#7A4A4A"/>`, '#EFF6E8');

  if(kind==='Gajah') return wrap(`
    <ellipse cx="94" cy="120" rx="46" ry="30" fill="#9BB6CE"/>
    ${legs4([60,80,102,122],138,13,22,'#7E97B0')}
    <ellipse cx="52" cy="98" rx="20" ry="24" fill="#8AA8C2"/><ellipse cx="52" cy="98" rx="10" ry="13" fill="#D7E6F2"/>
    <circle cx="142" cy="100" r="24" fill="#9BB6CE"/>
    ${eye(146,94)}
    <path d="M158 104 Q166 122 156 142 Q151 150 143 148 Q137 146 139 138" stroke="#8AA8C2" stroke-width="13" fill="none" stroke-linecap="round"/>
    <path d="M128 116 L138 122 L130 128 Z" fill="#FFFFFF" stroke="#C9D6E3"/>`, '#DCEEFF');

  if(kind==='Singa') return wrap(`
    <path d="M54 118 Q38 114 36 100 Q50 104 58 110" stroke="#C98A3A" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="34" cy="98" r="5" fill="#6B4A1E"/>
    <ellipse cx="96" cy="124" rx="40" ry="24" fill="#DDA254"/>
    ${legs4([64,82,104,122],140,10,18,'#B57F3C')}
    <circle cx="144" cy="100" r="30" fill="#8A5A22"/>
    <circle cx="144" cy="100" r="21" fill="#F2C87E"/>
    ${eye(137,96)}${eye(151,96)}
    <path d="M138 110 Q144 114 150 110" stroke="#5A3A12" stroke-width="2" fill="none" stroke-linecap="round"/>
    <ellipse cx="132" cy="106" rx="4" ry="3" fill="#E8A09A" opacity=".8"/><ellipse cx="156" cy="106" rx="4" ry="3" fill="#E8A09A" opacity=".8"/>`, '#FFF0C7');

  if(kind==='Kelinci') return wrap(`
    <ellipse cx="84" cy="52" rx="9" ry="26" fill="#EDEFF3" stroke="#9AA5B2" stroke-width="2"/><ellipse cx="104" cy="50" rx="9" ry="26" fill="#EDEFF3" stroke="#9AA5B2" stroke-width="2"/>
    <ellipse cx="84" cy="54" rx="4" ry="16" fill="#F2A9B8"/><ellipse cx="104" cy="52" rx="4" ry="16" fill="#F2A9B8"/>
    <ellipse cx="98" cy="124" rx="40" ry="24" fill="#fff" stroke="#D5DBE2" stroke-width="2"/>
    <ellipse cx="70" cy="142" rx="16" ry="10" fill="#fff" stroke="#D5DBE2" stroke-width="2"/>
    ${legs4([88,108],142,10,14,'#D5DBE2')}
    <circle cx="140" cy="106" r="20" fill="#fff" stroke="#D5DBE2" stroke-width="2"/>
    ${eye(136,102)}${eye(150,102)}
    <path d="M141 110 L145 113 L149 110" stroke="#253449" stroke-width="1.8" fill="none" stroke-linecap="round"/>
    <circle cx="58" cy="128" r="7" fill="#fff"/>`, '#FBE3E8');

  if(kind==='Ayam') return wrap(`
    <ellipse cx="100" cy="122" rx="38" ry="28" fill="#fff" stroke="#D9C9A8" stroke-width="2"/>
    <path d="M64 112 Q48 100 54 84 Q64 92 70 102" fill="#E8DCC2"/>
    <circle cx="138" cy="96" r="19" fill="#fff" stroke="#D9C9A8" stroke-width="2"/>
    <circle cx="132" cy="76" r="7" fill="#E0635E"/><circle cx="141" cy="73" r="8" fill="#E0635E"/><circle cx="150" cy="77" r="6" fill="#E0635E"/>
    ${eye(140,94)}<path d="M152 100 L164 104 L152 109 Z" fill="#E9A44A"/>
    <ellipse cx="100" cy="122" rx="18" ry="12" fill="#F2E8D2"/>
    ${legs4([90,112],146,5,14,'#E9A44A')}`, '#FFF4D6');

  if(kind==='Bebek') return wrap(`
    <ellipse cx="98" cy="122" rx="40" ry="26" fill="#F7D774"/>
    <circle cx="140" cy="98" r="18" fill="#F7D774"/>
    ${eye(142,94)}
    <ellipse cx="156" cy="102" rx="12" ry="6" fill="#E68A4B"/>
    <path d="M78 122 Q92 112 108 120" stroke="#D9A83E" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${legs4([88,112],144,6,12,'#E68A4B')}`, '#FFF0C7');

  if(kind==='Burung') return wrap(`
    <rect x="30" y="142" width="140" height="6" rx="3" fill="#8A6A4A"/>
    <ellipse cx="100" cy="116" rx="30" ry="26" fill="#4A90C2"/>
    <circle cx="126" cy="92" r="16" fill="#4A90C2"/>
    <path d="M138 96 L150 100 L138 105 Z" fill="#E9A44A"/>
    ${eye(126,88)}
    <path d="M84 112 Q96 104 110 112" stroke="#2F6390" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M78 122 L66 138" stroke="#2F6390" stroke-width="5" stroke-linecap="round"/>
    ${legs4([92,106],136,4,10,'#E9A44A')}`, '#DCEEFF');

  if(kind==='Ikan') return wrap(`
    <ellipse cx="94" cy="108" rx="42" ry="26" fill="#3FA7DC"/>
    <ellipse cx="94" cy="108" rx="42" ry="26" fill="none" stroke="#2B7CAD" stroke-width="2"/>
    <path d="M132 108 L160 88 L156 108 L160 128 Z" fill="#2B7CAD"/>
    <path d="M80 84 L94 92 L108 84" fill="#2B7CAD"/>
    ${eye(72,102,5)}
    <path d="M88 108 Q94 114 102 110" stroke="#1E5A80" stroke-width="2" fill="none" stroke-linecap="round"/>
    <circle cx="120" cy="96" r="2.5" fill="#BFE6FA"/><circle cx="128" cy="108" r="2" fill="#BFE6FA"/>`, '#D8F0FF');

  if(kind==='Kuda') return wrap(`
    <path d="M118 78 Q130 60 150 62 Q142 74 132 84" fill="#4A2E18"/>
    <rect x="112" y="78" width="16" height="40" rx="8" fill="#8A5A33" transform="rotate(18 120 98)"/>
    <ellipse cx="86" cy="122" rx="38" ry="24" fill="#A9805A"/>
    ${legs4([58,74,96,112],138,9,20,'#7A5636')}
    <circle cx="142" cy="84" r="17" fill="#A9805A"/>
    <path d="M150 84 Q162 86 160 98 Q154 106 144 104" fill="#D9B98F"/>
    ${eye(142,80)}<circle cx="157" cy="96" r="2" fill="#4A2E18"/>
    <path d="M52 118 Q36 116 32 102 Q46 106 56 108" stroke="#4A2E18" stroke-width="7" fill="none" stroke-linecap="round"/>`, '#EFE3D2');

  if(kind==='Kambing') return wrap(`
    <path d="M128 72 Q124 54 134 46" fill="none" stroke="#8A7A60" stroke-width="5" stroke-linecap="round"/>
    <ellipse cx="94" cy="122" rx="40" ry="25" fill="#E8E2D2"/>
    ${legs4([62,78,102,118],140,9,18,'#B8AE96')}
    <circle cx="142" cy="92" r="19" fill="#E8E2D2"/>
    <polygon points="130,80 124,62 138,72" fill="#D9D0B8"/><polygon points="154,80 160,62 146,72" fill="#D9D0B8"/>
    ${eye(140,90)}${eye(152,90)}
    <path d="M140 104 L148 104 L144 118 Z" fill="#C9C0A8"/>`, '#F2EEE4');

  if(kind==='Domba') return wrap(`
    <circle cx="66" cy="112" r="14" fill="#fff" stroke="#D5DBE2" stroke-width="2"/><circle cx="80" cy="100" r="15" fill="#fff" stroke="#D5DBE2" stroke-width="2"/><circle cx="98" cy="96" r="15" fill="#fff" stroke="#D5DBE2" stroke-width="2"/><circle cx="116" cy="102" r="13" fill="#fff" stroke="#D5DBE2" stroke-width="2"/>
    ${legs4([76,94,110,124],138,9,18,'#5A4A3A')}
    <ellipse cx="142" cy="110" rx="16" ry="18" fill="#8A6A4A"/>
    ${eye(140,106,3)}${eye(150,106,3)}
    <ellipse cx="145" cy="116" rx="5" ry="4" fill="#D9B98F"/>`, '#EFF3F6');

  if(kind==='Panda') return wrap(`
    <ellipse cx="96" cy="124" rx="40" ry="24" fill="#fff" stroke="#D5D5D5" stroke-width="2"/>
    ${legs4([64,82,106,124],140,12,16,'#3A3A3A')}
    <circle cx="60" cy="102" r="13" fill="#3A3A3A"/><circle cx="140" cy="102" r="13" fill="#3A3A3A"/>
    <circle cx="140" cy="102" r="19" fill="#fff" stroke="#D5D5D5" stroke-width="2"/>
    <ellipse cx="134" cy="100" rx="8" ry="10" fill="#3A3A3A"/><ellipse cx="148" cy="100" rx="8" ry="10" fill="#3A3A3A"/>
    <circle cx="136" cy="98" r="2.5" fill="#fff"/><circle cx="150" cy="98" r="2.5" fill="#fff"/>
    <ellipse cx="141" cy="110" rx="4" ry="3" fill="#253449"/>`, '#E8F0E8');

  if(kind==='Harimau') return wrap(`
    <path d="M56 118 Q40 114 38 100" stroke="#C97A1E" stroke-width="9" fill="none" stroke-linecap="round"/>
    <ellipse cx="98" cy="122" rx="42" ry="26" fill="#F5A93E"/>
    <path d="M70 104 L68 140 M86 102 L86 140 M104 102 L104 140 M120 106 L122 140" stroke="#7A4A1A" stroke-width="4" stroke-linecap="round"/>
    <path d="M74 114 L92 114 M96 122 L114 122 M72 128 L88 128" stroke="#7A4A1A" stroke-width="3" stroke-linecap="round"/>
    <circle cx="146" cy="100" r="22" fill="#F5A93E"/>
    <polygon points="130,86 126,64 144,76" fill="#E8912D"/><polygon points="162,86 166,64 148,76" fill="#E8912D"/>
    ${eye(140,98)}${eye(154,98)}
    <ellipse cx="147" cy="110" rx="8" ry="6" fill="#FFF2D9"/>`, '#FFE9C2');

  if(kind==='Beruang') return wrap(`
    <ellipse cx="98" cy="122" rx="42" ry="28" fill="#7A5230"/>
    ${legs4([64,84,108,128],140,13,18,'#5E3D22')}
    <circle cx="62" cy="96" r="12" fill="#7A5230"/><circle cx="62" cy="96" r="5" fill="#C9A87F"/>
    <circle cx="142" cy="100" r="22" fill="#7A5230"/>
    <ellipse cx="142" cy="110" rx="12" ry="9" fill="#D9B98F"/>
    ${eye(134,94)}${eye(150,94)}
    <ellipse cx="142" cy="108" rx="4.5" ry="3.5" fill="#2E1D10"/>`, '#EBDDCB');

  if(kind==='Monyet') return wrap(`
    <path d="M60 120 Q34 128 40 152 Q52 148 62 134" stroke="#8A6238" stroke-width="8" fill="none" stroke-linecap="round"/>
    <ellipse cx="100" cy="124" rx="36" ry="24" fill="#8A6238"/>
    <ellipse cx="100" cy="128" rx="20" ry="14" fill="#E8C9A0"/>
    <circle cx="66" cy="102" r="12" fill="#8A6238"/><circle cx="66" cy="102" r="6" fill="#E8C9A0"/>
    <circle cx="140" cy="100" r="20" fill="#8A6238"/>
    <ellipse cx="140" cy="106" rx="14" ry="13" fill="#E8C9A0"/>
    ${eye(134,100)}${eye(148,100)}
    <ellipse cx="141" cy="110" rx="3" ry="2.5" fill="#7A4E2D"/>
    <path d="M134 116 Q141 120 148 116" stroke="#5A3D22" stroke-width="1.8" fill="none" stroke-linecap="round"/>`, '#F2E4CF');

  if(kind==='Zebra') return wrap(`
    <ellipse cx="96" cy="122" rx="40" ry="25" fill="#fff" stroke="#9AA5B2" stroke-width="2"/>
    <path d="M70 102 L66 142 M86 100 L84 142 M102 100 L102 142 M118 104 L120 142" stroke="#253449" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M76 112 L94 112 M96 122 L114 122" stroke="#253449" stroke-width="3" stroke-linecap="round"/>
    <path d="M112 84 Q124 66 144 70 Q136 80 128 90" fill="#253449"/>
    <circle cx="144" cy="90" r="18" fill="#fff" stroke="#9AA5B2" stroke-width="2"/>
    <path d="M134 78 L132 88 M142 76 L142 86" stroke="#253449" stroke-width="2.5" stroke-linecap="round"/>
    ${eye(142,88)}${eye(154,88)}
    <ellipse cx="150" cy="98" rx="7" ry="5" fill="#D5DBE2"/>`, '#EEF2F6');

  if(kind==='Jerapah') return wrap(`
    <rect x="118" y="58" width="16" height="56" rx="8" fill="#E8B84A" transform="rotate(12 126 86)"/>
    <path d="M122 70 L128 86 M130 68 L134 84" stroke="#B57F2A" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="94" cy="126" rx="36" ry="22" fill="#F2C96B"/>
    <circle cx="80" cy="120" r="6" fill="#B57F2A" opacity=".8"/><circle cx="98" cy="128" r="7" fill="#B57F2A" opacity=".8"/><circle cx="112" cy="118" r="5" fill="#B57F2A" opacity=".8"/>
    ${legs4([66,82,100,116],140,9,20,'#D9A53A')}
    <circle cx="106" cy="64" r="4" fill="#8A6A3A"/><circle cx="122" cy="62" r="4" fill="#8A6A3A"/>
    <circle cx="142" cy="76" r="17" fill="#F2C96B"/>
    <circle cx="136" cy="72" r="4" fill="#B57F2A" opacity=".8"/>
    ${eye(140,74)}${eye(152,74)}
    <ellipse cx="148" cy="84" rx="5" ry="4" fill="#8A5A2A"/>`, '#FFF0C7');

  if(kind==='Buaya') return wrap(`
    <ellipse cx="98" cy="124" rx="56" ry="20" fill="#5DA268"/>
    <path d="M40 124 L18 116 L22 130 Z" fill="#4E8A5E"/>
    <rect x="70" y="138" width="10" height="14" rx="4" fill="#4E8A5E"/><rect x="110" y="138" width="10" height="14" rx="4" fill="#4E8A5E"/>
    <ellipse cx="142" cy="112" rx="22" ry="14" fill="#5DA268"/>
    <circle cx="132" cy="102" r="6" fill="#5DA268"/><circle cx="152" cy="102" r="6" fill="#5DA268"/>
    <circle cx="132" cy="102" r="2.5" fill="#FFD23E"/><circle cx="152" cy="102" r="2.5" fill="#FFD23E"/>
    <path d="M128 114 L132 120 L136 114 L140 120 L144 114 L148 120 L152 114 L156 120" fill="#fff" stroke="#9AC3A5" stroke-width="1"/>`, '#DFF2E3');

  if(kind==='Katak') return wrap(`
    <ellipse cx="100" cy="128" rx="42" ry="26" fill="#5DBB6B"/>
    <ellipse cx="100" cy="136" rx="26" ry="12" fill="#D8F0DC"/>
    <circle cx="76" cy="92" r="14" fill="#5DBB6B"/><circle cx="124" cy="92" r="14" fill="#5DBB6B"/>
    <circle cx="76" cy="92" r="7" fill="#fff"/><circle cx="124" cy="92" r="7" fill="#fff"/>
    <circle cx="76" cy="92" r="3.5" fill="#253449"/><circle cx="124" cy="92" r="3.5" fill="#253449"/>
    <path d="M78 128 Q100 140 122 128" stroke="#2F6B3A" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <ellipse cx="58" cy="140" rx="14" ry="8" fill="#4EA85E"/><ellipse cx="142" cy="140" rx="14" ry="8" fill="#4EA85E"/>`, '#DFF2E3');

  if(kind==='Kura-kura') return wrap(`
    <ellipse cx="98" cy="118" rx="46" ry="32" fill="#4E8A5E"/>
    <ellipse cx="98" cy="116" rx="34" ry="22" fill="#7CC489"/>
    <path d="M98 94 L98 138 M64 116 L132 116 M76 100 L120 132 M120 100 L76 132" stroke="#3E734E" stroke-width="1.8"/>
    <circle cx="146" cy="118" r="13" fill="#8FD0A0"/>
    ${eye(146,114,3)}
    <rect x="70" y="140" width="12" height="12" rx="5" fill="#8FD0A0"/><rect x="110" y="140" width="12" height="12" rx="5" fill="#8FD0A0"/>`, '#E4F3E7');

  if(kind==='Penguin') return wrap(`
    <ellipse cx="100" cy="118" rx="32" ry="40" fill="#2E3A48"/>
    <ellipse cx="100" cy="126" rx="20" ry="28" fill="#fff"/>
    ${eye(92,100)}${eye(108,100)}
    <path d="M95 106 L105 106 L100 112 Z" fill="#E9A44A"/>
    <path d="M70 112 Q60 124 68 136" stroke="#2E3A48" stroke-width="8" fill="none" stroke-linecap="round"/>
    <path d="M130 112 Q140 124 132 136" stroke="#2E3A48" stroke-width="8" fill="none" stroke-linecap="round"/>
    <ellipse cx="90" cy="156" rx="10" ry="5" fill="#E9A44A"/><ellipse cx="110" cy="156" rx="10" ry="5" fill="#E9A44A"/>`, '#E3EEF6');

  if(kind==='Koala') return wrap(`
    <circle cx="62" cy="100" r="20" fill="#8A94A3"/><circle cx="138" cy="100" r="20" fill="#8A94A3"/>
    <circle cx="62" cy="100" r="10" fill="#fff"/><circle cx="138" cy="100" r="10" fill="#fff"/>
    <ellipse cx="100" cy="124" rx="38" ry="30" fill="#A8B2BE"/>
    ${eye(86,114)}${eye(114,114)}
    <ellipse cx="100" cy="126" rx="9" ry="12" fill="#4A5563"/>
    <ellipse cx="100" cy="142" rx="12" ry="5" fill="#8A94A3" opacity=".5"/>`, '#E8ECF1');

  if(kind==='Serigala') return wrap(`
    <path d="M58 118 Q42 114 40 98" stroke="#6B7686" stroke-width="10" fill="none" stroke-linecap="round"/>
    <ellipse cx="98" cy="122" rx="40" ry="25" fill="#8A95A8"/>
    ${legs4([66,84,106,124],140,10,18,'#6B7686')}
    <circle cx="144" cy="98" r="20" fill="#8A95A8"/>
    <polygon points="130,86 126,62 144,76" fill="#6B7686"/><polygon points="158,86 162,62 144,76" fill="#6B7686"/>
    ${eye(140,96)}${eye(154,96)}
    <path d="M142 106 L162 106 L152 114 Z" fill="#D9DEE5"/>
    <ellipse cx="152" cy="108" rx="2.5" ry="2" fill="#253449"/>`, '#E3E8EF');

  if(kind==='Rubah') return wrap(`
    <path d="M56 120 Q36 124 30 142 Q44 144 60 130" stroke="#EE8A3D" stroke-width="12" fill="none" stroke-linecap="round"/><circle cx="30" cy="142" r="7" fill="#fff"/>
    <ellipse cx="98" cy="122" rx="40" ry="24" fill="#EE8A3D"/>
    <ellipse cx="98" cy="132" rx="22" ry="10" fill="#fff"/>
    ${legs4([66,84,106,124],140,9,16,'#8A4A1E')}
    <rect x="66" y="150" width="9" height="6" fill="#253449"/><rect x="84" y="150" width="9" height="6" fill="#253449"/><rect x="106" y="150" width="9" height="6" fill="#253449"/><rect x="124" y="150" width="9" height="6" fill="#253449"/>
    <circle cx="144" cy="98" r="20" fill="#EE8A3D"/>
    <polygon points="130,86 124,62 142,74" fill="#C96A24"/><polygon points="158,86 164,62 146,74" fill="#C96A24"/>
    ${eye(139,96)}${eye(153,96)}
    <path d="M140 106 L160 106 L150 113 Z" fill="#fff"/>
    <ellipse cx="150" cy="108" rx="2.5" ry="2" fill="#253449"/>`, '#FFE8D3');

  if(kind==='Landak') return wrap(`
    <ellipse cx="98" cy="124" rx="42" ry="26" fill="#8A6A4A"/>
    <path d="M60 112 L52 92 L66 98 L64 80 L78 90 L82 72 L92 84 L100 68 L106 84 L118 74 L120 90 L134 86 L130 100 L144 102 L134 112" fill="#5E422A" stroke-linejoin="round"/>
    <circle cx="142" cy="116" r="14" fill="#D9B98F"/>
    ${eye(142,112,3)}
    <circle cx="153" cy="118" r="2.2" fill="#5E422A"/>
    ${legs4([76,96,112,128],144,8,12,'#5E422A')}`, '#F0E6D4');

  if(kind==='Tupai') return wrap(`
    <path d="M128 128 Q168 118 160 70 Q148 66 142 84 Q138 106 120 118" fill="#B06A3A"/>
    <path d="M160 70 Q152 84 142 84" fill="#8A4E26"/>
    <ellipse cx="92" cy="126" rx="32" ry="22" fill="#C9834D"/>
    <circle cx="128" cy="104" r="18" fill="#C9834D"/>
    <polygon points="116,92 112,74 126,84" fill="#B06A3A"/><polygon points="140,92 144,74 130,84" fill="#B06A3A"/>
    ${eye(126,102)}${eye(140,102)}
    <ellipse cx="133" cy="112" rx="4" ry="3" fill="#5A3418"/>
    <ellipse cx="112" cy="134" rx="9" ry="7" fill="#8A4E26"/>`, '#FBEAD3');

  if(kind==='Kelelawar') return wrap(`
    <path d="M28 116 Q52 82 88 104 L84 132 Q52 134 28 116 M172 116 Q148 82 112 104 L116 132 Q148 134 172 116" fill="#5A4E7A"/>
    <ellipse cx="100" cy="116" rx="26" ry="30" fill="#6B5B8E"/>
    <polygon points="86,92 82,74 96,84" fill="#6B5B8E"/><polygon points="114,92 118,74 104,84" fill="#6B5B8E"/>
    <circle cx="92" cy="110" r="4.5" fill="#fff"/><circle cx="108" cy="110" r="4.5" fill="#fff"/>
    <circle cx="92" cy="110" r="2.2" fill="#253449"/><circle cx="108" cy="110" r="2.2" fill="#253449"/>
    <path d="M94 122 L97 126 L100 122 L103 126 L106 122" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round"/>`, '#E8E2F4');

  if(kind==='Gurita') return wrap(`
    <path d="M70 128 Q62 150 72 156 M86 134 Q82 154 92 158 M100 136 L100 160 M114 134 Q118 154 108 158 M130 128 Q138 150 128 156" stroke="#D06088" stroke-width="9" stroke-linecap="round" fill="none"/>
    <ellipse cx="100" cy="104" rx="34" ry="38" fill="#EE8AA8"/>
    <circle cx="88" cy="100" r="6" fill="#fff"/><circle cx="112" cy="100" r="6" fill="#fff"/>
    <circle cx="88" cy="100" r="3" fill="#253449"/><circle cx="112" cy="100" r="3" fill="#253449"/>
    <ellipse cx="100" cy="116" rx="7" ry="5" fill="#C25278"/>
    <circle cx="90" cy="88" r="2.5" fill="#F9B9C9"/><circle cx="110" cy="88" r="2.5" fill="#F9B9C9"/>`, '#FDE4EC');

  if(kind==='Hiu') return wrap(`
    <ellipse cx="96" cy="116" rx="48" ry="26" fill="#6E9ABB"/>
    <ellipse cx="96" cy="128" rx="32" ry="10" fill="#E8F1F7"/>
    <path d="M132 116 L158 100 L154 116 L158 132 Z" fill="#4E748F"/>
    <path d="M84 92 L92 104 L100 92" fill="#4E748F"/>
    ${eye(70,110,4)}
    <path d="M84 124 L90 129 L96 124 L102 129 L108 124" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/>`, '#DCEBF5');

  if(kind==='Paus') return wrap(`
    <ellipse cx="98" cy="120" rx="52" ry="30" fill="#4A86C2"/>
    <ellipse cx="98" cy="132" rx="34" ry="10" fill="#D7EAFB"/>
    <path d="M142 108 Q162 98 158 78" fill="#4A86C2"/>
    <path d="M142 108 Q126 104 122 92" fill="#4A86C2"/>
    <path d="M92 90 Q94 78 88 70 M104 90 Q104 78 110 70" stroke="#9CC4E8" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <circle cx="106" cy="74" r="2" fill="#9CC4E8"/><circle cx="84" cy="66" r="2" fill="#9CC4E8"/>
    ${eye(70,114,4.5)}
    <path d="M84 120 Q110 118 130 112" stroke="#2F5E8E" stroke-width="2" fill="none"/>`, '#D8EBFB');

  if(kind==='Kupu-kupu') return wrap(`
    <ellipse cx="74" cy="100" rx="24" ry="30" fill="#B678E0"/><ellipse cx="126" cy="100" rx="24" ry="30" fill="#B678E0"/>
    <ellipse cx="78" cy="132" rx="16" ry="18" fill="#8A4FB0"/><ellipse cx="122" cy="132" rx="16" ry="18" fill="#8A4FB0"/>
    <circle cx="74" cy="100" r="6" fill="#fff" opacity=".8"/><circle cx="126" cy="100" r="6" fill="#fff" opacity=".8"/>
    <circle cx="78" cy="132" r="4" fill="#FFD23E"/><circle cx="122" cy="132" r="4" fill="#FFD23E"/>
    <rect x="96" y="82" width="8" height="56" rx="4" fill="#3A2A52"/>
    <circle cx="100" cy="78" r="8" fill="#3A2A52"/>
    <path d="M96 72 Q90 62 84 60 M104 72 Q110 62 116 60" stroke="#3A2A52" stroke-width="2" fill="none" stroke-linecap="round"/>
    ${eye(97,76,2)}${eye(103,76,2)}`, '#F3E6FB');

  if(kind==='Lebah') return wrap(`
    <ellipse cx="70" cy="88" rx="15" ry="20" fill="#CFE8FA" opacity=".95" transform="rotate(-18 70 88)"/><ellipse cx="130" cy="88" rx="15" ry="20" fill="#CFE8FA" opacity=".95" transform="rotate(18 130 88)"/>
    <ellipse cx="100" cy="116" rx="38" ry="30" fill="#F2C230"/>
    <rect x="84" y="88" width="9" height="56" rx="4.5" fill="#3A3A3A"/><rect x="102" y="88" width="9" height="56" rx="4.5" fill="#3A3A3A"/>
    ${eye(88,110)}${eye(112,110)}
    <path d="M93 122 Q100 127 107 122" stroke="#3A3A3A" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M138 116 L148 112 L146 122 Z" fill="#3A3A3A"/>`, '#FFF3C4');

  if(kind==='Bunglon') return wrap(`
    <rect x="30" y="140" width="140" height="6" rx="3" fill="#8A6A4A"/>
    <ellipse cx="98" cy="118" rx="40" ry="26" fill="#62B96B"/>
    <circle cx="80" cy="114" r="6" fill="#3E8A47" opacity=".55"/><circle cx="100" cy="108" r="5" fill="#3E8A47" opacity=".55"/><circle cx="114" cy="122" r="6" fill="#3E8A47" opacity=".55"/>
    <circle cx="138" cy="100" r="15" fill="#62B96B"/>
    <circle cx="138" cy="100" r="7" fill="#fff"/><circle cx="139" cy="100" r="3.5" fill="#253449"/>
    <path d="M132 86 Q134 74 144 72 Q142 80 138 86" fill="#4E9A56"/>
    <path d="M60 120 Q44 122 40 134 Q52 134 62 128" stroke="#4E9A56" stroke-width="6" fill="none" stroke-linecap="round"/>
    ${legs4([76,92,108,122],138,7,12,'#4E9A56')}`, '#DDF3E0');

  // Burung Hantu
  return wrap(`
    <polygon points="64,72 58,44 82,60" fill="#5E3D22"/><polygon points="136,72 142,44 118,60" fill="#5E3D22"/>
    <ellipse cx="100" cy="116" rx="42" ry="44" fill="#7A5230"/>
    <ellipse cx="100" cy="128" rx="26" ry="24" fill="#D9B98F"/>
    <circle cx="83" cy="102" r="15" fill="#fff"/><circle cx="117" cy="102" r="15" fill="#fff"/>
    <circle cx="83" cy="102" r="6.5" fill="#253449"/><circle cx="117" cy="102" r="6.5" fill="#253449"/>
    <circle cx="83" cy="102" r="2.2" fill="#fff"/><circle cx="117" cy="102" r="2.2" fill="#fff"/>
    <path d="M94 112 L106 112 L100 119 Z" fill="#E9A44A"/>
    ${legs4([86,110],152,6,10,'#E9A44A')}`, '#EFE3D2');
}

export function shapeSVG(kind, color){
  const c = color || '#537DA7';
  if(kind==='Lingkaran') return `<svg class="shape-svg" viewBox="0 0 120 120"><circle cx="60" cy="60" r="42" fill="${c}"/></svg>`;
  if(kind==='Persegi') return `<svg class="shape-svg" viewBox="0 0 120 120"><rect x="22" y="22" width="76" height="76" rx="14" fill="${c}"/></svg>`;
  if(kind==='Persegi panjang') return `<svg class="shape-svg" viewBox="0 0 160 120"><rect x="14" y="30" width="132" height="60" rx="14" fill="${c}"/></svg>`;
  if(kind==='Segitiga') return `<svg class="shape-svg" viewBox="0 0 120 120"><path d="M60 16 L106 100 L14 100 Z" fill="${c}" stroke-linejoin="round"/></svg>`;
  if(kind==='Bintang') return `<svg class="shape-svg" viewBox="0 0 120 120"><path d="M60 12 L72 44 L106 44 L78 64 L88 98 L60 78 L32 98 L42 64 L14 44 L48 44 Z" fill="${c}" stroke-linejoin="round"/></svg>`;
  if(kind==='Hati') return `<svg class="shape-svg" viewBox="0 0 120 120"><path d="M60 100 C20 70 14 44 32 32 C46 23 58 30 60 42 C62 30 74 23 88 32 C106 44 100 70 60 100 Z" fill="${c}"/></svg>`;
  if(kind==='Oval') return `<svg class="shape-svg" viewBox="0 0 120 120"><ellipse cx="60" cy="60" rx="44" ry="28" fill="${c}"/></svg>`;
  if(kind==='Trapesium') return `<svg class="shape-svg" viewBox="0 0 120 120"><polygon points="32,32 88,32 104,88 16,88" fill="${c}" stroke-linejoin="round"/></svg>`;
  if(kind==='Jajar Genjang') return `<svg class="shape-svg" viewBox="0 0 120 120"><polygon points="42,32 100,32 78,88 20,88" fill="${c}" stroke-linejoin="round"/></svg>`;
  if(kind==='Belah Ketupat') return `<svg class="shape-svg" viewBox="0 0 120 120"><polygon points="60,14 100,60 60,106 20,60" fill="${c}" stroke-linejoin="round"/></svg>`;
  if(kind==='Layang-layang') return `<svg class="shape-svg" viewBox="0 0 120 120"><polygon points="60,12 92,60 60,108 28,60" fill="${c}" stroke-linejoin="round"/><line x1="60" y1="108" x2="60" y2="118" stroke="${c}" stroke-width="3"/></svg>`;
  if(kind==='Segi Lima') return `<svg class="shape-svg" viewBox="0 0 120 120"><polygon points="60,16 99,47 84,94 36,94 21,47" fill="${c}" stroke-linejoin="round"/></svg>`;
  if(kind==='Segi Enam') return `<svg class="shape-svg" viewBox="0 0 120 120"><polygon points="60,14 99,37 99,83 60,106 21,83 21,37" fill="${c}" stroke-linejoin="round"/></svg>`;
  if(kind==='Bulan') return `<svg class="shape-svg" viewBox="0 0 120 120"><path d="M78 14 C48 14 28 34 28 60 C28 86 48 106 78 106 C63 91 56 76 56 60 C56 44 63 29 78 14 Z" fill="${c}" stroke-linejoin="round"/></svg>`;
  if(kind==='Panah') return `<svg class="shape-svg" viewBox="0 0 120 120"><polygon points="14,46 70,46 70,26 106,60 70,94 70,74 14,74" fill="${c}" stroke-linejoin="round"/></svg>`;
  return `<svg class="shape-svg" viewBox="0 0 120 120"><path d="M60 100 C20 70 14 44 32 32 C46 23 58 30 60 42 C62 30 74 23 88 32 C106 44 100 70 60 100 Z" fill="${c}"/></svg>`;
}

export function iconSVG(key, animalFn){
  if(key==='animals') return `<img src="hewan/kucing.png" alt="Hewan" style="width:88px;height:88px;object-fit:contain">`;
  if(key==='shapes') return `<svg viewBox="0 0 96 96"><circle cx="30" cy="34" r="16" fill="#6C9DCC"/><rect x="52" y="18" width="28" height="28" rx="7" fill="#E9A44A"/><path d="M22 74 L38 50 L54 74 Z" fill="#6BB07A"/></svg>`;
  if(key==='colors') return `<svg viewBox="0 0 96 96"><circle cx="34" cy="38" r="18" fill="#E77777"/><circle cx="60" cy="38" r="18" fill="#6E9ED1" fill-opacity=".9"/><circle cx="34" cy="62" r="18" fill="#75AD7B" fill-opacity=".92"/><circle cx="60" cy="62" r="18" fill="#E9C65F" fill-opacity=".92"/></svg>`;
  if(key==='numbers') return `<svg viewBox="0 0 96 96"><rect x="8" y="8" width="80" height="80" rx="22" fill="#fff" stroke="#E9EDF1"/><text x="48" y="65" text-anchor="middle" font-size="42" font-weight="900" fill="#334B65" font-family="inherit">123</text></svg>`;
  if(key==='letters') return `<svg viewBox="0 0 96 96"><rect x="8" y="8" width="80" height="80" rx="22" fill="#ECE5FF"/><text x="48" y="63" text-anchor="middle" font-size="38" font-weight="900" fill="#5B4B9A" font-family="inherit">Aa</text></svg>`;
  if(key==='hijaiyyah') return `<svg viewBox="0 0 96 96"><rect x="8" y="8" width="80" height="80" rx="22" fill="#DFF2E3"/><text x="48" y="66" text-anchor="middle" font-size="44" font-weight="900" fill="#2F6B3A" font-family="'Amiri','Traditional Arabic',serif">ب</text></svg>`;
  return `<svg viewBox="0 0 96 96"><rect x="8" y="14" width="80" height="68" rx="18" fill="#fff" stroke="#E9EDF1"/><text x="48" y="58" text-anchor="middle" font-size="26" font-weight="900" fill="#3D6E9D" font-family="inherit">A I U</text><rect x="28" y="64" width="40" height="6" rx="3" fill="#9EC5EA"/></svg>`;
}
