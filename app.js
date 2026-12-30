'use strict';
const D=window.HOUSE_DATA, content=document.querySelector('#content'), viewer=document.querySelector('#viewer');
const bath=D.rooms.find(room=>room.id==='bad-eg');
if(D.version===125){
  bath.facts.splice(3,1,'Waschtischkante 10 cm von der Wand neben der Tür entfernt','WC-Mittelachse 46 cm von der rechten Wand entfernt','35 cm Festglas und 64,7 cm breite Glastür. Bei maximaler Öffnung bleiben 3 cm zum WC und 60,9 cm Durchgang am Waschtisch.');
  D.version=129;
}
if(D.version===129){
  const first=D.views.findIndex(v=>v.room==='flur-og');
  const existing=D.views.filter(v=>v.room==='flur-og');
  const additions=[
  {
    "id": "flur-og-standard-07",
    "room": "flur-og",
    "title": "Nische zwischen den Kinderzimmern",
    "lens": 22,
    "projection": "perspective",
    "variant": "standard"
  },
  {
    "id": "flur-og-standard-08",
    "room": "flur-og",
    "title": "Blick vom Treppenabsatz",
    "lens": 18,
    "projection": "perspective",
    "variant": "standard"
  },
  {
    "id": "flur-og-standard-09",
    "room": "flur-og",
    "title": "Nische und Türbereiche · Draufsicht",
    "lens": 50,
    "projection": "orthographic",
    "variant": "standard"
  },
  {
    "id": "flur-og-standard-10",
    "room": "flur-og",
    "title": "Aus Henriks Zimmer in den Flur",
    "lens": 18,
    "projection": "perspective",
    "variant": "standard"
  },
  {
    "id": "flur-og-standard-11",
    "room": "flur-og",
    "title": "Aus Frejas Zimmer in den Flur",
    "lens": 18,
    "projection": "perspective",
    "variant": "standard"
  },
  {
    "id": "flur-og-standard-12",
    "room": "flur-og",
    "title": "Vom Schlafzimmer zur Nische",
    "lens": 21,
    "projection": "perspective",
    "variant": "standard"
  },
  {
    "id": "flur-og-standard-13",
    "room": "flur-og",
    "title": "Vom Familienbad zur Nische",
    "lens": 21,
    "projection": "perspective",
    "variant": "standard"
  },
  {
    "id": "flur-og-standard-14",
    "room": "flur-og",
    "title": "Regalfächer auf Augenhöhe",
    "lens": 40,
    "projection": "perspective",
    "variant": "standard"
  }
];
  const withBilly=[...additions,...existing].map(v=>({...v,id:v.id.replace('standard','billy'),variant:'billy'}));
  D.views.splice(first,existing.length,...additions,...existing,...withBilly);
  D.rooms.find(r=>r.id==='flur-og').facts.unshift('Vier weiße BILLY-Regale mit Büchern, Keramik und Pflanzen als Option. Die 160 cm breite Reihe steht mittig in der 226 cm breiten Nische.');
  D.version=131;
  D.date='2026-12-31';
}
function hallNote(variant){
  const info=variant==='billy'?'Die vier Regale messen je 40 × 28 × 202 cm. Links und rechts bleiben jeweils 33 cm bis zur Wand.':'Die Nische zwischen den Kinderzimmern bleibt frei.';
  return `<p class="variant-note">${info} <a href="https://www.ikea.com/de/de/p/billy-buecherregal-weiss-50263838/" target="_blank" rel="noopener">BILLY bei IKEA ↗</a></p>`;
}
function showerNote(){
  return `<section class="bath-study" aria-label="Durchgänge im Duschbad">
    <div><h3>Dusche mit 35 cm Festglas</h3>
    <table><tbody>
    <tr><th scope="row">Türblatt</th><td>64,7 cm</td></tr>
    <tr><th scope="row">Öffnungswinkel</th><td>71,8°</td></tr>
    <tr><th scope="row">Abstand zum WC</th><td>3,0 cm</td></tr>
    <tr><th scope="row">Durchgang am Wandprofil</th><td>61,3 cm</td></tr>
    <tr><th scope="row">Durchgang am Waschbecken</th><td>60,9 cm</td></tr>
    </tbody></table>
    <p>Bei maximal geöffneter Tür ist der Einstieg am Waschbecken am schmalsten.</p></div>
    <a href="duschbad-35.png" target="_blank" rel="noopener"><img src="duschbad-35.png" width="1680" height="2284" alt="Draufsicht mit 35 cm Festglas und den Abständen am Wandprofil und am Waschtisch">Skizze vergrößern ↗</a></section>`;
}
const $=s=>document.querySelector(s), esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let visibleViews=[],current=null,floor='Alle',lens='all',lastFocus=null;
function asset(v,thumb=false){
  const egOverview=['flur-eg-standard-07','grundrisse-standard-01','grundrisse-standard-03'].includes(v.id);
  const updatedFloorPlan=['grundrisse-standard-02','grundrisse-standard-04'].includes(v.id);
  const version=v.room==='flur-og'?'20261231b':egOverview?'20261230f':v.room==='bad-eg'?'20261230e':v.room==='bad-og'||updatedFloorPlan?'20261213f':'20261213b';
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
  if(r.id==='flur-og')return v==='billy'?'Mit 4 × BILLY':'Ohne Regale';
  if(r.id==='bad-eg')return v==='offen'?'Tür geöffnet':'Tür geschlossen';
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
  if(r.id==='flur-og')return ['standard','billy'];
  if(r.id==='bad-eg')return ['standard','offen'];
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
  if(r.id==='bad-eg'){
    if(params.has('bild'))params.set('bild',params.get('bild').replace(/^bad-eg-fest-\d+-/,'bad-eg-'));
    if(params.get('variante')?.startsWith('fest-'))params.set('variante',params.get('variante').endsWith('-offen')?'offen':'standard');
  }
  const options=variantsFor(r);
  let variant=params.get('variante')||options[0]||'standard';
  if(r.id==='kind-freja'){
    const picture=params.get('bild')?.match(/^kind-freja-pax(?:-grimo|-vikanes)?-(0[1-7])$/);
    if(picture)params.set('bild',`kind-freja-pax-reinsvoll-${picture[1]}`);
    if(formerFrejaPaxVariants.includes(variant))variant='pax-reinsvoll';
  }
  if(['aussen','kind-freja','bad-eg','flur-og'].includes(r.id)&&!params.has('variante')){
    variant=D.views.find(v=>v.room===r.id&&v.id===params.get('bild'))?.variant||variant;
  }
  if(r.id==='wohnen'&&variant==='zwei-sessel'){variant='zwei-sessel-nah';if(params.has('bild'))params.set('bild',params.get('bild').replace('zwei-sessel-','zwei-sessel-nah-'));}if(options.length&&!options.includes(variant))variant=options[0];const all=D.views.filter(v=>v.room===r.id&&(!options.length||v.variant===variant));visibleViews=all.filter(v=>lens==='all'||(lens==='plan'?v.projection==='orthographic':v.projection==='perspective'&&(lens==='wide'?v.lens<=24:lens==='normal'?v.lens>24&&v.lens<40:v.lens>=40)));
content.innerHTML=`<div class="breadcrumb"><a href="#/">← Alle Räume</a> &nbsp; / &nbsp; ${esc(r.floor)}</div><section class="room-head"><div><span class="eyebrow">${esc(r.floor)} · PLANUNGSSTAND ${D.version}</span><h1>${esc(r.title)}</h1><p>${esc(r.summary)}</p></div><div class="facts"><span class="eyebrow">IM AKTUELLEN MODELL</span><ul>${r.facts.map(f=>`<li>${esc(f)}</li>`).join('')}</ul></div></section>${productsFor(r).length?`<details class="room-products"><summary>Möbel & Produkte · ${productsFor(r).length} Einträge</summary>${productList(r)}</details>`:''}<section class="section"><div class="gallery-toolbar"><div>${options.length?`<div class="filters${r.id==='aussen'?' exterior-variants':''}" role="group" aria-label="${r.id==='aussen'?'Fugenfarbe':'Raumvariante'}">${options.map(v=>variantChip(r,v,variant===v)).join('')}</div>`:`<span class="eyebrow">${all.length} ANSICHTEN · RAUMPERSPEKTIVEN</span>`}</div><label>Bildausschnitt<select id="lens"><option value="all">Alle Ansichten</option><option value="wide">Weitwinkel · bis 24 mm</option><option value="normal">Perspektive · 25–39 mm</option><option value="detail">Fernansichten · ab 40 mm</option><option value="plan">Orthografisch / Draufsicht</option></select></label></div>${r.id==='flur-og'?hallNote(variant):''}${r.id==='bad-eg'?showerNote():''}${r.id==='aussen'?exteriorNote(variant):''}${r.id==='kind-freja'?`<p class="variant-note">${frejaVariantNotes[variant]}</p>`:''}${r.id==='wohnen'?`<p class="variant-note">${variant==='standard'?'Bisheriger Stand als Referenz.':'Récamiere zur Fensterseite; '+(['zwei-sessel','zwei-sessel-nah'].includes(variant)?'zwei zum Sofa und zueinander ausgerichtete Sessel mit mittigem Couchtisch und freiem Parkett':'ein Sessel')+' am Übergang zum Essbereich. Sofa, KALLAX und Fernseher bleiben an denselben Wänden.'} ${variant==='zwei-sessel-nah'?'Der rechte Sessel ist für bessere Erreichbarkeit des Couchtischs 20 cm herangerückt. ':''}Beim Umschalten entsprechen sich die Ansichten in Reihenfolge, Kameraposition und Brennweite.</p>`:''}${r.id==='arbeiten'?`<p class="variant-note">${variant==='gaeste'?'Für Besuch: Bett 140 × 200 cm, Tisch auf 82 cm und Stuhl darunter eingeschoben. Die Alltagsvariante bleibt die Grundlage für weitere Planung.':'Alltag mit Concept2-Rudergerät. Für die Nutzung als Gästezimmer wird der Raum vorübergehend umgebaut.'}</p>`:''}<div class="gallery">${visibleViews.map(galleryCard).join('')||'<p class="empty">Für diesen Filter gibt es hier keine Ansicht.</p>'}</div><p class="small">Brennweiten beziehen sich auf die virtuelle Kamera. Weitwinkel zeigen mehr Raum, lassen Abstände aber größer wirken. Orthografische Ansichten helfen beim Vergleich der Anordnung.</p><nav class="room-nav" aria-label="Weitere Räume">${D.rooms.filter(o=>o.id!==r.id).map(o=>`<a href="#/raum/${o.id}">${esc(o.title)}</a>`).join('')}</nav></section>`;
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
  compare.hidden=!['aussen','wohnen','kind-freja','bad-eg','flur-og'].includes(r.id);
  compare.classList.toggle('exterior-variants',r.id==='aussen');
  const compareLabel = {
    aussen: 'Fugenfarben vergleichen',
    'bad-eg': 'Türstellung vergleichen',
    'flur-og': 'Flur mit und ohne BILLY vergleichen',
    'kind-freja': 'Schrankvarianten vergleichen',
  };
  compare.setAttribute('aria-label',compareLabel[r.id]||'Anordnung vergleichen');
  const perspective=current.id.split('-').pop();
  compare.innerHTML=compare.hidden?'':variants.map(variant=>{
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
