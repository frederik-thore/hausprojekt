'use strict';
(()=>{
let p='1',watch;
const previous=renderRoom;
renderRoom=function(room,params,keepPosition=false){
 watch?.disconnect();
 previous(room,params);
 if(room.id!=='flur-og')return;
 const nav=content.querySelector('.room-nav');
 nav.insertAdjacentHTML('beforebegin',`<div id="wege-og">
<span class="eyebrow">OG · MODELL 142</span>
<h2>Vergleich der Durchgangswege</h2>
<p>Abbiegen aus den Kinderzimmern · Alle Regalreihen mit geschlossenen Schranktüren, sofern vorhanden.</p>
<div class="viz-controls">
<label class="form-label">Regalreihe<select class="form-select"></select></label>
<label class="form-label">Putz je Wand<select class="form-select"><option value="1.5">1,5 cm</option><option value="0">Kein Zusatz</option><option value="1">1 cm</option><option value="2">2 cm</option></select></label>
</div>
<div class="wege-fotos" aria-label="Ansichten der ausgewählten Regalreihe"></div>
<svg role="img" aria-label="Draufsicht mit Wegen zur Treppe und Abständen zu den Regalecken" style="width:100%;display:block"></svg>
<div class="viz-row text-small"><span>↱ Weg zur Treppe</span><span>┄ Türflucht</span><span style="color:var(--viz-series-2)">╱ Kürzeste Eckdiagonale</span></div>
<hr>
<div aria-live="polite" class="tabular-nums"></div>
<div class="table-responsive"><table class="table table-sm tabular-nums">
<thead><tr><th>Reihe</th><th class="text-end">Bis außen</th><th class="text-end">Bis BILLY</th><th class="text-end">Diagonal</th></tr></thead><tbody></tbody></table></div>
<div class="text-small">G = GNEDBY · B = BILLY 40 · B40 und B80 = BILLY mit geschlossenen OXBERG-Türen.<br>Alle Angaben in cm ab der Zargenbekleidung, links und rechts gleich. „Bis außen“ und „Bis BILLY“ sind seitliche Abstände. Die Diagonale verbindet die gegenüberliegende Zargenecke mit der nächsten Möbelkante. Sie ist kein Maß der lichten Türbreite.<br>Zusätzlicher Putz an Rück- und Seitenwänden, Türöffnung unverändert. Beim Abstand zum Handlauf sind die Knöpfe berücksichtigt. <a data-photo>Ansicht öffnen ↗</a></div>
</div>
`);
 const active=(params.get('variante')||visibleViews[0]?.variant||'standard').replace(/-offen$/,'');
 const target='#/raum/flur-og?variante='+active+'&vergleich=wege';
 const jump=document.createElement('a');
 jump.className='chip';jump.href=target;jump.textContent='Durchgangswege vergleichen ↓';
 content.querySelector('.gallery-toolbar').after(jump);
const el=document.getElementById('wege-og'),[sel,putz]=el.querySelectorAll('select'),svg=el.querySelector('svg');
const rows=[[0,0],[0,4],[1,3],[2,2],[1,4],[2,3],[3,2],[1,2,true],[2,2,true],[0,2,true],[0,2,true,true],[0,3,true,true]];
const keys=['standard','billy','trio','kombi','vier','breit','sechs','oxberg','oxberg160','solo80','duo40','trio40'];
const name=([g,b,ox,split])=>ox&&!g?(split?b+' × B40':'1 × B80'):g?g+'G – '+(ox?'B80':b+'B')+' – '+g+'G':b?'4 BILLY':'Leer';
rows.forEach((v,i)=>sel.add(new Option(name(v)+(i?' · '+40*(v[0]+v[1])+' cm':''),i)));
const fmt=x=>x.toFixed(1).replace('.',',');
function photos(){
 const variant=keys[+sel.value];
 const strip=el.querySelector('.wege-fotos');
 strip.innerHTML=['Front','Draufsicht','Von Henrik','Von Freja'].map((title,i)=>{
   const id='flur-og-'+variant+'-'+['07','09','10','11'][i];
   const photo=D.views.find(v=>v.id===id);
   return '<a href="#/raum/flur-og?variante='+variant+'&amp;bild='+id+'" data-wege-photo="'+id+'"><img width="720" height="480" src="'+asset(photo,true)+'" alt="'+esc(photo.title)+'"><span>'+title+'</span></a>';
 }).join('');
}
function draw(){
 const p=+putz.value,i=+sel.value,z=111.2-p;
 const data=rows.map(([g,b,ox])=>{
 const a=z-20*(g+b),t=z-20*b,db=Math.hypot(t,73.9-p),dg=g?Math.hypot(a,84.9-p):Infinity;
 const door=ox?Math.hypot(z-(20*b-.25),71.7-p):Infinity;
 const diag=Math.min(db,dg,door);
 return {a,t,diag,near:diag===door?'OXBERG':diag===dg?'GNEDBY':'BILLY'}
 });
 const {a,t,diag,near}=data[i],[g,b,ox,split]=rows[i];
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
 if(i)path('M'+z+' 112 L'+(near==='OXBERG'?20*b-.25:z-(near==='BILLY'?t:a))+' '+(base+(near==='OXBERG'?30.3:near==='BILLY'?28.1:17.1)),d,2);
 s+='</g>';
 }
 for(let j=0;j<b+g*2;j++){
 const isB=j>=g&&j<g+b,x= -20*(b+g)+20*j+20*Math.max(0,Math.min(j-g,b));
 if(ox&&!split&&isB&&j!==g)continue;
 const w=isB?(ox&&!split?80:40):20,h=isB?28:17;
 if(ox&&isB&&j===g)for(let door=0;door<b;door++){
  const start=-20*b+40*door;
  rect(start+.25,base+28.1,39.5,2.2,c);
  rect(start+(door===b-1?3.15:36.85)-1.25,base+30.3,2.5,2.75,c);
 }
 rect(x+.4,base+.1,w-.8,h,'color-mix(in srgb, '+c+' '+(isB?32:16)+'%, var(--background))');
 label(x+w/2,base+8.5,isB?(ox?(split?'B40':'B80'):'B'):'G');
 }
 for(let y of [28.5,112])path('M-111 '+y+' H111',wall,1,'4 4');
 label(-149,87,'Henrik');label(149,87,'Freja');label(0,164,'Zur Treppe');label(0,85,i?fmt(diag)+' cm':'Frei');
 svg.innerHTML=s+'</g>';
 el.querySelector('[aria-live]').textContent=(i?'Seitlich zur Wand '+fmt(a+1.8)+' cm · '+near+' bestimmt die Diagonale':'Freie Nische')+' · Bis zum Handlauf '+fmt(246.5-p-(ox?33.05:b?28.1:0))+' cm';
 el.querySelector('[data-photo]').href='#/raum/flur-og?variante='+keys[i]+'&bild=flur-og-'+keys[i]+'-07';
 el.querySelector('tbody').innerHTML=data.map((r,j)=>'<tr'+(i===j?' style="background:var(--accent);color:var(--accent-foreground)"':'')+'><td><button type="button" data-row="'+j+'" aria-pressed="'+(i===j)+'">'+(i===j?'✓ ':'')+name(rows[j])+'</button></td>'+[r.a,r.t,r.diag].map(x=>'<td class="text-end">'+(j?fmt(x):'–')+'</td>').join('')+'</tr>').join('');
}

 const start=keys.indexOf(active);
 sel.value=String(start<0?2:start);putz.value=p;
 function changeRow(index,fromTable){
   const variant=keys[index];
   if(!variant)return;
   const top=el.getBoundingClientRect().top;
   const next=new URLSearchParams({variante:variant,vergleich:'wege'});
   history.replaceState(history.state,'','#/raum/flur-og?'+next);
   renderRoom(room,next,true);
   const comparison=document.getElementById('wege-og');
   const control=comparison.querySelector(fromTable?'[data-row="'+index+'"]':'select');
   control.focus({preventScroll:true});
   window.scrollBy({top:comparison.getBoundingClientRect().top-top,behavior:'instant'});
 }
 el.onchange=e=>{
   p=putz.value;
   if(e.target===sel)changeRow(+sel.value,false);
   else draw();
 };
 el.onclick=e=>{
   const row=e.target.closest('tbody tr')?.querySelector('[data-row]');
   if(row){changeRow(+row.dataset.row,true);return}
   const link=e.target.closest('[data-wege-photo],[data-photo]');
   if(!link||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button>0)return;
   e.preventDefault();
   const variant=keys[+sel.value];
   const before=visibleViews;
   visibleViews=D.views.filter(v=>v.room==='flur-og'&&v.variant===variant);
   const group=visibleViews;
   viewer.addEventListener('close',()=>{if(visibleViews===group)visibleViews=before},{once:true});
   openView(link.dataset.wegePhoto||'flur-og-'+variant+'-07');
 };
 photos();
 draw();let width=el.clientWidth;watch=new ResizeObserver(()=>{if(width!==el.clientWidth){width=el.clientWidth;draw()}});watch.observe(el);
 function scroll(){requestAnimationFrame(()=>el.scrollIntoView({block:'start'}))}
 if(!keepPosition&&params.get('vergleich')==='wege')scroll();
 jump.onclick=e=>{if(location.hash===target){e.preventDefault();scroll()}};
};
render();
})();
