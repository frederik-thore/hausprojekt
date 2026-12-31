'use strict';
(()=>{
const hallOptions={
  standard:['Ohne Regale','Die Nische zwischen den Kinderzimmern bleibt frei.'],
  metod:['BILLY 80 + 2 GNEDBY','Ein 80 cm breites BILLY zwischen zwei GNEDBY. Die Reihe ist 120 cm breit, seitlich bleiben jeweils 53 cm frei. Unten verdecken zwei weiße VEDDINGE-Fronten das durchgehende Fach. Die Montage am BILLY ist eine Sonderlösung.'],
  billy:['Mit 4 × BILLY','Vier BILLY sind durchgehend 28 cm tief. Die Reihe ist 160 cm breit, seitlich bleiben jeweils 33 cm frei.'],
  trio:['3 BILLY + 2 GNEDBY','Drei BILLY in der Mitte, je ein GNEDBY außen. Die Reihe ist 160 cm breit, seitlich bleiben jeweils 33 cm frei.'],
  kombi:['2 BILLY + 4 GNEDBY','Zwei BILLY in der Mitte, je zwei GNEDBY außen. Die Reihe ist 160 cm breit, seitlich bleiben jeweils 33 cm frei.'],
  vier:['4 BILLY + 2 GNEDBY','Vier BILLY in der Mitte, je ein GNEDBY außen. Die Reihe ist 200 cm breit, seitlich bleiben jeweils 13 cm frei.'],
  breit:['3 BILLY + 4 GNEDBY','Drei BILLY in der Mitte, je zwei GNEDBY außen. Die Reihe ist 200 cm breit, seitlich bleiben jeweils 13 cm frei.'],
  sechs:['2 BILLY + 6 GNEDBY','Zwei BILLY in der Mitte, je drei GNEDBY außen. Die Reihe ist 200 cm breit, seitlich bleiben jeweils 13 cm frei.']
};
if(D.version>=131 && D.version<137){
  const base=D.views.filter(v=>v.room==='flur-og'&&v.variant==='standard');
  const extra=Object.keys(hallOptions).filter(k=>!D.views.some(v=>v.room==='flur-og'&&v.variant===k))
    .flatMap(variant=>base.map(v=>({...v,id:v.id.replace('standard',variant),variant})));
  D.views.splice(D.views.map(v=>v.room).lastIndexOf('flur-og')+1,0,...extra);
  D.rooms.find(r=>r.id==='flur-og').facts[0]='Die Nische zwischen den Kinderzimmern ist 226 cm breit. Die mittigen Regalreihen lassen beidseitig 53, 33 oder 13 cm frei.';
  D.version=137;
}
hallNote=function(variant){
  const info=hallOptions[variant][1];
  if(variant==='metod')return `<p class="variant-note">${info}<br><a href="https://www.ikea.com/de/de/p/billy-buecherregal-weiss-00263850/" target="_blank" rel="noopener">BILLY 80 ↗</a> · <a href="https://www.ikea.com/de/de/p/veddinge-tuer-weiss-40205429/" target="_blank" rel="noopener">VEDDINGE 40 × 100 ↗</a> · <a href="https://www.ikea.com/de/de/p/gnedby-regal-weiss-40277143/" target="_blank" rel="noopener">GNEDBY ↗</a></p>`;
  const mixed=['kombi','trio','vier','sechs','breit'].includes(variant);
  const detail=mixed?' Die äußeren Regale springen um 11 cm zurück.':'';
  const billy='<a href="https://www.ikea.com/de/de/p/billy-buecherregal-weiss-50263838/" target="_blank" rel="noopener">BILLY (40 × 28 × 202 cm) ↗</a>';
  const gnedby='<a href="https://www.ikea.com/de/de/p/gnedby-regal-weiss-40277143/" target="_blank" rel="noopener">GNEDBY (20 × 17 × 202 cm) ↗</a>';
  return `<p class="variant-note">${info}${detail}${variant==='standard'?'':'<br>'+billy}${mixed?' · '+gnedby:''}</p>`;
};
const otherVariants=variantsFor, otherLabel=variantLabel;
variantsFor=r=>r.id==='flur-og'?Object.keys(hallOptions):otherVariants(r);
variantLabel=(v,r)=>r.id==='flur-og'?hallOptions[v][0]:otherLabel(v,r);
render();
})();
