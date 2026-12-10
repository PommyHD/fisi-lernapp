/* Kern: Themen, Bereiche und Hilfsfunktionen zum Anlegen von Fragen */
window.BEREICHE = {
  NET: { n: 'Netzwerke', long: 'Analyse und Entwicklung von Netzwerken', min: 90, icon: '🌐' },
  SYS: { n: 'IT-Systeme', long: 'Konzeption und Administration von IT-Systemen', min: 90, icon: '🖥️' },
  SEC: { n: 'Sicherheit', long: 'IT-Sicherheit und Datenschutz', min: null, icon: '🛡️' },
  WISO: { n: 'WiSo', long: 'Wirtschafts- und Sozialkunde', min: 60, icon: '⚖️' }
};

window.TOPICS = {
  osi:   { b: 'NET', n: 'OSI-Modell & TCP/IP' },
  ipv4:  { b: 'NET', n: 'IPv4 & Subnetting' },
  ipv6:  { b: 'NET', n: 'IPv6' },
  switch:{ b: 'NET', n: 'Switching, VLAN & STP' },
  route: { b: 'NET', n: 'Routing' },
  dienste:{ b: 'NET', n: 'DHCP, DNS, NAT & Co.' },
  proto: { b: 'NET', n: 'Protokolle & Ports' },
  wlan:  { b: 'NET', n: 'WLAN & Mobilfunk' },
  medien:{ b: 'NET', n: 'Verkabelung & Medien' },
  mon:   { b: 'NET', n: 'Monitoring & Verfügbarkeit' },

  hw:    { b: 'SYS', n: 'Hardware & Server' },
  virt:  { b: 'SYS', n: 'Virtualisierung & Container' },
  win:   { b: 'SYS', n: 'Windows Server & AD' },
  lin:   { b: 'SYS', n: 'Linux' },
  stor:  { b: 'SYS', n: 'Storage & RAID' },
  bak:   { b: 'SYS', n: 'Backup & Wiederherstellung' },
  skript:{ b: 'SYS', n: 'Skripte & Automatisierung' },
  cloud: { b: 'SYS', n: 'Cloud & Betrieb' },
  itsm:  { b: 'SYS', n: 'ITIL, Doku & Projekte' },

  schutz:{ b: 'SEC', n: 'Schutzziele & Angriffe' },
  krypto:{ b: 'SEC', n: 'Kryptografie & Zertifikate' },
  fw:    { b: 'SEC', n: 'Firewall, VPN & Netzsicherheit' },
  zugriff:{ b: 'SEC', n: 'Authentifizierung & Zugriff' },
  dsgvo: { b: 'SEC', n: 'Datenschutz & DSGVO' },
  bsi:   { b: 'SEC', n: 'BSI, ISMS & Notfall' },

  ausb:  { b: 'WISO', n: 'Ausbildung & BBiG' },
  arbvertrag:{ b: 'WISO', n: 'Arbeitsvertrag & Kündigung' },
  arbschutz:{ b: 'WISO', n: 'Arbeitszeit & Arbeitsschutz' },
  mitbest:{ b: 'WISO', n: 'Mitbestimmung & Tarif' },
  sozvers:{ b: 'WISO', n: 'Sozialversicherung & Lohn' },
  vertr: { b: 'WISO', n: 'Verträge & Verbraucher' },
  betrieb:{ b: 'WISO', n: 'Unternehmen & Wirtschaft' },
  nachh: { b: 'WISO', n: 'Nachhaltigkeit & Gesellschaft' }
};

window.Q = [];
(function () {
  function hash(s) { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); }
  function add(o) {
    if (!window.TOPICS[o.t]) throw new Error('Unbekanntes Thema: ' + o.t + ' bei ' + o.q);
    o.id = hash(o.t + '|' + o.q);
    o.b = window.TOPICS[o.t].b;
    window.Q.push(o);
  }
  // Einfachauswahl: Thema, Frage, Optionen, Index der richtigen Option, Erklärung
  window.M = (t, q, o, c, e) => add({ t, q, ty: 'mc', o, c: [c], e });
  // Mehrfachauswahl: c = Array richtiger Indizes
  window.X = (t, q, o, c, e) => add({ t, q, ty: 'multi', o, c, e });
  // Zuordnung: p = [[links, rechts], ...]
  window.Z = (t, q, p, e) => add({ t, q, ty: 'match', p, e });
  // Rechenaufgabe / Kurzantwort: a = erlaubte Antworten; x = {unit, num, tol, rel}
  window.R = (t, q, a, e, x) => add(Object.assign({ t, q, ty: 'calc', a: [].concat(a), e }, x || {}));
  // Freitext: m = Musterlösung, k = [[Bewertungspunkt, Punkte], ...]
  window.F = (t, q, m, k, e) => add({ t, q, ty: 'free', m, k, e: e || '' });
})();

/* Karteikarten: [Kategorie, Vorderseite, Rückseite] */
window.CARDS = [];
window.C = (cat, f, b) => window.CARDS.push({ cat, f, b });
