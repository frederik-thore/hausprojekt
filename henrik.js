'use strict';
function configureHenrik(data) {
  const room = data.rooms.find(r => r.id === 'kind-henrik');
  const extra = [
  {
    "id": "kind-henrik-standard-09",
    "room": "kind-henrik",
    "title": "Alle fünf Griffpaare von vorn",
    "lens": 32,
    "projection": "perspective",
    "variant": "standard"
  },
  {
    "id": "kind-henrik-standard-10",
    "room": "kind-henrik",
    "title": "Hellblaue DUPLO-Griffe im Detail",
    "lens": 57,
    "projection": "perspective",
    "variant": "standard"
  }
];
  const fact = "Zehn aufgeklebte DUPLO-Steine (2 × 2) als Griffe. Oben Grün und Hellblau, unten Blau, Orange und Rot. Die Griffmitten liegen jeweils 5 cm von beiden Türkanten entfernt.";
  if (!room.facts.includes(fact)) room.facts.splice(3, 0, fact);
  const position = data.views.findIndex(v => v.id === 'kind-henrik-standard-08');
  const added = extra.filter(v => !data.views.some(old => old.id === v.id));
  data.views.splice(position + 1, 0, ...added);
  if (data.version < 148) {
    data.version = 148;
    data.date = '2027-01-02';
  }
}
