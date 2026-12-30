'use strict';
const D=window.HOUSE_DATA, content=document.querySelector('#content'), viewer=document.querySelector('#viewer');
// Ergänzung für den online gespeicherten Stand 125 des Duschbads.
if(D.version===125){
  const bath=D.rooms.find(room=>room.id==='bad-eg');
  bath.facts.splice(3,1,'Waschtischkante 10 cm von der Wand neben der Tür entfernt','WC-Mittelachse 46 cm von der rechten Wand entfernt','Bei maximaler Öffnung bleiben in allen drei Varianten ca. 3 cm zwischen Glastür und WC.');
  D.version=126;
}
const showerSizes = [
  {width:'39,2', closed:'standard', open:'offen', entry:'59,0', basin:'61,5', clear:'59,0', leaf:'60,7', angle:'76,7'},
  {width:'35', closed:'fest-35', open:'fest-35-offen', entry:'61,3', basin:'60,9', clear:'60,9', leaf:'64,7', angle:'71,8'},
  {width:'30', closed:'fest-30', open:'fest-30-offen', entry:'63,4', basin:'60,0', clear:'60,0', leaf:'69,4', angle:'66,5'}
];
const sizeFor = v=>showerSizes.find(s=>s.closed===v||s.open===v);
const bath = D.rooms.find(room=>room.id==='bad-eg');
if(D.version<=126){
  const templates=D.views.filter(v=>v.room==='bad-eg'&&v.variant==='standard');
  for(const size of showerSizes.slice(1)){
    for(const variant of [size.closed,size.open]){
      for(const v of templates)D.views.push({...v,variant,id:v.id.replace('bad-eg-','bad-eg-'+variant+'-')});
    }
  }
  bath.facts[5]='Bei maximaler Öffnung bleiben in allen drei Varianten ca. 3 cm zwischen Glastür und WC.';
  D.version=127;
}
if(D.version===127){
  bath.facts[3]='Waschtischkante 10 cm von der Wand neben der Tür entfernt';
  D.version=128;
}
function showerControls(variant,view){
  const size=sizeFor(variant);
  const isOpen=variant===size.open;
  const chip=(target,label)=>{
    const image=view?D.views.find(v=>v.room==='bad-eg'&&v.variant===target&&v.id.split('-').pop()===view.id.split('-').pop()):null;
    const active=target===variant;
    return '<a class="chip '+(active?'active':'')+'" href="#/raum/bad-eg?variante='+target+(image?'&amp;bild='+image.id:'')+'"'+(active?' aria-current="true"':'')+'>'+label+'</a>';
  };
  return '<div class="bath-controls"><div role="group" aria-label="Festglas"><strong>Festglas</strong>'+
    showerSizes.map(s=>chip(isOpen?s.open:s.closed,s.width+' cm')).join('')+
    '</div><div role="group" aria-label="Türstellung">'+chip(size.closed,'Tür geschlossen')+chip(size.open,'Tür geöffnet')+'</div></div>';
}
function showerNote(v){
  const s=sizeFor(v);
  const rows=[
    ['Türblatt', 'leaf'],['Öffnungswinkel', 'angle'],['Am Wandprofil','entry'],
    ['Am Waschbecken','basin'],['Nutzbarer Einstieg','clear']
  ];
  return `<section class="bath-study" aria-label="Vergleich der Durchgänge">
  <div><h3>Durchgänge bei offener Tür</h3>
  <table><thead><tr><th scope="col">Festglas</th>${showerSizes.map(c=>`<th scope="col" class="${s===c?'chosen':''}">${c.width} cm</th>`).join('')}</tr></thead>
  <tbody>${rows.map(([label,key])=>`<tr><th scope="row">${label}</th>${showerSizes.map(c=>`<td class="${s===c?'chosen':''}">${c[key]}${key==='angle'?'°':''}</td>`).join('')}</tr>`).join('')}</tbody></table>
  <p>Maße in cm. Bei 3 cm Abstand zum WC ist der Durchgang ${s===showerSizes[0]?'am Wandprofil':'am Waschbecken'} am engsten. Dort bleiben <strong>${s.clear} cm</strong> frei.</p></div>
  <a href="duschbad-vergleich.png" target="_blank" rel="noopener"><img src="duschbad-vergleich.png" width="2400" height="1490" alt="Drei maßstäbliche Draufsichten mit den Abständen zwischen offener Tür, Wandprofil und Waschtisch.">Übersichtsskizze vergrößern ↗</a></section>`;
}
const $=s=>document.querySelector(s), esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let visibleViews=[],current=null,floor='Alle',lens='all',lastFocus=null;
function asset(v,thumb=false){
  const updatedBathView=v.room==='bad-eg'||v.room==='bad-og';
  const updatedFloorPlan=['grundrisse-standard-01','grundrisse-standard-02','grundrisse-standard-03','grundrisse-standard-04'].includes(v.id);
  const version=v.room==='bad-eg'?'20261230d':updatedBathView||updatedFloorPlan?'20261213f':'20261213b';
  return `images/${v.id}${thumb?'-thumb':''}.webp?v=${version}`;
}
const optics=v=>v.projection==='orthographic'?'Orthografisch':`${v.lens} mm`;
const variantName=v=>({azurblau:'Azurblau',blassblau:'Blassblau',eukalyptusgrau:'Eukalyptusgrau',graphitschwarz:'Graphitschwarz',gaeste:'Gästebett',alltag:'Alltag · Rudergerät',standard:'Ursprüngliche Basis','zwei-sessel-nah':'Standard · Gesprächsrunde','zwei-sessel':'Bisher · 2 Sessel','ein-sessel':'Fensterseite · 1 Sessel'}[v]||'Festgelegter Stand');
const frejaVariants = {
  'pax-reinsvoll': 'PAX · REINSVOLL',
  'pax-blumen': 'PAX mit Blümchengriffen',
  'stuva-malm': 'STUVA – MALM – KALLAX',
};
const formerFrejaPaxVariants = ['pax', 'pax-grimo', 'pax-vikanes'];
const frejaVariantNotes = {
  'pax-reinsvoll': 'Helles Graugrün mit glatter Front und runden Holzknöpfen. Die fliederfarbene Truhe greift den Farbton des ALLY-Teppichs auf.',
  'pax-blumen': 'Auf den beiden Holztüren sitzen 4 × 4 cm große Gänseblümchenknöpfe mit acht weißen Blütenblättern und gelber Mitte. <a href="#/raum/kind-freja?variante=pax-blumen&amp;bild=kind-freja-pax-blumen-11">Griffe im Detail ansehen&nbsp;↗</a>',
  'stuva-malm': 'Ab der Tür folgen der rote STUVA, die weiße MALM-Kommode und das KALLAX-Regal.',
};
const exteriorVariants = {
  'aussen-greige': { label: 'Greige · Standard', color: '#ADA498' },
  standard: { label: 'Mittelgrau', color: '#81888B' },
  'aussen-creme': { label: 'Beige / Creme', color: '#DFD4C4' },
  'aussen-hellgrau': { label: 'Hellgrau', color: '#BAB9B5' },
  'aussen-sandgrau': { label: 'Sandgrau', color: '#A79D8E' },
  'aussen-dunkelgrau': { label: 'Dunkelgrau', color: '#595959' },
};
const exteriorHero = D.views.find(v=>v.id==='aussen-greige-02');
function variantLabel(v,r){
  if(r.id==='bad-eg')return sizeFor(v).width+' cm Festglas · '+(v===sizeFor(v).open?'Tür geöffnet':'Tür geschlossen');
  if(r.id==='aussen')return exteriorVariants[v].label;
  if(r.id==='kind-freja')return frejaVariants[v];
  return variantName(v);
}
function variantChip(room,variant,active,imageId){
  const swatch=room.id==='aussen'?'<span class="variant-swatch" aria-hidden="true" style="--swatch:'+exteriorVariants[variant].color+'"></span>':'';
  const image=imageId?'&amp;bild='+imageId:'';
  return `<a class="chip ${active?'active':''}" href="#/raum/${room.id}?variante=${variant}${image}" ${active?'aria-current="true"':''}>${swatch}${variantLabel(variant,room)}</a>`;
}
function exteriorNote(variant){
  const {label,color}=exteriorVariants[variant];
  const detailId=(variant==='standard'?'aussen-standard':variant)+'-10';
  return `<p class="variant-note exterior-note">Röben Moorbrand lehm-bunt · ${label} (${color}). <a href="#/raum/aussen?variante=${variant}&amp;bild=${detailId}">Fugenfarben in der Nahaufnahme vergleichen&nbsp;↗</a></p>`;
}
function variantsFor(r){
  if(r.id==='bad-eg')return showerSizes.flatMap(s=>[s.closed,s.open]);
  if(r.id==='aussen')return Object.keys(exteriorVariants);
  if(r.id==='kind-freja')return Object.keys(frejaVariants);
  if(r.id==='arbeiten')return ['alltag','gaeste'];
  if(r.id==='wohnen')return ['zwei-sessel-nah','standard','ein-sessel'];
  return [];
}
function route(){const parts=location.hash.slice(1).split('?');const path=parts[0].split('/').filter(Boolean);return {room:path[0]==='raum'?D.rooms.find(r=>r.id===path[1]):null,params:new URLSearchParams(parts[1]||'')}}
function heroFor(r){if(r.id==='aussen')return exteriorHero;if(r.id==='wohnen')return D.views.find(v=>v.id==='wohnen-zwei-sessel-nah-13');return D.views.find(v=>v.room===r.id&&(r.id!=='kind-freja'||v.id==='kind-freja-pax-reinsvoll-03'))}
function card(r){const views=D.views.filter(v=>v.room===r.id);return `<a class="room-card" href="#/raum/${r.id}"><img src="${asset(heroFor(r),true)}" alt="${esc(r.title)}" loading="lazy" width="720" height="480"><div class="card-meta"><span>${esc(r.floor)}</span><span>${views.length} ANSICHTEN${variantsFor(r).length?' · '+variantsFor(r).length+' VARIANTEN':''}</span></div><h3>${esc(r.title)}<span aria-hidden="true">↗︎</span></h3><p>${esc(r.summary)}</p></a>`}
const productsFor=r=>(window.HOUSE_PRODUCTS||{})[r.id]||[];
function productList(r){return `<ul class="product-list">${productsFor(r).map(p=>`<li><span class="product-name">${esc(p.name)}${p.url&&/^https:\/\//.test(p.url)?` <a class="product-link" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(p.name)}: Produktseite öffnen (neuer Tab)" title="Produktseite öffnen"><span aria-hidden="true">↗</span></a>`:''}</span>${p.detail?`<span class="product-detail">${esc(p.detail)}</span>`:''}</li>`).join('')}</ul>`}
function productOverview(){return `<section class="section product-section" id="produkte"><div class="section-head"><div><p class="eyebrow">MÖBEL, LICHT & MATERIALIEN</p><h2>Unsere Einrichtung.</h2><p>Nach Räumen geordnet. Das kleine ↗ hinter einem Produkt führt zur vorhandenen Produktreferenz oder zum Datenblatt.</p></div></div><div class="product-grid">${D.rooms.filter(r=>productsFor(r).length).map(r=>`<details class="product-room"><summary><span>${esc(r.title)}</span><span class="product-count">${productsFor(r).length} Einträge</span></summary>${productList(r)}<a class="product-room-view" href="#/raum/${r.id}">Raum ansehen →</a></details>`).join('')}</div></section>`}
function renderHome(){content.innerHTML=`<section class="hero"><div><p class="eyebrow">EIN HAUS. VIELE PERSPEKTIVEN.</p><h1>Das Haus<br><em>im Überblick.</em></h1><p class="intro">Der aktuelle Planungsstand – Raum für Raum, vom Garten bis unter das Dach. Zum Anschauen, Vergleichen und Weiterdenken.</p><div class="stats"><div><strong>${D.rooms.length}</strong><span>Bereiche</span></div><div><strong>${D.views.length}</strong><span>Ansichten</span></div><div><strong>03</strong><span>Wohnzimmer-Anordnungen</span></div></div></div><a class="hero-image" href="#/raum/aussen"><img src="${asset(exteriorHero)}" alt="Unser Haus mit Photovoltaik, Terrasse und Garten" width="1800" height="1200"><span class="image-label">HAUS & GARTEN &nbsp; ↗︎</span></a></section><section class="section"><div class="section-head"><div><p class="eyebrow">DER RUNDGANG</p><h2>Jeder Raum im Blick.</h2></div><div class="filters" aria-label="Bereich filtern">${['Alle','Außen','EG','OG','Übersicht'].map(f=>`<button class="chip ${floor===f?'active':''}" data-floor="${f}" aria-pressed="${floor===f}">${{EG:'Erdgeschoss',OG:'Obergeschoss',Übersicht:'Grundrisse'}[f]||f}</button>`).join('')}</div></div><div class="room-grid">${D.rooms.filter(r=>floor==='Alle'||r.floor===floor).map(card).join('')}</div></section>${productOverview()}`;content.querySelectorAll('[data-floor]').forEach(b=>b.onclick=()=>{floor=b.dataset.floor;renderHome()})}
function galleryCard(v){
  const shape=v.portrait?'width="432" height="720" style="height:auto;object-fit:contain"':'width="720" height="480"';
  return `<figure class="view-card"><button data-view="${v.id}" aria-label="${esc(v.title)} vergrößern"><img src="${asset(v,true)}" alt="${esc(v.title)}" loading="lazy" ${shape}><span class="expand">Vergrößern ↗︎</span></button><figcaption><span>${esc(v.title)}</span><span class="lens">${optics(v)}</span></figcaption></figure>`;
}
function renderRoom(r,params){
  const options=variantsFor(r);
  let variant=params.get('variante')||options[0]||'standard';
  if(r.id==='kind-freja'){
    const picture=params.get('bild')?.match(/^kind-freja-pax(?:-grimo|-vikanes)?-(0[1-7])$/);
    if(picture)params.set('bild',`kind-freja-pax-reinsvoll-${picture[1]}`);
    if(formerFrejaPaxVariants.includes(variant))variant='pax-reinsvoll';
  }
  if(['aussen','kind-freja','bad-eg'].includes(r.id)&&!params.has('variante')){
    variant=D.views.find(v=>v.room===r.id&&v.id===params.get('bild'))?.variant||variant;
  }
  if(r.id==='wohnen'&&variant==='zwei-sessel'){variant='zwei-sessel-nah';if(params.has('bild'))params.set('bild',params.get('bild').replace('zwei-sessel-','zwei-sessel-nah-'));}if(options.length&&!options.includes(variant))variant=options[0];const all=D.views.filter(v=>v.room===r.id&&(!options.length||v.variant===variant));visibleViews=all.filter(v=>lens==='all'||(lens==='plan'?v.projection==='orthographic':v.projection==='perspective'&&(lens==='wide'?v.lens<=24:lens==='normal'?v.lens>24&&v.lens<40:v.lens>=40)));
content.innerHTML=`<div class="breadcrumb"><a href="#/">← Alle Räume</a> &nbsp; / &nbsp; ${esc(r.floor)}</div><section class="room-head"><div><span class="eyebrow">${esc(r.floor)} · PLANUNGSSTAND ${D.version}</span><h1>${esc(r.title)}</h1><p>${esc(r.summary)}</p></div><div class="facts"><span class="eyebrow">IM AKTUELLEN MODELL</span><ul>${r.facts.map(f=>`<li>${esc(f)}</li>`).join('')}</ul></div></section>${productsFor(r).length?`<details class="room-products"><summary>Möbel & Produkte · ${productsFor(r).length} Einträge</summary>${productList(r)}</details>`:''}<section class="section"><div class="gallery-toolbar"><div>${r.id==='bad-eg'?showerControls(variant):options.length?`<div class="filters${r.id==='aussen'?' exterior-variants':''}" role="group" aria-label="${r.id==='aussen'?'Fugenfarbe':'Raumvariante'}">${options.map(v=>variantChip(r,v,variant===v)).join('')}</div>`:`<span class="eyebrow">${all.length} ANSICHTEN · RAUMPERSPEKTIVEN</span>`}</div><label>Bildausschnitt<select id="lens"><option value="all">Alle Ansichten</option><option value="wide">Weitwinkel · bis 24 mm</option><option value="normal">Perspektive · 25–39 mm</option><option value="detail">Fernansichten · ab 40 mm</option><option value="plan">Orthografisch / Draufsicht</option></select></label></div>${r.id==='bad-eg'?showerNote(variant):''}${r.id==='aussen'?exteriorNote(variant):''}${r.id==='kind-freja'?`<p class="variant-note">${frejaVariantNotes[variant]}</p>`:''}${r.id==='wohnen'?`<p class="variant-note">${variant==='standard'?'Bisheriger Stand als Referenz.':'Récamiere zur Fensterseite; '+(['zwei-sessel','zwei-sessel-nah'].includes(variant)?'zwei zum Sofa und zueinander ausgerichtete Sessel mit mittigem Couchtisch und freiem Parkett':'ein Sessel')+' am Übergang zum Essbereich. Sofa, KALLAX und Fernseher bleiben an denselben Wänden.'} ${variant==='zwei-sessel-nah'?'Der rechte Sessel ist für bessere Erreichbarkeit des Couchtischs 20 cm herangerückt. ':''}Beim Umschalten entsprechen sich die Ansichten in Reihenfolge, Kameraposition und Brennweite.</p>`:''}${r.id==='arbeiten'?`<p class="variant-note">${variant==='gaeste'?'Für Besuch: Bett 140 × 200 cm, Tisch auf 82 cm und Stuhl darunter eingeschoben. Die Alltagsvariante bleibt die Grundlage für weitere Planung.':'Alltag mit Concept2-Rudergerät. Für die Nutzung als Gästezimmer wird der Raum vorübergehend umgebaut.'}</p>`:''}<div class="gallery">${visibleViews.map(galleryCard).join('')||'<p class="empty">Für diesen Filter gibt es hier keine Ansicht.</p>'}</div><p class="small">Brennweiten beziehen sich auf die virtuelle Kamera. Weitwinkel zeigen mehr Raum, lassen Abstände aber größer wirken. Orthografische Ansichten helfen beim Vergleich der Anordnung.</p><nav class="room-nav" aria-label="Weitere Räume">${D.rooms.filter(o=>o.id!==r.id).map(o=>`<a href="#/raum/${o.id}">${esc(o.title)}</a>`).join('')}</nav></section>`;
$('#lens').value=lens;$('#lens').onchange=e=>{lens=e.target.value;renderRoom(r,params)};content.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>openView(b.dataset.view));const id=params.get('bild');if(id&&all.some(v=>v.id===id)){visibleViews=all;openView(id)}}
function render(){if(viewer.open)viewer.close();const {room,params}=route();if(room)renderRoom(room,params);else renderHome()}
function openView(id){
  current=D.views.find(v=>v.id===id);
  if(!current)return;
  if(!viewer.open)lastFocus=document.activeElement;
  const r=D.rooms.find(r=>r.id===current.room);
  const variants=variantsFor(r);
  $('#view-room').textContent=`${r.title} · ${variants.length?variantLabel(current.variant,r):'Festgelegter Stand'} · ${optics(current)}`;
  $('#view-title').textContent=current.title;

  const compare=$('#view-variants');
  compare.hidden=!['aussen','wohnen','kind-freja','bad-eg'].includes(r.id);
  compare.classList.toggle('exterior-variants',r.id==='aussen');
  const compareLabel = {
    aussen: 'Fugenfarben vergleichen',
    'bad-eg': 'Festglas und Türstellung vergleichen',
    'kind-freja': 'Schrankvarianten vergleichen',
  };
  compare.setAttribute('aria-label',compareLabel[r.id]||'Anordnung vergleichen');
  const perspective=current.id.split('-').pop();
  compare.innerHTML=compare.hidden?'':r.id==='bad-eg'?showerControls(current.variant,current):variants.map(variant=>{
    const candidates=D.views.filter(view=>view.room===r.id&&view.variant===variant);
    const match=candidates.find(view=>view.id.split('-').pop()===perspective)||candidates[0];
    return variantChip(r,variant,current.variant===variant,match.id);
  }).join('');

  $('#large-image').src=asset(current);
  $('#large-image').alt=current.title;
  $('#original').href=asset(current);
  $('#view-count').textContent=`${visibleViews.findIndex(v=>v.id===id)+1} / ${visibleViews.length}`;
  if(!viewer.open)viewer.showModal();
}
$('#close').onclick=()=>viewer.close();viewer.addEventListener('close',()=>lastFocus?.focus());$('#prev').onclick=()=>step(-1);$('#next').onclick=()=>step(1);function step(n){const i=visibleViews.findIndex(v=>v.id===current.id);openView(visibleViews[(i+n+visibleViews.length)%visibleViews.length].id)}
document.addEventListener('keydown',e=>{if(!viewer.open||['TEXTAREA','INPUT','SELECT'].includes(document.activeElement.tagName))return;if(e.key==='ArrowLeft')step(-1);if(e.key==='ArrowRight')step(1)});
window.addEventListener('hashchange',()=>{lens='all';render();location.hash==='#/produkte'?$('#produkte')?.scrollIntoView():window.scrollTo(0,0)});render();

if(location.hash==='#/produkte')$('#produkte')?.scrollIntoView();
