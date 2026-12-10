/* Formelsammlung / Spickzettel. d = Text (Zeilenumbrüche mit \n), h = optionales HTML (überschreibt d) */
(function () {
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function table(head, rows) {
    return '<table class="tbl"><thead><tr>' + head.map(function (x) { return '<th>' + esc(x) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      rows.map(function (r) { return '<tr>' + r.map(function (x) { return '<td>' + esc(x) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table>';
  }

  /* Subnetz-Tabelle generieren */
  var sub = [];
  for (var p = 24; p <= 30; p++) {
    var host = 32 - p, last = 256 - Math.pow(2, host);
    sub.push(['/' + p, '255.255.255.' + last, String(Math.pow(2, host)), String(Math.pow(2, host) - 2)]);
  }
  var sub2 = [['/16', '255.255.0.0', '65 536', '65 534'], ['/20', '255.255.240.0', '4 096', '4 094'], ['/22', '255.255.252.0', '1 024', '1 022'], ['/23', '255.255.254.0', '512', '510']];
  var subRows = sub2.concat(sub.map(function (r) { return [r[0], r[1], r[2].replace(/\B(?=(\d{3})+(?!\d))/g, ' '), r[3].replace(/\B(?=(\d{3})+(?!\d))/g, ' ')]; }));
  subRows.sort(function (a, b) { return parseInt(a[0].slice(1)) - parseInt(b[0].slice(1)); });

  /* Zweierpotenzen */
  var pow = [];
  for (var i = 0; i <= 16; i++) pow.push([String(i), String(Math.pow(2, i)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')]);

  window.SPICKER = [
    { t: 'Subnetting – Tabelle', h: table(['Präfix', 'Maske', 'Adressen', 'Hosts'], subRows) + '<p class="muted">Hosts = 2^h − 2 (h = Hostbits). Blockgröße im interessanten Oktett = 256 − Maskenwert. Netzadresse = erste, Broadcast = letzte Adresse im Block.</p>' },
    { t: 'Zweierpotenzen', h: table(['n', '2^n'], pow) },
    { t: 'Wichtige Ports', h: table(['Dienst', 'Port'], [
      ['FTP', 'TCP 20/21'], ['SSH/SFTP', 'TCP 22'], ['Telnet', 'TCP 23'], ['SMTP', 'TCP 25 / 587 / 465'], ['DNS', 'UDP+TCP 53'], ['DHCP', 'UDP 67/68'],
      ['TFTP', 'UDP 69'], ['HTTP', 'TCP 80'], ['Kerberos', 'TCP/UDP 88'], ['POP3', 'TCP 110'], ['NTP', 'UDP 123'], ['IMAP', 'TCP 143'],
      ['SNMP', 'UDP 161/162'], ['LDAP', 'TCP 389'], ['HTTPS', 'TCP 443'], ['SMB', 'TCP 445'], ['Syslog', 'UDP 514'], ['LDAPS', 'TCP 636'],
      ['IMAPS', 'TCP 993'], ['POP3S', 'TCP 995'], ['MS SQL', 'TCP 1433'], ['MySQL', 'TCP 3306'], ['RDP', 'TCP/UDP 3389'], ['PostgreSQL', 'TCP 5432']]) },
    { t: 'OSI-Modell', h: table(['Nr.', 'Schicht', 'PDU', 'Beispiele'], [
      ['7', 'Anwendung', 'Daten', 'HTTP, SMTP, DNS, FTP'], ['6', 'Darstellung', 'Daten', 'TLS (Zuordnung), ASCII, JPEG'], ['5', 'Sitzung', 'Daten', 'Sitzungsaufbau, NetBIOS'],
      ['4', 'Transport', 'Segment', 'TCP, UDP, Ports'], ['3', 'Vermittlung', 'Paket', 'IP, ICMP, Router'], ['2', 'Sicherung', 'Frame', 'Ethernet, MAC, Switch, VLAN'], ['1', 'Bitübertragung', 'Bit', 'Kabel, Hub, Stecker, Funk']]) },
    { t: 'RAID-Level', h: table(['Level', 'Min. Platten', 'Nutzkapazität', 'Ausfälle'], [
      ['0', '2', 'n × C', '0'], ['1', '2', 'C', 'n − 1'], ['5', '3', '(n − 1) × C', '1'], ['6', '4', '(n − 2) × C', '2'], ['10', '4', 'n × C / 2', '1 je Spiegel']]) + '<p class="muted">C = Kapazität einer Platte, n = Anzahl Platten. RAID ersetzt kein Backup.</p>' },
    { t: 'Formeln: Netz & Zeit', d: 'Übertragungszeit t = Datenmenge / Datenrate\n(1 Byte = 8 Bit; Datenmenge in Bit, Rate in Bit/s)\nBeispiel: 2 GB über 100 Mbit/s → 2 · 8 000 Mbit / 100 Mbit/s = 160 s\n\nEinheiten: 1 kB = 1 000 B, 1 KiB = 1 024 B\n1 Gbit/s = 1 000 Mbit/s\nNutzdatenrate = Datenrate × (1 − Protokoll-Overhead)\n\nVerfügbarkeit V = (Gesamtzeit − Ausfallzeit) / Gesamtzeit\nV = MTBF / (MTBF + MTTR)\nGesamtverfügbarkeit in Reihe: V1 · V2\nParallel (redundant): 1 − (1 − V1)(1 − V2)\n\nAusfallzeit pro Jahr (8 760 h): 99 % → 87,6 h; 99,9 % → 8,76 h; 99,99 % → 52,6 min' },
    { t: 'Formeln: Strom & Kosten', d: 'Leistung P = U · I (Watt = Volt · Ampere)\nScheinleistung S (VA) = U · I\nWirkleistung P (W) = S · cos φ\nEnergie E (kWh) = P (kW) · t (h)\nStromkosten = kWh · Preis je kWh\n\nUSV-Laufzeit grob = Batteriekapazität (Wh) · Wirkungsgrad / Last (W)\n\nTCO = Anschaffung + Betrieb + Wartung + Lizenzen + Schulung (über Nutzungsdauer)\nAmortisationszeit = Investition / jährliche Ersparnis\n\nPUE = Gesamtenergie RZ / Energie IT-Geräte\nBreak-even-Menge = Fixkosten / (Preis − variable Stückkosten)\n\nNetto → Brutto: Netto · 1,19 (19 % USt)\nBrutto → Netto: Brutto / 1,19\nSkonto: Rechnungsbetrag · (1 − Skontosatz)' },
    { t: 'Nutzwertanalyse', d: '1. Kriterien festlegen (K.-o.-Kriterien zuerst prüfen)\n2. Gewichtung je Kriterium (Summe = 100 % bzw. 1,0)\n3. Punkte je Alternative vergeben (z. B. 1–5)\n4. Teilnutzen = Gewichtung · Punkte\n5. Summe je Alternative; höchste Summe = beste Alternative\n\nBeispiel: Gewicht 40 % · 4 Punkte = 1,6' },
    { t: 'IPv6-Adresstypen', h: table(['Typ', 'Präfix', 'Hinweis'], [
      ['Global Unicast', '2000::/3', 'im Internet routbar'], ['Unique Local', 'fc00::/7 (fd00::/8)', 'privat, nicht im Internet'], ['Link-Local', 'fe80::/10', 'nur im Segment'],
      ['Multicast', 'ff00::/8', 'ff02::1 alle Knoten, ff02::2 alle Router'], ['Loopback', '::1/128', ''], ['Unspezifiziert', '::/128', ''], ['Dokumentation', '2001:db8::/32', 'Beispiele']]) + '<p class="muted">Kürzen: führende Nullen weglassen, längste Nullfolge einmalig mit :: ersetzen. Standard-Subnetz: /64.</p>' },
    { t: 'Private IPv4-Bereiche', d: '10.0.0.0/8\n172.16.0.0/12 (172.16.0.0 – 172.31.255.255)\n192.168.0.0/16\n\n127.0.0.0/8 Loopback\n169.254.0.0/16 APIPA (kein DHCP erreicht)\n224.0.0.0/4 Multicast' },
    { t: 'Linux-Befehle', d: 'ls -la | cd | pwd | cp | mv | rm | mkdir\ncat | less | head | tail -f | grep | find\nchmod 754 datei | chown user:group datei\nr=4, w=2, x=1\n\nip a | ip r | ss -tulpn | ping | dig\ndf -h | du -sh | free -h | lsblk | mount\nps aux | top | kill PID | kill -9 PID\nsystemctl status|start|stop|restart|enable <dienst>\njournalctl -u <dienst>\napt update && apt install <paket>\nuseradd / usermod / passwd / groupadd\ncrontab -e   (Min Std Tag Mon Wochentag)\ntar -czf a.tar.gz ordner | tar -xzf a.tar.gz\nssh user@host | scp datei user@host:/pfad\n> überschreiben | >> anhängen | | Pipe' },
    { t: 'Windows & PowerShell', d: 'ipconfig /all | /renew | /flushdns\nping | tracert | nslookup | netstat -ano\ngpupdate /force | gpresult /r\nsfc /scannow | DISM /Online /Cleanup-Image /RestoreHealth\nnet user | net use | whoami /groups\n\nPowerShell:\nGet-Service | Get-Process | Get-ChildItem\nGet-Service | Where-Object {$_.Status -eq \'Stopped\'}\nGet-ADUser -Filter * | New-ADUser | Set-ADUser\nTest-NetConnection host -Port 443\nGet-EventLog / Get-WinEvent\nRestart-Service | Stop-Process | Copy-Item\nVariablen: $name = "wert"\nSchleife: foreach ($x in $liste) { ... }' },
    { t: 'Schutzziele & Maßnahmen', d: 'Vertraulichkeit: Verschlüsselung, Zugriffsrechte, MFA\nIntegrität: Hashes, digitale Signaturen, Prüfsummen\nVerfügbarkeit: Redundanz, Backup, USV, Cluster\nAuthentizität: Zertifikate, Signaturen, Login\nVerbindlichkeit/Nichtabstreitbarkeit: Signatur, Protokollierung\n\nRisiko = Eintrittswahrscheinlichkeit · Schadenshöhe\nBehandlung: vermeiden, vermindern, übertragen, akzeptieren\n\nBackup: 3-2-1-Regel\nRPO = tolerierbarer Datenverlust, RTO = tolerierbare Wiederherstellungszeit' },
    { t: 'DSGVO kompakt', d: 'Grundsätze: Rechtmäßigkeit, Zweckbindung, Datenminimierung, Richtigkeit, Speicherbegrenzung, Integrität/Vertraulichkeit, Rechenschaftspflicht\n\nRechtsgrundlagen (Art. 6): Einwilligung, Vertrag, rechtliche Pflicht, lebenswichtige Interessen, öffentliche Aufgabe, berechtigtes Interesse\n\nBetroffenenrechte: Auskunft, Berichtigung, Löschung, Einschränkung, Übertragbarkeit, Widerspruch\n\nDatenpanne: Meldung an die Aufsichtsbehörde binnen 72 h\nBußgeld: bis 20 Mio. € oder 4 % des Jahresumsatzes\nAuftragsverarbeitung: AV-Vertrag (Art. 28)\nTOMs: Art. 32' },
    { t: 'IHK-Notenschlüssel', h: table(['Punkte', 'Note'], [['100 – 92', '1 (sehr gut)'], ['91 – 81', '2 (gut)'], ['80 – 67', '3 (befriedigend)'], ['66 – 50', '4 (ausreichend)'], ['49 – 30', '5 (mangelhaft)'], ['29 – 0', '6 (ungenügend)']]) },
    { t: 'WiSo-Fristen & Zahlen', d: 'Probezeit Ausbildung: 1–4 Monate\nKündigung Azubi nach Probezeit: 4 Wochen (Berufsaufgabe/-wechsel)\nProbezeit Arbeitsvertrag: max. 6 Monate, Frist 2 Wochen\nGesetzliche Kündigungsfrist: 4 Wochen zum 15. oder Monatsende\nKündigungsschutzklage: 3 Wochen\nMindesturlaub: 24 Werktage (= 20 Arbeitstage bei 5-Tage-Woche)\nEntgeltfortzahlung: 6 Wochen\nArbeitszeit: 8 h (bis 10 h mit Ausgleich), Ruhezeit 11 h\nPausen: 30 min ab 6 h, 45 min ab 9 h\nBetriebsrat: ab 5 Arbeitnehmern, Wahl alle 4 Jahre\nJAV: Wahl alle 2 Jahre\nGewährleistung: 2 Jahre, Beweislastumkehr 12 Monate\nWiderruf Fernabsatz: 14 Tage\nRegelverjährung: 3 Jahre\nGmbH: 25 000 € Stammkapital, AG: 50 000 € Grundkapital' }
  ];
})();
