'use strict';
function configureHall(data){
 const room=data.rooms.find(r=>r.id==='flur-og');
 const hall=[
  {
    "id": "flur-og-nebel-07",
    "room": "flur-og",
    "title": "Nische zwischen den Kinderzimmern",
    "lens": 22,
    "projection": "perspective",
    "variant": "nebel"
  },
  {
    "id": "flur-og-nebel-08",
    "room": "flur-og",
    "title": "Blick vom Treppenabsatz",
    "lens": 18,
    "projection": "perspective",
    "variant": "nebel"
  },
  {
    "id": "flur-og-nebel-09",
    "room": "flur-og",
    "title": "Nische und Türbereiche · Draufsicht",
    "lens": 50,
    "projection": "orthographic",
    "variant": "nebel"
  },
  {
    "id": "flur-og-nebel-10",
    "room": "flur-og",
    "title": "Aus Henriks Zimmer in den Flur",
    "lens": 18,
    "projection": "perspective",
    "variant": "nebel"
  },
  {
    "id": "flur-og-nebel-11",
    "room": "flur-og",
    "title": "Aus Frejas Zimmer in den Flur",
    "lens": 18,
    "projection": "perspective",
    "variant": "nebel"
  },
  {
    "id": "flur-og-nebel-12",
    "room": "flur-og",
    "title": "Vom Schlafzimmer zur Nische",
    "lens": 21,
    "projection": "perspective",
    "variant": "nebel"
  },
  {
    "id": "flur-og-nebel-13",
    "room": "flur-og",
    "title": "Vom Familienbad zur Nische",
    "lens": 21,
    "projection": "perspective",
    "variant": "nebel"
  },
  {
    "id": "flur-og-nebel-14",
    "room": "flur-og",
    "title": "Regalfächer auf Augenhöhe",
    "lens": 40,
    "projection": "perspective",
    "variant": "nebel"
  },
  {
    "id": "flur-og-nebel-06",
    "room": "flur-og",
    "title": "Vom Flur in Frejas Zimmer",
    "lens": 24,
    "projection": "perspective",
    "variant": "nebel"
  },
  {
    "id": "flur-og-nebel-01",
    "room": "flur-og",
    "title": "Flur · Übersicht",
    "lens": 22.0,
    "projection": "perspective",
    "variant": "nebel"
  },
  {
    "id": "flur-og-nebel-02",
    "room": "flur-og",
    "title": "Flur · Weitwinkel",
    "lens": 18.0,
    "projection": "perspective",
    "variant": "nebel"
  },
  {
    "id": "flur-og-nebel-03",
    "room": "flur-og",
    "title": "Treppenankunft",
    "lens": 25.0,
    "projection": "perspective",
    "variant": "nebel"
  },
  {
    "id": "flur-og-nebel-04",
    "room": "flur-og",
    "title": "Blick die Treppe hinunter",
    "lens": 18.0,
    "projection": "perspective",
    "variant": "nebel"
  },
  {
    "id": "flur-og-nebel-05",
    "room": "flur-og",
    "title": "Galerie und Übergang zu den Zimmern",
    "lens": 18,
    "projection": "perspective",
    "variant": "nebel"
  },
  {
    "id": "flur-og-nebel-15",
    "room": "flur-og",
    "title": "Treppenaufgang · Stufe 7",
    "lens": 26,
    "projection": "perspective",
    "variant": "nebel"
  },
  {
    "id": "flur-og-nebel-16",
    "room": "flur-og",
    "title": "Treppenaufgang · Stufe 9",
    "lens": 26,
    "projection": "perspective",
    "variant": "nebel"
  },
  {
    "id": "flur-og-nebel-17",
    "room": "flur-og",
    "title": "Treppenaufgang · Stufe 13",
    "lens": 26,
    "projection": "perspective",
    "variant": "nebel"
  }
];
 const first=data.views.findIndex(v=>v.room===room.id);
 data.views=data.views.filter(v=>v.room!==room.id);
 data.views.splice(first,0,...hall);
 room.facts=["Drei weiße BILLY à 40 cm mittig in der 226 cm breiten Nische. Alle drei OXBERG-Türen und die Festböden darüber in „Blau mit Nebel“.", "Glasgeländer im aktuellen Modellstand", "BARLAST-Beleuchtung", "Dachschräge und Bodentreppenzugang"];
 data.version=146;
 data.date='2026-12-31';
}
function hallNote(){
 return '<p class="variant-note"><a href="https://www.misspompadour.de/p/misspompadour-blau-mit-nebel/" target="_blank" rel="noopener"><i class="farbpunkt" style="background:#889DAA"></i>Blau mit Nebel ↗</a> · Digitale Farbannäherung · <a href="https://www.ikea.com/de/de/p/billy-buecherregal-weiss-50263838/" target="_blank" rel="noopener">BILLY 40 ↗</a> · <a href="https://www.ikea.com/de/de/p/oxberg-tuer-weiss-50275596/" target="_blank" rel="noopener">OXBERG 40 × 97 ↗</a></p>';
}
