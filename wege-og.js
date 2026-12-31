'use strict';
(()=>{
let watch;
const previous=renderRoom;
renderRoom=function(room,params){
 watch?.disconnect();
 previous(room,params);
 if(room.id!=='flur-og')return;
 const p=1, b=3, z=111.2-p, side=113-p-60;
 const diag=Math.hypot(z-59.75,71.7-p);
 const straight=99.5-p-33.05, rail=246.5-p-33.05;
 const fmt=x=>x.toLocaleString('de-DE',{maximumFractionDigits:1})+' cm';
 content.querySelector('.room-nav').insertAdjacentHTML('beforebegin',`
<section id="wege-og" aria-labelledby="wege-title">
<span class="eyebrow">OG · 3 × BILLY · NEBEL</span>
<h2 id="wege-title">Laufwege im Flur</h2>
<p>Die 120 cm breite Regalreihe steht mittig zwischen den Kinderzimmern. Alle Maße berücksichtigen 1 cm Putz an der Rückwand und beiden Seitenwänden sowie geschlossene OXBERG-Türen.</p>
<svg role="img" aria-label="Draufsicht mit den Laufwegen aus beiden Kinderzimmern zur Treppe und dem direkten Weg zwischen den Zimmern" style="width:100%;display:block"></svg>
<div class="viz-row text-small"><span style="color:var(--viz-series-1)">↱ Zur Treppe</span><span style="color:#80d8bf">↔ Zwischen den Zimmern</span><span style="color:var(--viz-series-2)">╱ Eckdiagonale</span><span>┄ Türflucht</span></div>
<hr>
<table><thead><tr><th scope="col">Abstand</th><th scope="col" class="text-end">Maß</th></tr></thead><tbody>
<tr><th scope="row">Regalseite bis Wand, je Seite</th><td class="text-end">${fmt(side)}</td></tr>
<tr><th scope="row">Regalseite bis Zargenbekleidung, je Seite</th><td class="text-end">${fmt(z-60)}</td></tr>
<tr><th scope="row">Zargenecke bis Frontkante, diagonal</th><td class="text-end">${fmt(diag)}</td></tr>
<tr><th scope="row">Regalknopf bis Handlauf</th><td class="text-end">ca. ${fmt(Math.round(rail))}</td></tr>
<tr><th scope="row">Gerader Streifen zwischen den Zimmern</th><td class="text-end">ca. ${fmt(straight)}</td></tr>
</tbody></table>
<div class="text-small"><p><strong>Zur Treppe</strong> zeigt die orange Linie den Platz beim Abbiegen. Die Diagonale verbindet die gegenüberliegende Zargenecke mit der nächsten Frontkante. Die Türöffnung selbst bleibt unverändert.</p>
<p><strong>Zwischen den Kinderzimmern</strong> bleiben bei 90° geöffneten Zimmertüren etwa ${fmt(straight)} für einen ganz geraden Weg. Das ist der gemeinsame freie Streifen beider Türöffnungen bis zu den Regalknöpfen. Mit einem Wäschekorb ist ein leichter Bogen zur Treppe bequemer.</p></div>
</section>`);
 const el=document.getElementById('wege-og'),svg=el.querySelector('svg');
 const jump=document.createElement('a');
 jump.className='chip';jump.href='#/raum/flur-og?vergleich=wege';jump.textContent='Zu den Laufwegen ↓';
 content.querySelector('.gallery-toolbar').after(jump);
 function scroll(){requestAnimationFrame(()=>el.scrollIntoView({block:'start'}))}
 jump.onclick=e=>{if(location.hash===jump.getAttribute('href')){e.preventDefault();scroll()}};
 function draw(){
 const W=el.clientWidth||640,k=W/354,H=175*k,fs=Math.min(14,Math.max(11,k*7));
 svg.setAttribute('viewBox','0 0 '+W+' '+H);svg.setAttribute('height',H);
 const fg='var(--foreground)',c='var(--viz-series-1)',d='var(--viz-series-2)',wall='var(--muted-foreground)';
 let s='<g transform="translate('+W/2+' '+H+') scale('+k+' '+(-k)+')">';
 function rect(x,y,w,h,fill){s+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+fill+'"/>'}
 function path(v,col,w=1,dash=''){s+='<path d="'+v+'" fill="none" stroke="'+col+'" stroke-width="'+w+'" stroke-dasharray="'+dash+'" vector-effect="non-scaling-stroke"/>'}
 function label(x,y,l){s+='<text transform="translate('+x+' '+y+') scale(1 -1)" fill="'+fg+'" font-size="'+fs/k+'" text-anchor="middle" dominant-baseline="central">'+l+'</text>'}
 const base=10+p;
 rect(-125,0,250,base,wall);
 for(let side of [-1,1]){
 s+='<g transform="scale('+side+' 1)">';
 rect(113-p,10,12+p,18.5,wall);rect(113-p,112,12+p,36,wall);
 for(let y of [22,112])rect(z,y,1.8,6.5,fg);
 rect(118.75,109.5,57,4,wall);
 path('M170 69 H85 Q38 69 38 114 V151 M31 142 L38 151 L45 142',c,2.4);
 path('M'+z+' 112 L'+(20*b-.25)+' '+(base+30.3),d,2);
 s+='</g>';
 }
 for(let j=0;j<b;j++){
  const x=-20*b+40*j;
  const tone='#889DAA';
  rect(x+.25,base+28.1,39.5,2.2,tone);
  rect(x+(j===b-1?3.15:36.85)-1.25,base+30.3,2.5,2.75,fg);
  rect(x+.4,base+.1,39.2,28,'color-mix(in srgb, '+tone+' 26%, var(--background))');
  label(x+20,base+11,'40');
 }
 path('M-166 56 H166 M-159 51 L-166 56 L-159 61 M159 51 L166 56 L159 61','#80d8bf',2);
 for(let y of [28.5,112])path('M-111 '+y+' H111',wall,1,'4 4');
 label(-149,87,'Henrik');label(149,87,'Freja');label(0,164,'Zur Treppe');label(0,90,fmt(diag));
 svg.innerHTML=s+'</g>';
 }
 draw();
 watch=new ResizeObserver(draw);watch.observe(el);
 if(params.get('vergleich')==='wege'&&!params.has('bild'))scroll();
};
render();
})();
