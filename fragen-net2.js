/* Fragen Netzwerke Teil 2: Dienste, Protokolle/Ports, WLAN, Medien, Monitoring */

/* ===== DHCP, DNS, NAT & Co. ===== */
M('dienste', 'Wie lautet der Ablauf der DHCP-Adressvergabe?',
  ['Discover → Offer → Request → Acknowledge', 'Request → Offer → Discover → Acknowledge', 'SYN → SYN/ACK → ACK', 'Query → Response → Update → Refresh'], 0,
  'DORA: Der Client sucht per Broadcast (Discover), der Server bietet an (Offer), der Client fordert an (Request), der Server bestätigt (Acknowledge).');
M('dienste', 'Auf welchen Ports kommunizieren DHCP-Server und -Client (UDP)?',
  ['Server 67, Client 68', 'Server 53, Client 54', 'Server 80, Client 443', 'Server 123, Client 124'], 0,
  'DHCP nutzt UDP 67 (Server) und UDP 68 (Client).');
M('dienste', 'Der DHCP-Server steht in einem anderen Subnetz als die Clients. Was wird benötigt, damit die Clients trotzdem Adressen erhalten?',
  ['Ein DHCP-Relay-Agent (IP-Helper) am Router', 'Ein zusätzliches DNS-Zonenfile', 'Ein Proxyserver', 'Ein VPN zwischen den Clients'], 0,
  'DHCP-Discover ist ein Broadcast und wird von Routern nicht weitergeleitet. Der Relay-Agent wandelt ihn in ein Unicast zum Server um.');
M('dienste', 'Was ist eine DHCP-Reservierung?',
  ['Ein Gerät (per MAC-Adresse) bekommt immer dieselbe IP-Adresse vom DHCP-Server', 'Eine Adresse wird dauerhaft gesperrt', 'Ein zweiter DHCP-Server wird als Backup angelegt', 'Der Server reserviert Bandbreite für ein Gerät'], 0,
  'Reservierungen eignen sich für Drucker oder Server, die feste Adressen brauchen, aber zentral verwaltet werden sollen.');
M('dienste', 'Clients im Netz erhalten plötzlich Adressen aus einem fremden Bereich und das falsche Gateway. Was liegt am wahrscheinlichsten vor?',
  ['Ein nicht autorisierter („Rogue“) DHCP-Server im Netz', 'Ein abgelaufenes SSL-Zertifikat', 'Ein defektes Patchkabel am Server', 'Ein zu kleiner Adresspool'], 0,
  'Ein zusätzlicher DHCP-Server, z. B. ein privater WLAN-Router, antwortet schneller. Gegenmaßnahme: DHCP Snooping auf den Switches.');
Z('dienste', 'Ordnen Sie den DNS-Eintragstyp seiner Funktion zu.',
  [['A', 'Name → IPv4-Adresse'], ['AAAA', 'Name → IPv6-Adresse'], ['MX', 'Zuständiger Mailserver der Domäne'], ['CNAME', 'Alias auf einen anderen Namen'], ['PTR', 'IP-Adresse → Name (Reverse Lookup)'], ['NS', 'Zuständiger Nameserver der Zone']],
  'A/AAAA lösen Namen in Adressen auf, MX liefert Mailserver, CNAME ist ein Alias, PTR die Rückwärtsauflösung, NS die Delegation.');
M('dienste', 'Welches Kommandozeilenwerkzeug eignet sich, um DNS-Einträge gezielt abzufragen?',
  ['nslookup oder dig', 'ipconfig /release', 'netstat -r', 'tracert'], 0,
  'nslookup (Windows/Linux) und dig (Linux) fragen Nameserver ab, auch für einzelne Record-Typen und bestimmte Server.');
M('dienste', 'Welche Aufgabe hat der TTL-Wert eines DNS-Eintrags?',
  ['Er legt fest, wie lange der Eintrag in Caches gespeichert werden darf', 'Er gibt die Priorität des Mailservers an', 'Er bestimmt die Anzahl der Hops', 'Er verschlüsselt die Antwort'], 0,
  'Vor einer geplanten Änderung (z. B. Serverumzug) senkt man den TTL, damit alte Einträge schneller aus den Caches verschwinden.');
M('dienste', 'Welches Transportprotokoll und welcher Port werden bei normalen DNS-Abfragen überwiegend genutzt?',
  ['UDP Port 53', 'TCP Port 80', 'UDP Port 123', 'TCP Port 25'], 0,
  'DNS nutzt standardmäßig UDP/53. TCP/53 kommt bei großen Antworten und Zonentransfers zum Einsatz.');
M('dienste', 'Was bedeutet Split-DNS (Split-Horizon)?',
  ['Interne und externe Clients erhalten für denselben Namen unterschiedliche Antworten', 'Ein DNS-Server wird auf zwei Server verteilt', 'Der Nameserver ist per VPN geschützt', 'Die Zone wird in zwei Domänen aufgeteilt'], 0,
  'Intern zeigt z. B. mail.firma.de auf die interne Adresse, extern auf die öffentliche. So bleiben interne Namen und Adressen außen verborgen.');
M('dienste', 'Was beschreibt PAT (Port Address Translation, „NAT-Overload“)?',
  ['Viele private Adressen teilen sich eine öffentliche IP und werden über Portnummern unterschieden', 'Jeder interne Host bekommt eine eigene öffentliche Adresse', 'Ein Switch übersetzt VLAN-IDs', 'Ein DNS-Server übersetzt Ports in Namen'], 0,
  'PAT ist die gängige Variante im Heimnetz und in kleinen Firmen: Der Router merkt sich die Zuordnung in einer Übersetzungstabelle.');
M('dienste', 'Ein interner Webserver (192.168.10.20:443) soll aus dem Internet erreichbar sein. Welche Router-Funktion wird dafür eingerichtet?',
  ['Portweiterleitung (Destination NAT)', 'Source NAT mit Overload', 'Port Security', 'Spanning Tree'], 0,
  'Eingehende Verbindungen auf die öffentliche IP und Port 443 werden auf die interne Adresse umgesetzt. Besser: den Server in eine DMZ stellen und per Firewall absichern.');
M('dienste', 'Wozu dient ein Reverse Proxy?',
  ['Er nimmt Anfragen aus dem Internet entgegen und leitet sie an interne Server weiter (z. B. TLS-Terminierung, Lastverteilung)', 'Er blockiert ausgehenden Verkehr der Mitarbeiter', 'Er vergibt IP-Adressen', 'Er sichert Daten auf Band'], 0,
  'Ein Reverse Proxy schützt die Backend-Server und kann Zertifikate zentral verwalten. Ein klassischer (Forward-)Proxy dagegen vertritt Clients nach außen.');
M('dienste', 'Welchen Dienst nutzt man, um die Uhrzeit auf Servern und Clients zu synchronisieren?',
  ['NTP', 'SNMP', 'LDAP', 'SMB'], 0,
  'NTP arbeitet über UDP Port 123. Wichtig u. a. für Logs, Kerberos (Zeitversatz max. 5 Minuten) und Zertifikate.');
M('dienste', 'Was leistet ein Load Balancer?',
  ['Er verteilt Anfragen auf mehrere Server und erhöht dadurch Leistung und Ausfallsicherheit', 'Er verschlüsselt Datenträger', 'Er sichert Daten', 'Er übersetzt Hostnamen'], 0,
  'Typische Verfahren: Round Robin, Least Connections. Health Checks nehmen ausgefallene Server aus der Verteilung.');
M('dienste', 'Was prüft DNSSEC?',
  ['Die Echtheit und Unverfälschtheit von DNS-Antworten per digitaler Signatur', 'Die Verfügbarkeit des Servers', 'Die Verschlüsselung der Abfrage', 'Die Geschwindigkeit der Auflösung'], 0,
  'DNSSEC signiert Zonen und schützt vor Manipulation (Cache Poisoning). Die Vertraulichkeit der Abfrage sichern DoT/DoH.');
R('dienste', 'Ein DHCP-Scope umfasst 192.168.10.100 bis 192.168.10.150 (beide inklusive). Wie viele Adressen können vergeben werden?', ['51'], '150 − 100 + 1 = 51 Adressen.', { num: true, tol: 0 });
F('dienste', 'Ein Client im Büro ruft www.beispiel.de auf. Beschreiben Sie die Namensauflösung (DNS) bis zur Antwort in vereinfachter Form.',
  '1. Der Client prüft seinen lokalen Cache und die hosts-Datei.\n2. Er fragt den konfigurierten (rekursiven) DNS-Server an.\n3. Hat dieser den Eintrag nicht im Cache, fragt er die Root-Server, dann den Server für „.de“ und schließlich den autoritativen Nameserver der Domäne beispiel.de.\n4. Die Antwort (A/AAAA-Record) geht an den Client, der sie gemäß TTL speichert und die Verbindung aufbaut.',
  [['Lokaler Cache/hosts-Datei', 1], ['Anfrage an rekursiven Resolver', 2], ['Abfrage Root → TLD → autoritativer Server', 2], ['Antwort mit IP-Adresse, Caching nach TTL', 1]]);
F('dienste', 'Für ein Büro-Subnetz 192.168.30.0/24 soll ein DHCP-Server konfiguriert werden. Nennen Sie sinnvolle Einstellungen (Scope, Ausschlüsse, Optionen, Reservierungen, Lease-Zeit) mit einem konkreten Beispiel.',
  'Scope: 192.168.30.100 – 192.168.30.200, Maske 255.255.255.0.\nAusschlüsse/Festbereich: .1–.99 für Router (.1), Server, Drucker mit statischen Adressen.\nOptionen: Standardgateway 192.168.30.1, DNS-Server (z. B. interne AD-DNS), Domänenname.\nReservierungen: Drucker und Netzwerkgeräte per MAC-Adresse.\nLease-Zeit: z. B. 8 Tage im Büro, kürzer (z. B. 1–4 Stunden) für Gäste-WLAN.',
  [['Sinnvoller Adressbereich (Scope) und Maske', 2], ['Ausschluss/Festbereich für statische Geräte', 1], ['Gateway und DNS als Optionen', 2], ['Reservierung per MAC', 1], ['Lease-Zeit begründet', 1]]);

/* ===== Protokolle & Ports ===== */
R('proto', 'Welchen Standardport nutzt HTTPS?', ['443'], 'HTTPS = HTTP über TLS auf TCP 443. Unverschlüsseltes HTTP nutzt 80.', { num: true, tol: 0 });
R('proto', 'Welchen Standardport nutzt SSH?', ['22'], 'SSH (und SFTP/SCP darüber) nutzt TCP 22.', { num: true, tol: 0 });
R('proto', 'Welchen Port nutzt das Remote Desktop Protocol (RDP) standardmäßig?', ['3389'], 'RDP nutzt TCP (und UDP) 3389.', { num: true, tol: 0 });
R('proto', 'Welchen Standardport nutzt SMTP zur Übertragung von E-Mails zwischen Mailservern?', ['25'], 'SMTP: TCP 25 (Server zu Server). Clients senden meist über 587 (Submission) mit STARTTLS oder 465 (SMTPS).', { num: true, tol: 0 });
R('proto', 'Welchen Port nutzt LDAPS (LDAP über TLS)?', ['636'], 'LDAP: 389, LDAPS: 636. Die Anbindung von Active Directory sollte verschlüsselt erfolgen.', { num: true, tol: 0 });
Z('proto', 'Ordnen Sie den Port dem Dienst zu.',
  [['TCP 110', 'POP3'], ['TCP 143', 'IMAP'], ['UDP 161', 'SNMP'], ['TCP 445', 'SMB (Dateifreigaben)'], ['UDP 123', 'NTP'], ['TCP/UDP 88', 'Kerberos']],
  'POP3 110, IMAP 143 (verschlüsselt 993), SNMP 161/162, SMB 445, NTP 123, Kerberos 88.');
M('proto', 'Welches Protokoll sollte anstelle von Telnet für die sichere Fernadministration genutzt werden?',
  ['SSH', 'FTP', 'TFTP', 'HTTP'], 0,
  'Telnet überträgt alles im Klartext, auch Passwörter. SSH verschlüsselt die Verbindung und bietet zusätzlich Public-Key-Authentifizierung und Tunnel.');
M('proto', 'Was unterscheidet SFTP von FTPS?',
  ['SFTP läuft über SSH (Port 22), FTPS ist FTP mit TLS-Verschlüsselung', 'SFTP ist unverschlüsselt, FTPS verschlüsselt', 'Beide sind identisch', 'FTPS arbeitet nur mit UDP'], 0,
  'Trotz ähnlicher Namen sind es verschiedene Protokolle. SFTP nutzt einen einzigen Port, FTPS hat wie FTP zusätzlich Datenverbindungen.');
M('proto', 'Welcher Unterschied besteht zwischen POP3 und IMAP?',
  ['IMAP belässt Mails auf dem Server und synchronisiert mehrere Geräte, POP3 lädt sie meist herunter', 'POP3 versendet Mails, IMAP empfängt', 'IMAP ist unverschlüsselt, POP3 verschlüsselt', 'POP3 unterstützt Ordner, IMAP nicht'], 0,
  'IMAP eignet sich für mehrere Endgeräte. Versendet wird immer über SMTP.');
X('proto', 'Welche beiden Protokolle übertragen Daten standardmäßig verschlüsselt? (2 Antworten)',
  ['HTTPS', 'SSH', 'Telnet', 'HTTP'], [0, 1],
  'HTTPS und SSH sind verschlüsselt. Telnet und HTTP senden im Klartext.');
M('proto', 'Welches Protokoll wird zur Netzwerküberwachung abgefragt und nutzt die UDP-Ports 161 und 162?',
  ['SNMP', 'Syslog', 'NTP', 'LDAP'], 0,
  'SNMP-Anfragen gehen an UDP 161, Traps an UDP 162.');
M('proto', 'Welches Protokoll dient dem Weiterleiten von Protokollmeldungen (Logs) an einen zentralen Server, klassisch über UDP 514?',
  ['Syslog', 'SNMP', 'RADIUS', 'DHCP'], 0,
  'Syslog sammelt Log-Meldungen von Servern und Netzwerkgeräten zentral. Es gibt Schweregrade von 0 (Emergency) bis 7 (Debug).');
M('proto', 'Für welche Aufgabe wird TFTP häufig genutzt?',
  ['Laden von Konfigurationen und Firmware auf Netzwerkgeräte, PXE-Boot', 'Sichere Dateiübertragung im Internet', 'Mailversand', 'Webserver-Zugriff'], 0,
  'TFTP (UDP 69) ist einfach, ohne Authentifizierung und Verschlüsselung. Nur im internen, abgesicherten Netz nutzen.');
M('proto', 'Wofür wird RADIUS typischerweise eingesetzt?',
  ['Zentrale Authentifizierung, Autorisierung und Abrechnung (AAA), z. B. für WLAN mit 802.1X', 'Zeitsynchronisation', 'Namensauflösung', 'Dateifreigaben'], 0,
  'RADIUS (UDP 1812/1813) bindet Switches, WLAN-Controller und VPN-Gateways an ein zentrales Verzeichnis an.');
M('proto', 'Welches Protokoll wird von Windows hauptsächlich für Datei- und Druckfreigaben genutzt?',
  ['SMB (CIFS)', 'NFS', 'AFP', 'IMAP'], 0,
  'SMB nutzt TCP 445. Unter Linux/Unix ist NFS verbreitet.');

/* ===== WLAN & Mobilfunk ===== */
M('wlan', 'Welcher WLAN-Standard entspricht der Bezeichnung „Wi-Fi 6“?',
  ['IEEE 802.11ax', 'IEEE 802.11ac', 'IEEE 802.11n', 'IEEE 802.11g'], 0,
  'Wi-Fi 4 = 802.11n, Wi-Fi 5 = 802.11ac, Wi-Fi 6 = 802.11ax (2,4 und 5 GHz, mit Wi-Fi 6E auch 6 GHz), Wi-Fi 7 = 802.11be.');
M('wlan', 'Welche Kanäle gelten im 2,4-GHz-Band bei 20 MHz Kanalbreite üblicherweise als überlappungsfrei?',
  ['1, 6 und 11', '1, 2 und 3', '2, 4 und 6', '5, 6 und 7'], 0,
  'Die Kanäle liegen nur 5 MHz auseinander, aber ein Kanal ist 20 MHz breit. Deshalb nutzt man 1/6/11 (in Europa auch 1/5/9/13) zur Minimierung von Störungen.');
M('wlan', 'Welche Verschlüsselung gilt für WLAN aktuell als die sicherste Wahl?',
  ['WPA3', 'WEP', 'WPA (TKIP)', 'Offenes Netz mit MAC-Filter'], 0,
  'WPA3 nutzt SAE statt der PSK-Handshakes von WPA2 und schützt besser gegen Offline-Wörterbuchangriffe. WEP ist längst gebrochen.');
M('wlan', 'Was bedeutet WPA2-Enterprise (bzw. WPA3-Enterprise)?',
  ['Authentifizierung pro Benutzer über 802.1X und einen RADIUS-Server', 'Alle Benutzer nutzen denselben vorab verteilten Schlüssel', 'Das Netz ist offen, aber Seiten sind HTTPS-gesichert', 'Das WLAN ist nur im 5-GHz-Band verfügbar'], 0,
  'Bei Enterprise erhält jeder Nutzer eigene Zugangsdaten bzw. ein Zertifikat. Das Entfernen eines Mitarbeiters betrifft dann nicht alle anderen.');
M('wlan', 'Wie bewerten Sie das Verbergen der SSID als Sicherheitsmaßnahme?',
  ['Es bietet kaum Schutz, die SSID ist weiterhin mitschneidbar', 'Es ersetzt die Verschlüsselung', 'Es ist die wirksamste WLAN-Absicherung', 'Es verhindert jeden Angriff'], 0,
  'Verstecken und MAC-Filter sind leicht zu umgehen und nur Ergänzungen. Entscheidend sind WPA2/WPA3 mit starkem Schlüssel oder 802.1X.');
M('wlan', 'Welcher Unterschied besteht zwischen 2,4 GHz und 5 GHz bei WLAN?',
  ['5 GHz bietet mehr Kanäle und meist höhere Datenraten, hat aber geringere Reichweite und Wanddurchdringung', '2,4 GHz ist schneller', '5 GHz hat die größere Reichweite', 'Es gibt keinen Unterschied'], 0,
  '2,4 GHz hat bessere Reichweite, ist aber überfüllt (Bluetooth, Mikrowellen). 5 GHz ist freier, teils mit DFS-Pflicht wegen Radar.');
M('wlan', 'Wozu dient ein WLAN-Controller in größeren Netzen?',
  ['Zentrale Verwaltung und Konfiguration vieler Access Points inkl. Roaming und Funkplanung', 'Verstärkung des Signals', 'Vergabe der IP-Adressen', 'Sicherung der Daten'], 0,
  'Der Controller (oft per CAPWAP angebunden) rollt Konfigurationen aus, steuert Kanäle und Sendeleistung und erleichtert nahtloses Roaming.');
M('wlan', 'Wofür dient eine Funkausleuchtung (Site Survey) vor der WLAN-Installation?',
  ['Sie ermittelt Standorte der Access Points und erwartete Abdeckung, Kanäle und Störquellen', 'Sie prüft die Verschlüsselung', 'Sie vergibt Passwörter', 'Sie misst die Kabellängen'], 0,
  'Ohne Planung drohen Funklöcher und Kanalüberlappungen. Die Survey erfolgt vorab (Predictive) und nach der Installation (Validierung).');
M('wlan', 'Gäste sollen im Unternehmen WLAN nutzen, aber keinen Zugriff auf interne Systeme erhalten. Welche Lösung passt am besten?',
  ['Separate Gäste-SSID in eigenem VLAN mit Captive Portal und Firewall-Regeln nur ins Internet', 'Alle Gäste nutzen das interne WLAN-Passwort', 'Gäste-SSID im Server-VLAN', 'Gäste bekommen Domänenadministrator-Konten'], 0,
  'Trennung per VLAN, DHCP/Internet-only-Regeln und optional Captive Portal mit Nutzungsbedingungen und zeitlicher Begrenzung.');
M('wlan', 'Wofür steht „Roaming“ im WLAN?',
  ['Das nahtlose Wechseln eines Geräts zwischen Access Points derselben SSID', 'Die Nutzung im Ausland', 'Das Hochfahren eines Access Points', 'Das Verstecken der SSID'], 0,
  'Mit 802.11k/v/r lässt sich der Wechsel beschleunigen, wichtig für VoIP und Scanner.');
M('wlan', 'Wofür kann ein LTE-/5G-Router in einem Unternehmensnetz eingesetzt werden?',
  ['Als Backup-Internetzugang bei Ausfall der Hauptleitung', 'Als Ersatz für den Switch', 'Zur Spiegelung von Ports', 'Zur Vergabe von VLAN-IDs'], 0,
  'Per Failover schaltet der Router auf Mobilfunk um. Bandbreite, Latenz und Volumen/Kosten sind zu beachten.');

/* ===== Verkabelung & Medien ===== */
M('medien', 'Welche maximale Länge ist für einen Twisted-Pair-Kupferkanal (Ethernet) nach Norm vorgesehen?',
  ['100 m (90 m Permanent Link + 10 m Patchkabel)', '55 m', '500 m', '1000 m'], 0,
  'Mehr Länge erfordert Switches/Repeater oder Glasfaser.');
M('medien', 'Welche Kategorie ist für 10-Gigabit-Ethernet über 100 m Kupfer ausgelegt?',
  ['Cat 6A', 'Cat 5', 'Cat 5e', 'Cat 3'], 0,
  'Cat 6A (500 MHz) schafft 10GBASE-T über 100 m. Cat 5e ist für 1 Gbit/s, Cat 6 erreicht 10 Gbit/s nur auf kurzen Strecken.');
M('medien', 'Welchen Vorteil bieten Glasfaserleitungen (LWL) gegenüber Kupfer?',
  ['Größere Reichweite, hohe Bandbreite, unempfindlich gegenüber elektromagnetischen Störungen', 'Geringere Kosten bei Steckern', 'Stromversorgung per PoE', 'Einfachere Konfektionierung vor Ort'], 0,
  'LWL ist störsicher und potenzialfrei, braucht aber teurere Technik und spezielles Messgerät.');
M('medien', 'Worin unterscheiden sich Singlemode- und Multimode-Glasfasern?',
  ['Singlemode hat einen sehr dünnen Kern und überbrückt größere Entfernungen (km), Multimode ist für kürzere Strecken im Gebäude/Campus', 'Singlemode ist aus Kupfer', 'Multimode wird nur außerhalb von Gebäuden genutzt', 'Es gibt keinen Unterschied'], 0,
  'Typisch: OM3/OM4 (Multimode) im Rechenzentrum und Gebäude, OS2 (Singlemode) für Campus und Weitverkehr.');
Z('medien', 'Ordnen Sie den Bereich der strukturierten Verkabelung zu.',
  [['Primärbereich', 'Verbindung zwischen Gebäuden (Campus)'], ['Sekundärbereich', 'Steigleitung zwischen Etagen/Gebäudeverteilern'], ['Tertiärbereich', 'Etagenverkabelung zur Netzwerkdose'], ['Patchfeld', 'Rangierfeld zum flexiblen Verbinden im Verteiler']],
  'Primär = Geländeverkabelung, sekundär = Gebäudeverkabelung, tertiär = Etagenverkabelung.');
M('medien', 'Was bedeutet „Auto-MDI-X“ bei Netzwerkgeräten?',
  ['Die Schnittstelle erkennt automatisch, ob Sende- und Empfangsadern getauscht werden müssen (kein Crossover-Kabel nötig)', 'Sie schaltet automatisch auf WLAN um', 'Sie ändert die VLAN-ID', 'Sie verschlüsselt das Kabel'], 0,
  'Moderne Ports erkennen die Belegung selbst, sodass normale Patchkabel zwischen Switches funktionieren.');
M('medien', 'Wozu dienen SFP/SFP+-Module in Switches?',
  ['Austauschbare Transceiver für Kupfer oder Glasfaser mit 1 bzw. 10 Gbit/s', 'Zusatzspeicher für Konfigurationen', 'Stromversorgung per PoE', 'Zusätzliche VLANs'], 0,
  'SFP (1G) und SFP+ (10G) erlauben flexible Medienwahl (LC-Duplex, Kupfer, BiDi). QSFP erreicht 40/100G.');
M('medien', 'Beim Test einer neu verlegten Kupferstrecke zeigt das Messgerät einen Fehler bei NEXT. Was ist damit gemeint?',
  ['Nahnebensprechen – Störung durch Signale benachbarter Adernpaare am Sender-Ende', 'Ein Adernbruch', 'Eine zu lange Leitung', 'Ein falsches VLAN'], 0,
  'NEXT (Near-End Crosstalk) entsteht oft durch zu weit aufgedrehte Paare am Anschluss oder minderwertige Stecker.');
R('medien', 'Wie viele Sekunden dauert die theoretische Übertragung von 5 GB (1 GB = 1000 MB, 1 Byte = 8 Bit) über eine 1-Gbit/s-Leitung ohne Overhead?', ['40'], '5 GB = 5 × 8 = 40 Gbit, bei 1 Gbit/s ergibt das 40 s.', { num: true, tol: 0.5, unit: 'Sekunden' });
R('medien', 'Eine 500-MB-Datei wird über eine 100-Mbit/s-Leitung (ohne Overhead) übertragen. Wie lange dauert das in Sekunden?', ['40'], '500 MB × 8 = 4000 Mbit; 4000 Mbit ÷ 100 Mbit/s = 40 s.', { num: true, tol: 0.5, unit: 'Sekunden' });

/* ===== Monitoring & Verfügbarkeit ===== */
M('mon', 'Welche SNMP-Version bietet Authentifizierung und Verschlüsselung?',
  ['SNMPv3', 'SNMPv1', 'SNMPv2c', 'Keine'], 0,
  'v1 und v2c übertragen die Community Strings im Klartext. v3 bietet Benutzer-Authentifizierung und optional Verschlüsselung.');
M('mon', 'Was ist ein SNMP-Trap?',
  ['Eine ungefragte Meldung des Agenten an die Management-Station bei einem Ereignis', 'Ein Fehler im SNMP-Agenten', 'Eine Anfrage der Management-Station', 'Ein Verschlüsselungsverfahren'], 0,
  'Traps gehen an UDP 162. Sie melden z. B. Link-Down, Neustart oder hohe Temperatur sofort, ohne auf die nächste Abfrage zu warten.');
M('mon', 'Wofür steht die MIB bei SNMP?',
  ['Management Information Base – Beschreibung der abfragbaren Objekte (OIDs)', 'Maximum Internet Bandwidth', 'Managed IP Broadcast', 'Monitoring Interface Board'], 0,
  'Jeder Wert (z. B. Interface-Zähler, CPU-Last) hat eine eindeutige OID innerhalb der MIB-Hierarchie.');
R('mon', 'Ein Dienst soll eine Verfügbarkeit von 99,9 % pro Jahr erreichen. Wie viele Stunden Ausfall sind bei 8760 Stunden pro Jahr höchstens erlaubt?', ['8.76', '8,76'], '0,1 % von 8760 h = 8,76 h (etwa 8 Std. 45 Min.).', { num: true, tol: 0.05, unit: 'Stunden' });
R('mon', 'Ein Server war in einem Monat mit 30 Tagen insgesamt 4 Stunden nicht verfügbar. Wie hoch ist die Verfügbarkeit in Prozent (auf zwei Nachkommastellen)?', ['99.44', '99,44'], 'Gesamtzeit 720 h, Betriebszeit 716 h → 716 / 720 = 99,44 %.', { num: true, tol: 0.02, unit: '%' });
R('mon', 'Ein Gerät hat eine MTBF von 1000 Stunden und eine mittlere Reparaturzeit (MTTR) von 4 Stunden. Wie hoch ist die Verfügbarkeit in Prozent (zwei Nachkommastellen)?', ['99.60', '99,60', '99.6'], 'Verfügbarkeit = MTBF / (MTBF + MTTR) = 1000 / 1004 ≈ 99,60 %.', { num: true, tol: 0.02, unit: '%' });
R('mon', 'Wie viele Minuten Ausfall pro Jahr erlaubt eine Verfügbarkeit von 99,99 % (365 Tage)?', ['52.56', '52,56', '52.6'], '365 × 24 × 60 = 525 600 min; 0,01 % davon = 52,56 min.', { num: true, tol: 0.2, unit: 'Minuten' });
M('mon', 'Was ist der Zweck einer Baseline im Netzwerkmonitoring?',
  ['Ein Referenzwert für normales Verhalten, um Abweichungen zu erkennen', 'Eine Sicherungskopie der Konfiguration', 'Ein Passwort für Monitoring-Tools', 'Eine Mindestbandbreite laut SLA'], 0,
  'Nur wer die normale Auslastung kennt, kann Anomalien (z. B. Angriffe, Fehler) von Normalbetrieb unterscheiden.');
M('mon', 'Welche Information liefert NetFlow/IPFIX?',
  ['Flussdaten: wer kommuniziert mit wem, über welche Ports und wie viel Datenvolumen', 'Den Inhalt aller Pakete', 'Die Temperatur der Switches', 'Die Firmwareversion'], 0,
  'Flow-Daten helfen bei Kapazitätsplanung und Angriffserkennung, ohne komplette Paketmitschnitte zu speichern.');
Z('mon', 'Ordnen Sie das Werkzeug seiner typischen Aufgabe zu.',
  [['Wireshark', 'Paketanalyse (Mitschneiden und Auswerten)'], ['Zabbix / Nagios / PRTG', 'Überwachung von Systemen und Diensten mit Alarmierung'], ['iperf', 'Messung des Netzwerkdurchsatzes'], ['nmap', 'Port- und Hostscan']],
  'Wireshark analysiert Pakete, Monitoring-Suiten überwachen und alarmieren, iperf misst Durchsatz zwischen zwei Hosts, nmap scannt Netze und Ports.');
M('mon', 'Welche Maßnahme erhöht die Verfügbarkeit eines Servers am direktesten gegen einen Netzteilausfall?',
  ['Redundante Netzteile an getrennten Stromkreisen', 'Mehr Arbeitsspeicher', 'Ein größeres Gehäuse', 'Ein schnelleres Netzwerkkabel'], 0,
  'Redundanz beseitigt Single Points of Failure. Dazu zählen auch USV, RAID, Bonding und Cluster.');
F('mon', 'Ein Unternehmen mit 3 Standorten möchte seine Server und Netzwerkkomponenten überwachen. Beschreiben Sie ein Monitoring-Konzept (Was wird überwacht, wie, wie wird alarmiert).',
  'Was: Verfügbarkeit (Ping/Dienst-Checks), Auslastung (CPU, RAM, Speicher, Bandbreite), Hardwarezustand (Temperatur, Lüfter, RAID, USV), Logs, Zertifikatsablauf, Backup-Status.\nWie: Zentrales Monitoring-System (z. B. Zabbix/Nagios/PRTG) mit SNMP (v3), Agenten, Syslog-Server und ggf. NetFlow; Schwellwerte aus einer Baseline.\nAlarmierung: E-Mail/SMS/Chat, Eskalationsstufen, Bereitschaft, Dashboards.\nZusatz: Berichte für SLA, Dokumentation, regelmäßige Prüfung der Alarmwege.',
  [['Mindestens drei sinnvolle Überwachungsobjekte', 2], ['Technik (SNMP, Agenten, Syslog, Flow)', 2], ['Schwellwerte/Baseline', 1], ['Alarmierung inkl. Eskalation', 2], ['Auswertung/Reporting/Dokumentation', 1]]);
