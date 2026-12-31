'use strict';
(()=>{
const hallOptions={
  wolke:['3 × BILLY · Wolke – Nebel – Wolke','Drei weiße BILLY à 40 cm. Die OXBERG-Türen und die Böden direkt darüber sind außen in „Blau mit Wolke“ und mittig in „Blau mit Nebel“ dargestellt. Die Knöpfe bleiben weiß.'],
  nebel:['3 × BILLY · Nebel – Nebel – Nebel','Drei weiße BILLY à 40 cm mit OXBERG-Türen und den Böden direkt darüber in „Blau mit Nebel“. Die Knöpfe bleiben weiß.'],
  blau:['3 × BILLY · Blau / Weiß','Drei blaue BILLY à 40 cm mit weißen OXBERG-Türen und weißen Knöpfen. Die 120 cm breite Reihe lässt auf jeder Seite 53 cm frei. Der Blauton ist dem IKEA-Produktfoto angenähert.'],
  trio40:['3 × BILLY · Weiß','Drei weiße BILLY à 40 cm mit weißen OXBERG-Türen unten. Seitlich bleiben jeweils 53 cm frei.'],
  duo40:['2 × BILLY · Weiß','Zwei weiße BILLY à 40 cm mit weißen OXBERG-Türen unten. Seitlich bleiben jeweils 73 cm frei.'],
  standard:['Freier Flur','Die Nische zwischen den Kinderzimmern bleibt frei.']
};
const keys=Object.keys(hallOptions);
const first=D.views.findIndex(v=>v.room==='flur-og');
const hall=D.views.filter(v=>v.room==='flur-og');
const base=hall.filter(v=>v.variant==='standard');
for(const [i,step] of [7,9,13].entries()){
 const id='flur-og-standard-'+(15+i);
 if(!base.some(v=>v.id===id))base.push({...base[0],id,title:'Treppenaufgang · Stufe '+step,lens:26,projection:'perspective'});
}
const selected=keys.flatMap(variant=>base.map(v=>({...v,id:v.id.replace('standard',variant),variant})));
D.views.splice(first,hall.length,...selected);
D.rooms.find(r=>r.id==='flur-og').facts[0]='Die Nische ist 226 cm breit. Die mittigen BILLY-Reihen lassen mit drei Regalen je 53 cm und mit zwei Regalen je 73 cm frei.';
D.version=145;
hallNote=function(variant){
  const info=hallOptions[variant][1];
  if(variant==='standard')return '<p class="variant-note">'+info+'</p>';
  const colors=variant==='nebel'?'<br><a href="https://www.misspompadour.de/p/misspompadour-blau-mit-nebel/" target="_blank" rel="noopener"><i class="farbpunkt" style="background:#889DAA"></i>Blau mit Nebel ↗</a> · Digitale Farbannäherung':variant==='wolke'?`<br><a href="https://www.misspompadour.de/p/misspompadour-blau-mit-wolke/" target="_blank" rel="noopener"><i class="farbpunkt" style="background:#B3CBD8"></i>Blau mit Wolke ↗</a> · <a href="https://www.misspompadour.de/p/misspompadour-blau-mit-nebel/" target="_blank" rel="noopener"><i class="farbpunkt" style="background:#889DAA"></i>Blau mit Nebel ↗</a> · Digitale Farbannäherung`:'';
  return `<p class="variant-note">${info}${colors}<br><a href="https://www.ikea.com/de/de/p/billy-buecherregal-${variant==='blau'?'blau-40594928':'weiss-50263838'}/" target="_blank" rel="noopener">BILLY 40${variant==='blau'?' · Blau':''} ↗</a> · <a href="https://www.ikea.com/de/de/p/oxberg-tuer-weiss-50275596/" target="_blank" rel="noopener">OXBERG 40 × 97 ↗</a></p>`;
};
const oldRoute=route;
route=()=>{
 const result=oldRoute(),p=result.params;
 if(result.room?.id==='flur-og'){
  if(p.has('variante')&&!keys.includes(p.get('variante')))p.set('variante','wolke');
  const id=p.get('bild');
  if(id&&!selected.some(v=>v.id===id)&&/^flur-og-.+-\d\d$/.test(id))p.set('bild','flur-og-'+(p.get('variante')||'wolke')+'-'+id.slice(-2));
 }
 return result;
};
const otherVariants=variantsFor, otherLabel=variantLabel;
variantsFor=r=>r.id==='flur-og'?keys:otherVariants(r);
variantLabel=(v,r)=>r.id==='flur-og'?hallOptions[v][0]:otherLabel(v,r);
render();
})();
