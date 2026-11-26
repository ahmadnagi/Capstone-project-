// ---------- cardio reel: props ----------
function runner(o){
  // front-facing figure jogging on a treadmill; o.speed 0 = standing still
  const t=o.t||0, st=clamp(o.strain||0), sp=o.speed??1;
  const skin='#c99470', skinD='#b07e5c', shirt=window.SHIRT||'#9aa1ab', shorts='#262a33';
  const ph=t*9*sp, bob=-9*Math.abs(Math.sin(ph))*Math.min(sp,1);
  let g=`<g transform="translate(${o.x} ${o.y}) scale(${o.s})" opacity="${o.alpha??1}">`;
  // treadmill behind and under the runner
  g+=`<rect x="56" y="300" width="16" height="300" rx="6" fill="#3a3f4b"/><rect x="348" y="300" width="16" height="300" rx="6" fill="#3a3f4b"/>`;
  g+=`<rect x="40" y="296" width="70" height="14" rx="7" fill="#4a505c"/><rect x="310" y="296" width="70" height="14" rx="7" fill="#4a505c"/>`;
  g+=`<path d="M30 600 L390 600 L410 646 L10 646 Z" fill="#23262c"/>`;
  const off=(t*260*sp)%60;
  for(let k=-1;k<8;k++){ const y=604+((k*60+off)%60)*0+0; }
  for(let k=0;k<7;k++){ const x=30+((k*60+off)%420); if(x<390) g+=`<line x1="${x}" y1="606" x2="${x-14}" y2="640" stroke="#3b3f48" stroke-width="4"/>`; }
  g+=`<rect x="6" y="642" width="408" height="14" rx="6" fill="#3a3f4b"/>`;
  g+=`<ellipse cx="210" cy="600" rx="150" ry="10" fill="rgba(0,0,0,.35)"/>`;
  g+=`<g transform="translate(0 ${bob})">`;
  // legs: knees lift alternately
  for (const side of [-1,1]){
    const lift=Math.max(0,Math.sin(ph+(side>0?Math.PI:0)))*Math.min(sp,1);
    const hx=210+side*32, kx=210+side*36, ky=505-62*lift, ax=210+side*40, ay=596-120*lift;
    g+=`<line x1="${hx}" y1="420" x2="${kx}" y2="${ky}" stroke="${skin}" stroke-width="42" stroke-linecap="round"/>`;
    g+=`<line x1="${kx}" y1="${ky}" x2="${ax}" y2="${ay}" stroke="${skin}" stroke-width="38" stroke-linecap="round"/>`;
    g+=`<g transform="translate(${ax-(side<0?158:262)+(side<0?-10:10)} ${ay-598})">${sneaker(side<0?158:262)}</g>`;
  }
  g+=`<path d="M142 372 L278 372 L286 488 L218 488 L210 436 L202 488 L134 488 Z" fill="${shorts}" stroke="${shorts}" stroke-width="8" stroke-linejoin="round"/>`;
  g+=`<text x="166" y="470" text-anchor="middle" font-size="17" font-weight="900" fill="#c6ff3d" letter-spacing="1">HUSL</text>`;
  g+=`<path d="M116 232 L304 232 L284 392 L136 392 Z" fill="${shirt}" stroke="${shirt}" stroke-width="22" stroke-linejoin="round"/>`;
  g+=`<text x="210" y="312" text-anchor="middle" font-size="34" font-weight="900" fill="#ffffff" fill-opacity=".92" letter-spacing="3">HUSL</text><text x="210" y="328" text-anchor="middle" font-size="10.5" font-weight="900" fill="#c6ff3d" letter-spacing="1.6">PROGRAMMING</text>`;
  // sweat patch when working hard
  if (st>0.5) g+=`<ellipse cx="210" cy="262" rx="${30*st}" ry="${16*st}" fill="rgba(0,0,0,.12)"/>`;
  // arms: bent, swinging opposite to the legs
  for (const side of [-1,1]){
    const sw=Math.sin(ph+(side>0?0:Math.PI))*Math.min(sp,1);
    const shx=210+side*94, shy=246, elx=210+side*112, ely=336+14*sw, hx=210+side*86, hy=286-34*sw;
    g+=`<line x1="${shx}" y1="${shy}" x2="${elx}" y2="${ely}" stroke="${skinD}" stroke-width="36" stroke-linecap="round"/>`;
    g+=`<circle cx="${shx}" cy="${shy}" r="25" fill="${shirt}"/>`;
    g+=`<line x1="${elx}" y1="${ely}" x2="${hx}" y2="${hy}" stroke="${skin}" stroke-width="30" stroke-linecap="round"/>`;
    g+=`<circle cx="${hx}" cy="${hy}" r="16" fill="${skin}"/>`;
  }
  g+=photoHead(o.mood||'breath', st, t, 210, 92, 0, 290);
  return g+`</g></g>`;
}
function runnerAt(o){ const s=o.s*0.636, cx=o.x+260*o.s, feet=Math.min(o.y+380*o.s+111,850); return runner({...o, s, x:cx-210*s, y:feet-650*s}); }

function shawarma(x,y,s=1,rot=0){
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
    <path d="M-46 -60 Q0 -86 46 -60 L30 70 Q0 84 -30 70 Z" fill="#e9c48a" stroke="#b98a4a" stroke-width="4"/>
    <path d="M-38 -58 Q-20 -96 4 -74 Q22 -104 40 -66 Q8 -50 -38 -58 Z" fill="#7a4a2a"/>
    <path d="M-30 -66 Q-36 -92 -12 -84 M10 -80 Q22 -98 32 -76" stroke="#4caf50" stroke-width="9" stroke-linecap="round" fill="none"/>
    <circle cx="-2" cy="-74" r="8" fill="#e53935"/>
    <path d="M-42 -8 L42 -8 L30 70 Q0 84 -30 70 Z" fill="#fafafa" stroke="#d8d8d8" stroke-width="3"/>
    <path d="M-38 14 L38 14" stroke="#e53935" stroke-width="7"/><path d="M-35 34 L35 34" stroke="#e53935" stroke-width="7"/>
    <path d="M-30 -40 L-24 -30 M-8 -44 L-2 -34 M14 -42 L20 -32" stroke="#a86a3a" stroke-width="5" stroke-linecap="round"/>
  </g>`;
}
function plateIcon(x,y,s=1){
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="8" rx="96" ry="34" fill="rgba(0,0,0,.35)"/>
    <ellipse cx="0" cy="0" rx="96" ry="38" fill="#f4f4f4" stroke="#cfd3d8" stroke-width="4"/>
    <ellipse cx="0" cy="0" rx="66" ry="24" fill="#e7e9ec"/>
    <path d="M-50 -2 Q-30 -36 -4 -6 Z" fill="#f3e3b5"/><ellipse cx="22" cy="-6" rx="30" ry="14" fill="#b5652f"/>
    <circle cx="-6" cy="10" r="9" fill="#4caf50"/><circle cx="10" cy="12" r="8" fill="#e53935"/><circle cx="40" cy="8" r="8" fill="#4caf50"/>
    <path d="M-122 -40 L-122 34 M-130 -40 L-130 -14 M-114 -40 L-114 -14" stroke="#cfd3d8" stroke-width="5" stroke-linecap="round"/>
    <path d="M122 -40 Q136 -10 122 0 L122 34" stroke="#cfd3d8" stroke-width="6" stroke-linecap="round" fill="none"/>
  </g>`;
}
function treadIcon(x,y,s=1){
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-70 30 L70 30 L84 50 L-84 50 Z" fill="#3a3f4b"/><rect x="-60" y="-50" width="10" height="80" rx="4" fill="#5b616c"/>
    <rect x="-74" y="-56" width="54" height="16" rx="6" fill="#7a808b"/><rect x="-66" y="-80" width="44" height="26" rx="6" fill="#4a505c"/>
    <rect x="-60" y="-74" width="32" height="14" rx="3" fill="#7dd3fc"/>
  </g>`;
}
function fatBlob(x,y,s,t){
  const w=Math.sin(t*6)*4;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M${-70-w} 10 Q-80 -60 -10 -62 Q70 -70 74 0 Q${80+w} 60 0 62 Q-74 64 ${-70-w} 10 Z" fill="#f5d36b" stroke="#d6a93a" stroke-width="5"/>
    <circle cx="-24" cy="-10" r="8" fill="#5a4410"/><circle cx="24" cy="-10" r="8" fill="#5a4410"/>
    <path d="M-22 20 Q0 34 26 16" stroke="#5a4410" stroke-width="6" fill="none" stroke-linecap="round"/>
  </g>`;
}
function xMark(x,y,s,p){ const a=s*p; return `<g transform="translate(${x} ${y})" opacity="${clamp(p*3)}"><line x1="${-s}" y1="${-s}" x2="${-s+2*a}" y2="${-s+2*a}" stroke="#ff4d4d" stroke-width="${s*0.22}" stroke-linecap="round"/>${p>0.5?`<line x1="${s}" y1="${-s}" x2="${s-2*(a-s*0.5)*2}" y2="${-s+2*(a-s*0.5)*2}" stroke="#ff4d4d" stroke-width="${s*0.22}" stroke-linecap="round"/>`:''}</g>`; }
function pill(x,y,txt,col,bg,p=1,w=300){ return `<g transform="translate(${x} ${y}) scale(${back(p)})" opacity="${clamp(p*4)}"><rect x="${-w/2}" y="-40" width="${w}" height="80" rx="40" fill="${bg}"/><text x="0" y="6" text-anchor="middle" dominant-baseline="middle" font-size="40" fill="${col}">${txt}</text></g>`; }
function scaleBalance(cx,cy,tilt,t){
  const a=tilt*12*Math.PI/180, L=230, lx=cx-L*Math.cos(a), ly=cy-L*Math.sin(a), rx=cx+L*Math.cos(a), ry=cy+L*Math.sin(a);
  return `<rect x="${cx-10}" y="${cy}" width="20" height="230" fill="#7a808b"/><rect x="${cx-90}" y="${cy+225}" width="180" height="22" rx="10" fill="#5b616c"/>
    <line x1="${lx}" y1="${ly}" x2="${rx}" y2="${ry}" stroke="#c9ced6" stroke-width="16" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="16" fill="#e1e4e9"/>
    <line x1="${lx}" y1="${ly}" x2="${lx}" y2="${ly+90}" stroke="#9aa1ab" stroke-width="4"/><line x1="${rx}" y1="${ry}" x2="${rx}" y2="${ry+90}" stroke="#9aa1ab" stroke-width="4"/>
    <path d="M${lx-90} ${ly+90} L${lx+90} ${ly+90} Q${lx} ${ly+140} ${lx-90} ${ly+90} Z" fill="#c9ced6"/>
    <path d="M${rx-90} ${ry+90} L${rx+90} ${ry+90} Q${rx} ${ry+140} ${rx-90} ${ry+90} Z" fill="#c9ced6"/>
    ${plateIcon(lx, ly+70, 0.62)}
    <text x="${rx}" y="${ry+62}" text-anchor="middle" font-size="70">🔥</text>
    <text x="${lx}" y="${ly+180}" text-anchor="middle" font-size="34" fill="#fff">اللي بتاكله</text>
    <text x="${rx}" y="${ry+180}" text-anchor="middle" font-size="34" fill="#fff">اللي بتحرقه</text>`;
}
function bars(t0, t, burnFull, eatFull){
  const H=440, base=650, k=H/800;
  const b=Math.round(400*ease((t-t0)/0.9)), e=Math.round(800*ease((t-t0-0.9)/1.1));
  const s1=burnFull?400:b, s2=eatFull?800:e;
  return `<rect x="170" y="${base-s1*k}" width="170" height="${s1*k}" rx="18" fill="#4ade80"/><rect x="450" y="${base-s2*k}" width="170" height="${s2*k}" rx="18" fill="#ff4d4d"/>
    <line x1="120" y1="${base}" x2="670" y2="${base}" stroke="#5b616c" stroke-width="6"/>
    <text x="255" y="${base-s1*k-24}" text-anchor="middle" font-size="64" fill="#4ade80">${s1}</text>
    <text x="535" y="${base-s2*k-24}" text-anchor="middle" font-size="64" fill="#ff4d4d">${s2}</text>
    <text x="255" y="${base+56}" text-anchor="middle" font-size="38" fill="#fff">🔥 حرقت</text>
    <text x="535" y="${base+56}" text-anchor="middle" font-size="38" fill="#fff">🍽 كلت</text>`;
}

// ---------- cardio reel: scenes (one per spoken line) ----------
const MAIN2={x:395-260*1.38,y:215,s:1.38};
function scene(t){
  let svg='';
  const L=k=>t-S(k);
  // 0: hook — running, calories climb to ~400, then "= 🌯"
  if(t<S(1)){
    ev('scene',0,t,'whoosh');
    const D=T[0].dur, kc=Math.round(400*ease(t/(D*0.7)));
    ev('kc',Math.floor(kc/100),t,'tick');
    const showS = t > S(0)+D*0.72;
    svg+=runnerAt({...MAIN2,t,speed:1.25,strain:0.6+0.3*Math.sin(t*3),mood:showS?'crave':'breath'});
    svg+=`<text x="${showS?240:395}" y="62" text-anchor="middle" font-size="34" fill="#8a8f98">سعرات اتحرقت</text>`;
    svg+=`<text x="${showS?240:395}" y="176" text-anchor="middle" font-size="120" fill="#fff">${kc}</text>`;
    if(showS){ const p=(t-S(0)-D*0.72)/0.35; ev('shaw',1,t,'pop');
      svg+=`<text x="430" y="160" text-anchor="middle" font-size="90" fill="#c6ff3d" opacity="${clamp(p*3)}">=</text>`;
      svg+=`<g opacity="${clamp(p*3)}">${shawarma(560,120,0.95*back(p),-12)}</g>`; }
    return svg;
  }
  // 1: proud — "you think you're losing weight" thought bubble, then it pops
  if(t<S(2)){
    ev('scene',1,t,'whoosh'); const lt=L(1), D=T[1].dur;
    svg+=runnerAt({...MAIN2,t,speed:0.9,strain:0.2,mood:'proud'});
    const popAt=D*0.92;
    if(lt<popAt){ const p=back(lt/0.4);
      svg+=`<g transform="translate(395 130) scale(${p})"><ellipse cx="0" cy="0" rx="210" ry="92" fill="#ffffff"/><circle cx="-60" cy="112" r="20" fill="#fff"/><circle cx="-30" cy="150" r="11" fill="#fff"/>
        <text x="0" y="10" text-anchor="middle" dominant-baseline="middle" font-size="74" fill="#16a34a">5- كيلو</text></g>`; }
    else { ev('popb',1,t,'pop'); const q=(lt-popAt)/0.3; svg+=`<text x="395" y="150" text-anchor="middle" font-size="${80+60*q}" opacity="${clamp(1-q)}">💥</text>`; }
    return svg;
  }
  // 2: cardio is good for heart and breath
  if(t<S(3)){
    ev('scene',2,t,'whoosh'); const lt=L(2);
    svg+=runnerAt({...MAIN2,t,speed:1,strain:0.35,mood:'breath'});
    svg+=pill(235,130,'❤️ قلبك ✓','#0d0f13','#c6ff3d',lt/0.35,280);
    svg+=pill(555,130,'💨 نفَسك ✓','#0d0f13','#c6ff3d',(lt-0.5)/0.35,280);
    return svg;
  }
  // 3: but alone it can't remove fat
  if(t<S(4)){
    ev('scene',3,t,'whoosh'); const lt=L(3);
    svg+=runnerAt({...MAIN2,t,speed:0.8,strain:0.2,mood:'meh'});
    svg+=fatBlob(395,120,0.95,t);
    if(lt>T[3].dur*0.45){ ev('x3',1,t,'swish'); svg+=xMark(395,120,95,clamp((lt-T[3].dur*0.45)/0.4)); }
    return svg;
  }
  // 4: fat goes down one way only
  if(t<S(5)){
    ev('scene',4,t,'whoosh'); const lt=L(4), p=elastic(lt/0.9);
    svg+=`<g transform="translate(395 360) scale(${p})"><circle r="170" fill="#0d0f13" stroke="#c6ff3d" stroke-width="18"/><text x="0" y="12" text-anchor="middle" dominant-baseline="middle" font-size="230" fill="#c6ff3d">1</text></g>`;
    svg+=`<text x="395" y="620" text-anchor="middle" font-size="52" fill="#fff" opacity="${clamp((lt-0.3)/.3)}">طريقة واحدة</text>`;
    return svg;
  }
  // 5: eat less than you burn — balance scale tips toward the burn side
  if(t<S(6)){
    ev('scene',5,t,'whoosh'); const lt=L(5), tilt=-1+2*ease((lt-0.3)/1.0);
    svg+=scaleBalance(395,250,tilt,t);
    return svg;
  }
  // 6: burned 400, ate 800
  if(t<S(7)){
    ev('scene',6,t,'whoosh'); const lt=L(6);
    const v=Math.round(400*ease(lt/0.9))+Math.round(800*ease((lt-0.9)/1.1)); ev('bars',Math.floor(v/200),t,'tick');
    svg+=bars(S(6),t,false,false);
    return svg;
  }
  // 7: you gained, not lost — shocked + stamp
  if(t<S(8)){
    ev('scene',7,t,'whoosh'); const lt=L(7);
    svg+=runnerAt({...MAIN2,t,speed:0,strain:0,mood:'shock'});
    const sl=lt-0.25; ev('st7',sl>=0?1:0,t,'thud'); svg+=stamp(sl,'+400 زيادة',395,135,'#ff4d4d',70);
    return svg;
  }
  // 8: the problem isn't the treadmill
  if(t<S(9)){
    ev('scene',8,t,'whoosh'); const lt=L(8);
    svg+=runnerAt({...MAIN2,t,speed:0,strain:0,mood:'meh'});
    svg+=treadIcon(395,135,1.3);
    if(lt>T[8].dur*0.55){ ev('x8',1,t,'swish'); svg+=xMark(395,135,90,clamp((lt-T[8].dur*0.55)/0.35)); }
    return svg;
  }
  // 9: the problem is your plate — judging face
  if(t<S(10)){
    ev('scene',9,t,'pop'); const lt=L(9);
    svg+=runnerAt({...MAIN2,t,speed:0,strain:0,mood:'judge'});
    svg+=plateIcon(395,150,0.95*back(lt/0.35)+0.08*Math.sin(lt*10)*clamp(1-lt));
    return svg;
  }
  // 10-12: the three fixes, one chip per line
  const chips=(n)=>{ let s=''; const items=[['🍽 أكلك الأول',11],['🏋️ حديد',12],['🏃 كارديو +',13]];
    for(let i=0;i<n;i++){ const p=(t-S(items[i][1]-1))/0.35; s+=pill(160+i*237,130,items[i][0]+(i<2?' ✓':''),'#0d0f13',i<2?'#c6ff3d':'#7dd3fc',i===n-1?p:1,222); } return s; };
  if(t<S(11)){ ev('scene',10,t,'pop'); svg+=runnerAt({...MAIN2,t,speed:0,strain:0,mood:'judge'}); svg+=plateIcon(395,640,0.0); svg+=chips(1); return svg; }
  if(t<S(12)){ ev('scene',11,t,'pop'); const lt=L(11);
    const r=reps(lt,{n:4,ecc:.32,con:.38,start:.1}); ev('c11',r.done,t,'tick');
    svg+=lifter({...MAIN2,h:r.h,t,mood:'proud',plateR:66,plateLabel:'60'}); svg+=chips(2); return svg; }
  if(t<S(13)){ ev('scene',12,t,'pop'); svg+=runnerAt({...MAIN2,t,speed:0.7,strain:0.1,mood:'wink'}); svg+=chips(3); return svg; }
  // 13: loop — treadmill hour won't cancel the shawarma
  ev('scene',13,t,'whoosh'); const lt=L(13), D=T[13].dur;
  const end=lt>D*0.78;
  svg+=runnerAt({...MAIN2,t,speed:1.1,strain:0.5,mood:end?'wink':'crave'});
  svg+=treadIcon(250,135,1.0);
  svg+=`<text x="395" y="150" text-anchor="middle" font-size="80" fill="#ff4d4d">≠</text>`;
  svg+=shawarma(545,125,0.9,-10);
  if(end){ ev('win',1,t,'ding'); svg+=confetti(lt-D*0.78); }
  return svg;
}
