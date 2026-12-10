/* Fragen Netzwerke Teil 1: OSI, IPv4, IPv6, Switching, Routing – eigene Aufgaben im Stil der AP2 */

/* ===== OSI & TCP/IP ===== */
M('osi', 'Auf welcher Schicht des OSI-Modells arbeitet ein Router bei der Weiterleitung von Paketen anhand von IP-Adressen?',
  ['Schicht 3 – Vermittlungsschicht', 'Schicht 2 – Sicherungsschicht', 'Schicht 4 – Transportschicht', 'Schicht 1 – Bitübertragungsschicht'], 0,
  'IP-Adressen und das Routing gehören zur Vermittlungsschicht (Layer 3). Switches arbeiten klassisch auf Layer 2 mit MAC-Adressen.');
M('osi', 'Wie heißt die Protokolldateneinheit (PDU) auf der Sicherungsschicht (Schicht 2)?',
  ['Rahmen (Frame)', 'Paket', 'Segment', 'Bit'], 0,
  'Schicht 2: Frame. Schicht 3: Paket. Schicht 4: Segment (TCP) bzw. Datagramm (UDP). Schicht 1: Bits.');
M('osi', 'Welche Aufgabe hat die Transportschicht?',
  ['Ende-zu-Ende-Kommunikation zwischen Anwendungen, z. B. über Ports', 'Wegewahl zwischen Netzen', 'Zuordnung von MAC-Adressen zu IP-Adressen', 'Umwandlung von Bits in elektrische Signale'], 0,
  'Die Transportschicht (TCP/UDP) adressiert Anwendungen über Portnummern und regelt bei TCP Zuverlässigkeit und Flusskontrolle.');
Z('osi', 'Ordnen Sie das Gerät bzw. Protokoll der passenden OSI-Schicht zu.',
  [['Hub / Repeater', 'Schicht 1 – Bitübertragung'], ['Switch', 'Schicht 2 – Sicherung'], ['Router', 'Schicht 3 – Vermittlung'], ['TCP', 'Schicht 4 – Transport'], ['HTTP', 'Schicht 7 – Anwendung']],
  'Hubs/Repeater verstärken nur Signale (L1), Switches arbeiten mit MAC-Adressen (L2), Router mit IP-Adressen (L3), TCP gehört zu L4, HTTP zu L7.');
M('osi', 'Welches Merkmal unterscheidet UDP von TCP?',
  ['UDP ist verbindungslos und liefert keine Zustellgarantie', 'UDP baut einen Drei-Wege-Handshake auf', 'UDP sichert die Reihenfolge der Pakete', 'UDP verschlüsselt die Daten automatisch'], 0,
  'UDP ist verbindungslos, ohne Bestätigung und ohne Neuübertragung. Dadurch ist es schnell und eignet sich für DNS-Anfragen, VoIP oder Streaming.');
M('osi', 'Wie läuft der TCP-Verbindungsaufbau ab?',
  ['SYN → SYN/ACK → ACK', 'ACK → SYN → SYN/ACK', 'SYN → ACK → FIN', 'Discover → Offer → Request → Acknowledge'], 0,
  'Der Drei-Wege-Handshake besteht aus SYN (Client), SYN/ACK (Server) und ACK (Client). Die letzte Antwort mit DORA gehört zu DHCP.');
M('osi', 'Wie viele Schichten besitzt das TCP/IP-Referenzmodell (Internet-Modell) in der üblichen Darstellung?',
  ['4', '7', '5', '3'], 0,
  'Das TCP/IP-Modell hat vier Schichten: Netzzugang, Internet, Transport und Anwendung. (Die 5-Schichten-Variante teilt den Netzzugang in Bitübertragung und Sicherung.)');
M('osi', 'Welches Protokoll ermittelt zu einer IPv4-Adresse im lokalen Netz die zugehörige MAC-Adresse?',
  ['ARP', 'DNS', 'ICMP', 'DHCP'], 0,
  'ARP (Address Resolution Protocol) fragt per Broadcast „Wer hat IP x?“ und erhält die MAC-Adresse zurück. In IPv6 übernimmt das NDP.');
M('osi', 'Wofür wird ICMP vor allem genutzt?',
  ['Fehlermeldungen und Diagnose, z. B. ping und traceroute', 'Verschlüsselte Webseitenübertragung', 'Automatische Adressvergabe', 'Dateiübertragung'], 0,
  'ICMP transportiert Steuer- und Fehlermeldungen (z. B. „Destination Unreachable“, Echo Request/Reply).');
R('osi', 'Auf welcher OSI-Schicht (Nummer) arbeitet ein klassischer Layer-2-Switch?', ['2'], 'Ein klassischer Switch wertet MAC-Adressen im Ethernet-Header aus, das ist Schicht 2.', { num: true, tol: 0 });
R('osi', 'Wie groß ist die Standard-MTU bei Ethernet (Nutzdaten pro Frame) in Byte?', ['1500'], 'Die Maximum Transmission Unit beträgt bei Standard-Ethernet 1500 Byte. Jumbo Frames erlauben z. B. 9000 Byte, müssen aber im ganzen Pfad unterstützt werden.', { num: true, tol: 0, unit: 'Byte' });
F('osi', 'Erläutern Sie den Unterschied zwischen TCP und UDP und nennen Sie je ein geeignetes Anwendungsbeispiel.',
  'TCP: verbindungsorientiert (Handshake), zuverlässig (Bestätigungen, Neuübertragung), Reihenfolge und Flusskontrolle; z. B. Webseiten (HTTPS), E-Mail, Dateiübertragung.\nUDP: verbindungslos, keine Zustellgarantie, geringer Overhead und niedrige Latenz; z. B. DNS-Abfragen, VoIP, Videostreaming, DHCP.',
  [['TCP: verbindungsorientiert/Handshake', 1], ['TCP: zuverlässig (Bestätigung, Neuübertragung, Reihenfolge)', 2], ['UDP: verbindungslos, ohne Garantie', 2], ['UDP: schnell/wenig Overhead', 1], ['Passendes Beispiel für TCP', 1], ['Passendes Beispiel für UDP', 1]]);
M('osi', 'Ein Client sendet eine Datei per FTP. Welche Reihenfolge der Kapselung auf dem Weg nach unten ist korrekt?',
  ['Daten → Segment → Paket → Frame → Bits', 'Daten → Frame → Paket → Segment → Bits', 'Daten → Paket → Segment → Bits → Frame', 'Bits → Frame → Paket → Segment → Daten'], 0,
  'Jede Schicht fügt ihren Header hinzu: Anwendungsdaten werden zu Segmenten (L4), Paketen (L3), Frames (L2) und schließlich zu Bits (L1).');

/* ===== IPv4 & Subnetting ===== */
M('ipv4', 'Welche der folgenden Adressen liegt im privaten Bereich nach RFC 1918?',
  ['172.20.14.7', '172.32.0.1', '11.0.0.1', '192.169.1.1'], 0,
  'Privat sind 10.0.0.0/8, 172.16.0.0/12 (172.16.0.0–172.31.255.255) und 192.168.0.0/16. 172.32.x.x liegt schon außerhalb.');
M('ipv4', 'Ein Client hat die Adresse 169.254.37.12. Was bedeutet das am wahrscheinlichsten?',
  ['Der Client hat keine Antwort von einem DHCP-Server erhalten (APIPA)', 'Der Client nutzt eine statische Adresse des Administrators', 'Der Client befindet sich im Loopback-Netz', 'Der Client ist über VPN verbunden'], 0,
  'Der Bereich 169.254.0.0/16 ist der Link-Local-Bereich. Windows vergibt solche APIPA-Adressen, wenn kein DHCP-Server erreichbar ist.');
R('ipv4', 'Wie viele nutzbare Hostadressen hat ein Subnetz mit der Maske /26?', ['62'], '/26 lässt 6 Hostbits: 2⁶ = 64 Adressen, abzüglich Netz- und Broadcastadresse = 62.', { num: true, tol: 0 });
R('ipv4', 'Wie lautet die Subnetzmaske zu /27 in Dezimalschreibweise?', ['255.255.255.224'], '/27 = 27 Einsen. Im letzten Oktett stehen 3 Einsen: 128+64+32 = 224.');
R('ipv4', 'Der Host 192.168.10.77/26 ist gegeben. Wie lautet die Broadcast-Adresse seines Netzes?', ['192.168.10.127'], 'Blockgröße = 256 − 192 = 64. Netze: .0, .64, .128 … Die .77 liegt im Netz .64–.127, der Broadcast ist .127.');
R('ipv4', 'Wie lautet die Netzadresse des Hosts 172.16.45.130/20?', ['172.16.32.0'], '/20 → Maske 255.255.240.0, Blockgröße 16 im 3. Oktett. 45 liegt im Block 32–47, also Netz 172.16.32.0 (Broadcast 172.16.47.255).');
M('ipv4', 'Welche Adresse ist im Netz 10.0.4.0/22 eine gültige Hostadresse?',
  ['10.0.5.200', '10.0.7.255', '10.0.4.0', '10.0.8.1'], 0,
  '/22 deckt 10.0.4.0 bis 10.0.7.255 ab. 10.0.4.0 ist die Netzadresse, 10.0.7.255 der Broadcast, 10.0.8.1 liegt außerhalb.');
R('ipv4', 'Ein /24-Netz wird mit der Maske /27 in Subnetze geteilt. Wie viele Subnetze entstehen?', ['8'], 'Es werden 3 Bit geliehen (27 − 24): 2³ = 8 Subnetze mit je 30 nutzbaren Hosts.', { num: true, tol: 0 });
R('ipv4', 'Für ein Subnetz werden 100 Hosts benötigt. Welches ist das kleinste passende Präfix (Zahl ohne Schrägstrich)?', ['25'], '/25 hat 7 Hostbits: 2⁷ − 2 = 126 nutzbare Adressen. /26 wären nur 62.', { num: true, tol: 0 });
R('ipv4', 'Wie lautet die CIDR-Notation für die Maske 255.255.255.240 (nur die Zahl)?', ['28'], '240 = 128+64+32+16 → 4 Einsen im letzten Oktett, 24 + 4 = 28.', { num: true, tol: 0 });
R('ipv4', 'Wie viele nutzbare Hosts hat ein /22-Netz?', ['1022'], '/22 hat 10 Hostbits: 2¹⁰ = 1024, minus 2 = 1022.', { num: true, tol: 0 });
M('ipv4', 'Welche Aufgabe hat das Standardgateway eines Clients?',
  ['Es leitet Pakete für Ziele außerhalb des eigenen Subnetzes weiter', 'Es vergibt IP-Adressen an Clients', 'Es löst Hostnamen in IP-Adressen auf', 'Es verschlüsselt den gesamten Datenverkehr'], 0,
  'Liegt die Zieladresse nicht im eigenen Subnetz, sendet der Client das Paket an das Standardgateway (meist der Router).');
M('ipv4', 'Was ist der Vorteil von VLSM (Variable Length Subnet Masking)?',
  ['Subnetze unterschiedlicher Größe sparen Adressen und passen zum tatsächlichen Bedarf', 'Es ersetzt die Notwendigkeit von Routern', 'Es verschlüsselt Subnetze', 'Es macht NAT überflüssig'], 0,
  'Mit VLSM erhält jedes Subnetz genau die passende Größe, z. B. /26 für 50 Hosts und /30 für eine Router-Router-Verbindung.');
R('ipv4', 'Die Netze 192.168.0.0/24 und 192.168.1.0/24 sollen zu einer Route zusammengefasst werden. Wie lautet die Summenroute (Netzadresse/Präfix)?', ['192.168.0.0/23'], 'Beide Netze unterscheiden sich nur im letzten Bit des 3. Oktetts. Mit /23 werden 512 Adressen von 192.168.0.0 bis 192.168.1.255 zusammengefasst.');
M('ipv4', 'PC1 hat 192.168.1.130/25, PC2 hat 192.168.1.20/25. Können beide ohne Router direkt kommunizieren?',
  ['Nein, sie liegen in verschiedenen Subnetzen (.0–.127 und .128–.255)', 'Ja, beide haben dasselbe dritte Oktett', 'Ja, weil beide dieselbe Maske haben', 'Nur wenn beide dieselbe MAC-Adresse haben'], 0,
  '/25 teilt das /24 in .0–.127 und .128–.255. PC2 (.20) und PC1 (.130) sind in verschiedenen Netzen und brauchen einen Router.');
M('ipv4', 'In welchem Bereich liegen IPv4-Multicast-Adressen?',
  ['224.0.0.0 bis 239.255.255.255', '192.168.0.0 bis 192.168.255.255', '127.0.0.0 bis 127.255.255.255', '240.0.0.0 bis 255.255.255.255'], 0,
  'Multicast liegt in 224.0.0.0/4. 240.0.0.0/4 ist reserviert.');
Z('ipv4', 'Ordnen Sie die Adresse ihrer Bedeutung zu.',
  [['127.0.0.1', 'Loopback (eigener Rechner)'], ['169.254.12.5', 'APIPA / Link-Local'], ['192.168.0.1', 'Private Adresse (RFC 1918)'], ['224.0.0.5', 'Multicast (z. B. OSPF)'], ['255.255.255.255', 'Limited Broadcast']],
  'Loopback 127.0.0.0/8, Link-Local 169.254.0.0/16, privat nach RFC 1918, Multicast 224.0.0.0/4, Limited Broadcast 255.255.255.255.');
F('ipv4', 'Das Netz 192.168.50.0/24 soll in vier gleich große Subnetze geteilt werden. Geben Sie Subnetzmaske, die vier Netzadressen und die jeweiligen Broadcast-Adressen an.',
  'Vier Subnetze → 2 Bit leihen → /26 → Maske 255.255.255.192 (je 62 Hosts).\n1. 192.168.50.0, Broadcast 192.168.50.63\n2. 192.168.50.64, Broadcast 192.168.50.127\n3. 192.168.50.128, Broadcast 192.168.50.191\n4. 192.168.50.192, Broadcast 192.168.50.255',
  [['Präfix /26 bzw. Maske 255.255.255.192', 2], ['Netzadressen .0, .64, .128, .192', 2], ['Broadcasts .63, .127, .191, .255', 2]]);
F('ipv4', 'Aus dem Netz 192.168.20.0/24 sollen vier Subnetze nach Bedarf (VLSM) gebildet werden: Verwaltung 50 Hosts, Entwicklung 25 Hosts, Gäste 10 Hosts, Server 5 Hosts. Erstellen Sie einen Adressplan mit Netzadresse und Präfix, beginnend beim größten Bedarf.',
  'Verwaltung (50): /26 → 192.168.20.0/26 (62 Hosts)\nEntwicklung (25): /27 → 192.168.20.64/27 (30 Hosts)\nGäste (10): /28 → 192.168.20.96/28 (14 Hosts)\nServer (5): /29 → 192.168.20.112/29 (6 Hosts)\nDanach ist ab 192.168.20.120 noch Platz für weitere Netze.',
  [['Verwaltung: /26 ab .0', 2], ['Entwicklung: /27 ab .64', 2], ['Gäste: /28 ab .96', 2], ['Server: /29 ab .112', 2], ['Begründung über 2^n − 2 ≥ Bedarf', 2]]);
M('ipv4', 'Welchen Zweck hat die Adresse 127.0.0.1?',
  ['Sie adressiert den eigenen Rechner (Loopback) für lokale Tests', 'Sie ist das Standardgateway im Heimnetz', 'Sie ist die Broadcast-Adresse', 'Sie wird für DHCP-Server reserviert'], 0,
  '127.0.0.0/8 ist Loopback. Pakete werden intern zurückgegeben und verlassen den Rechner nicht.');
M('ipv4', 'Was bedeutet CIDR?',
  ['Classless Inter-Domain Routing – Netze werden ohne feste Klassen mit Präfixlänge beschrieben', 'Central Internet Domain Registry', 'Cable Interface Data Rate', 'Controlled IP Distribution Routine'], 0,
  'CIDR hat die starren Klassen A/B/C abgelöst. Netze werden als Adresse/Präfix notiert (z. B. 10.1.0.0/16) und lassen sich zusammenfassen.');

/* ===== IPv6 ===== */
M('ipv6', 'Wie lang ist eine IPv6-Adresse?',
  ['128 Bit', '64 Bit', '32 Bit', '256 Bit'], 0,
  'IPv6 verwendet 128 Bit, notiert als acht Gruppen zu je 16 Bit in Hexadezimal.');
M('ipv6', 'Wie lautet die korrekt gekürzte Form von 2001:0db8:0000:0000:0000:ff00:0042:8329?',
  ['2001:db8::ff00:42:8329', '2001:db8:0:0:0:ff00:42:8329::', '2001:db8::ff00::8329', '2001:db8:::ff00:42:8329'], 0,
  'Führende Nullen entfallen, die längste Null-Folge wird einmalig durch :: ersetzt.');
M('ipv6', 'Wie oft darf „::“ in einer IPv6-Adresse höchstens vorkommen?',
  ['Einmal', 'Zweimal', 'Beliebig oft', 'Gar nicht'], 0,
  'Mehrfaches :: wäre mehrdeutig, weil dann nicht eindeutig ist, wie viele Null-Gruppen jeweils gemeint sind.');
M('ipv6', 'Wodurch wird der IPv4-Broadcast in IPv6 ersetzt?',
  ['Durch Multicast (und Anycast)', 'Durch ARP', 'Durch NAT', 'Gar nicht, es gibt keinen Ersatz'], 0,
  'IPv6 kennt keinen Broadcast. Aufgaben wie „alle Hosts im Segment“ übernimmt Multicast, z. B. ff02::1.');
M('ipv6', 'Welches Präfix kennzeichnet Link-Local-Adressen?',
  ['fe80::/10', 'fc00::/7', '2000::/3', 'ff00::/8'], 0,
  'Link-Local (fe80::/10) gilt nur im lokalen Segment und wird automatisch auf jeder IPv6-Schnittstelle gebildet.');
M('ipv6', 'Welches Präfix wird für Unique Local Addresses (ULA, vergleichbar mit privaten IPv4-Adressen) verwendet?',
  ['fc00::/7 (praktisch fd00::/8)', 'fe80::/10', '2000::/3', '::1/128'], 0,
  'ULAs liegen in fc00::/7. Genutzt wird in der Praxis fd00::/8 mit zufälliger Global-ID. Sie werden nicht ins Internet geroutet.');
M('ipv6', 'Welches Präfix umfasst die globalen Unicast-Adressen, die im Internet geroutet werden?',
  ['2000::/3', 'fe80::/10', 'fc00::/7', 'ff00::/8'], 0,
  'Global Unicast beginnt aktuell mit 2 oder 3 (2000::/3).');
M('ipv6', 'Welche Präfixlänge wird für ein normales Endnetz (LAN-Segment) empfohlen?',
  ['/64', '/48', '/96', '/128'], 0,
  'Das Subnetz endet standardmäßig bei /64: 64 Bit Netzpräfix und 64 Bit Interface-Identifier. SLAAC setzt /64 voraus.');
M('ipv6', 'Wie bekommt ein Client bei SLAAC seine globale IPv6-Adresse?',
  ['Er bildet sie aus dem Präfix im Router Advertisement und einer selbst erzeugten Interface-ID', 'Der DHCP-Server weist sie immer fest zu', 'Der Administrator trägt sie manuell ein', 'Sie wird aus der IPv4-Adresse berechnet'], 0,
  'Der Router sendet Router Advertisements mit dem Präfix, der Client ergänzt die Interface-ID (EUI-64 oder zufällig) und prüft per Duplicate Address Detection.');
M('ipv6', 'Welches Protokoll ersetzt in IPv6 die Funktion von ARP?',
  ['NDP (Neighbor Discovery Protocol)', 'DHCPv6', 'ICMP Echo', 'RIPng'], 0,
  'NDP nutzt ICMPv6 (Neighbor Solicitation/Advertisement) für die Adressauflösung, Router Discovery und DAD.');
M('ipv6', 'Wofür wird DHCPv6 trotz SLAAC häufig zusätzlich eingesetzt?',
  ['Zur Übermittlung von DNS-Servern und weiteren Optionen bzw. zur zentralen Adressvergabe', 'Zum Ersetzen von NDP', 'Zum Verschlüsseln von IPv6-Verkehr', 'Zur Übersetzung von IPv6 nach IPv4'], 0,
  'SLAAC liefert Präfix und Gateway. Zusätzliche Infos (DNS, Domain) oder gezielte Adressvergabe erfolgen über DHCPv6 (stateless/stateful).');
M('ipv6', 'Was versteht man unter „Dual Stack“?',
  ['Ein Gerät betreibt IPv4 und IPv6 parallel', 'Zwei Router teilen sich eine Adresse', 'Zwei Netzwerkkarten werden gebündelt', 'IPv6 wird in IPv4-Pakete verpackt'], 0,
  'Dual Stack ist die gängige Übergangsstrategie: IPv4 und IPv6 laufen gleichzeitig auf denselben Geräten.');
M('ipv6', 'Welche Technik erlaubt es IPv6-only-Clients, auf reine IPv4-Server zuzugreifen?',
  ['NAT64 zusammen mit DNS64', 'Dual Stack', 'VLAN-Tagging', 'Port Security'], 0,
  'DNS64 synthetisiert AAAA-Antworten für IPv4-Ziele, NAT64 übersetzt zwischen IPv6 und IPv4.');
Z('ipv6', 'Ordnen Sie die IPv6-Adresse ihrer Bedeutung zu.',
  [['::1', 'Loopback'], ['::', 'Unspezifizierte Adresse'], ['ff02::1', 'Alle Knoten im lokalen Segment (Multicast)'], ['ff02::2', 'Alle Router im lokalen Segment (Multicast)'], ['2001:db8::/32', 'Dokumentationsbereich']],
  '::1 entspricht 127.0.0.1, :: wird als Quelladresse vor der Konfiguration benutzt, ff02::1/ff02::2 sind link-lokale Multicast-Gruppen, 2001:db8::/32 ist für Beispiele reserviert.');
M('ipv6', 'Welche der folgenden Schreibweisen ist KEINE gültige IPv6-Adresse?',
  ['2001:db8::1::2', '2001:db8::1', 'fe80::1', '::1'], 0,
  'Zwei Mal :: ist nicht erlaubt, die Adresse wäre nicht eindeutig auflösbar.');
R('ipv6', 'Wie viele /64-Subnetze lassen sich aus einem /48-Präfix bilden?', ['65536'], '64 − 48 = 16 Bit Subnetz-ID, 2¹⁶ = 65 536.', { num: true, tol: 0 });
R('ipv6', 'Wie viele /64-Subnetze enthält ein /56-Präfix?', ['256'], '64 − 56 = 8 Bit, 2⁸ = 256.', { num: true, tol: 0 });
R('ipv6', 'Kürzen Sie auf die kürzeste Form: 2001:0db8:0000:0000:0000:0000:0000:0001', ['2001:db8::1'], 'Führende Nullen weg, sieben Null-Gruppen am Stück werden zu ::, bleibt 2001:db8::1.');
R('ipv6', 'Kürzen Sie auf die kürzeste Form: fe80:0000:0000:0000:0202:b3ff:fe1e:8329', ['fe80::202:b3ff:fe1e:8329'], 'Drei Null-Gruppen werden durch :: ersetzt, die führende Null in 0202 entfällt.');
X('ipv6', 'Welche Aussagen zu IPv6 sind richtig? (2 Antworten)',
  ['Der Adressraum ist deutlich größer als bei IPv4', 'Endgeräte können sich per SLAAC selbst konfigurieren', 'Es gibt weiterhin Broadcast-Adressen', 'IPv6 verschlüsselt den Datenverkehr immer automatisch'], [0, 1],
  'IPv6 hat 128 Bit Adressraum und unterstützt SLAAC. Broadcast entfällt, und IPsec ist zwar integrierbar, aber nicht automatisch aktiv.');
M('ipv6', 'Wie groß ist der Basis-Header eines IPv6-Pakets?',
  ['40 Byte (fest)', '20 Byte bis 60 Byte (variabel)', '8 Byte', '128 Byte'], 0,
  'Der IPv6-Header ist fest 40 Byte lang und enthält keine Header-Prüfsumme. Zusätzliche Funktionen laufen über Erweiterungsheader.');
F('ipv6', 'Beschreiben Sie, wie ein Client in einem IPv6-Netz per SLAAC zu einer globalen Adresse und einem Standardgateway kommt.',
  '1. Der Client bildet eine Link-Local-Adresse (fe80::/10) und prüft sie per Duplicate Address Detection.\n2. Er sendet eine Router Solicitation, der Router antwortet mit einem Router Advertisement (oder sendet es periodisch).\n3. Das RA enthält das Präfix (/64) und Flags; der Absender gilt als Standardgateway.\n4. Der Client ergänzt eine Interface-ID (EUI-64 oder zufällig/Privacy Extensions) und prüft die globale Adresse erneut per DAD.\n5. Zusätzliche Infos wie DNS kommen per RDNSS-Option im RA oder per DHCPv6.',
  [['Link-Local-Adresse und DAD', 1], ['Router Solicitation / Router Advertisement', 2], ['Präfix im RA + Interface-ID ergänzen', 2], ['Router aus RA als Standardgateway', 1], ['DNS über RA oder DHCPv6', 1]]);

/* ===== Switching, VLAN, STP ===== */
M('switch', 'Wie lernt ein Switch, an welchem Port ein Gerät angeschlossen ist?',
  ['Aus den Quell-MAC-Adressen der empfangenen Frames (MAC-Adresstabelle)', 'Über DNS-Abfragen', 'Durch manuelle Eingabe der IP-Adressen', 'Durch ICMP-Echo-Anfragen'], 0,
  'Der Switch trägt die Quell-MAC eines Frames mit dem Eingangsport in die MAC-Tabelle ein (Learning). Unbekannte Ziele werden geflutet.');
M('switch', 'Was trennt ein Router, ein klassischer Switch aber nicht?',
  ['Broadcast-Domänen', 'Kollisionsdomänen', 'MAC-Adressen', 'Kabelabschnitte'], 0,
  'Ein Switch trennt Kollisionsdomänen (jeder Port ist eine eigene), leitet Broadcasts aber in alle Ports desselben VLANs. Router und VLANs trennen Broadcast-Domänen.');
M('switch', 'Welchen Vorteil bieten VLANs?',
  ['Logische Trennung von Netzen auf derselben Switch-Hardware und kleinere Broadcast-Domänen', 'Höhere Bandbreite der Kabel', 'Automatische Verschlüsselung', 'Wegfall der Router'], 0,
  'VLANs segmentieren das Netz logisch, erhöhen Sicherheit und Übersicht und begrenzen Broadcasts. Für die Kommunikation zwischen VLANs braucht man weiterhin Layer-3-Routing.');
M('switch', 'Welcher Standard beschreibt das VLAN-Tagging auf Ethernet-Trunks?',
  ['IEEE 802.1Q', 'IEEE 802.11', 'IEEE 802.3af', 'IEEE 802.1X'], 0,
  '802.1Q fügt dem Frame einen 4 Byte großen Tag mit 12 Bit VLAN-ID hinzu (nutzbar sind 1–4094).');
M('switch', 'Worin unterscheiden sich Access- und Trunk-Port?',
  ['Ein Access-Port gehört zu einem VLAN, ein Trunk-Port überträgt mehrere VLANs getaggt', 'Access-Ports sind schneller', 'Trunk-Ports werden nur für WLAN genutzt', 'Access-Ports übertragen mehrere VLANs getaggt'], 0,
  'Endgeräte hängen an Access-Ports (ungetaggt, ein VLAN). Zwischen Switches oder zum Router/Server mit mehreren VLANs nutzt man Trunks mit 802.1Q.');
M('switch', 'Wie wird die Kommunikation zwischen zwei VLANs ermöglicht?',
  ['Über Routing, z. B. Router-on-a-Stick oder Layer-3-Switch mit SVIs', 'Über einen zusätzlichen Hub', 'Durch Verwendung derselben VLAN-ID', 'Gar nicht'], 0,
  'VLANs sind eigene IP-Subnetze. Inter-VLAN-Routing erledigt ein Router (Subinterfaces) oder ein Layer-3-Switch.');
M('switch', 'Wozu dient das Spanning Tree Protocol (STP)?',
  ['Es verhindert Schleifen in redundant verkabelten Layer-2-Netzen', 'Es vergibt IP-Adressen', 'Es verschlüsselt Frames', 'Es übersetzt MAC-Adressen'], 0,
  'Ohne STP würden Broadcasts in Schleifen endlos kreisen (Broadcast-Storm). STP sperrt redundante Ports logisch.');
M('switch', 'Welcher Switch wird bei STP zur Root Bridge gewählt?',
  ['Der mit der niedrigsten Bridge-ID (Priorität, dann MAC-Adresse)', 'Der mit den meisten Ports', 'Der mit der höchsten MAC-Adresse', 'Der zuerst eingeschaltete Switch'], 0,
  'Die Bridge-ID setzt sich aus Priorität und MAC-Adresse zusammen. Der niedrigste Wert gewinnt. Man setzt die Priorität gezielt auf dem gewünschten Core-Switch.');
M('switch', 'Was ist der wesentliche Vorteil von RSTP (802.1w) gegenüber dem klassischen STP?',
  ['Deutlich schnellere Konvergenz nach einem Ausfall', 'Mehr Ports pro Switch', 'Integrierte Verschlüsselung', 'Automatische VLAN-Erstellung'], 0,
  'RSTP schaltet Ports in wenigen Sekunden oder weniger um, STP braucht bis zu rund 50 Sekunden.');
M('switch', 'Was bewirkt Port Security auf einem Switch?',
  ['Es begrenzt die zulässigen MAC-Adressen pro Port und reagiert bei Verstößen (z. B. Port sperren)', 'Es verschlüsselt den Port', 'Es erhöht die Geschwindigkeit', 'Es richtet VLANs ein'], 0,
  'Port Security hilft gegen unbefugte Geräte und MAC-Flooding. Verstöße können zu Shutdown, Restrict oder Protect führen.');
M('switch', 'Was versteht man unter Link Aggregation (z. B. LACP nach IEEE 802.1AX bzw. 802.3ad)?',
  ['Das Bündeln mehrerer physischer Links zu einem logischen Link für mehr Bandbreite und Ausfallsicherheit', 'Das Aufteilen eines Netzes in VLANs', 'Das Spiegeln eines Ports', 'Das Umgehen von STP'], 0,
  'Mehrere Ports werden zu einem Port-Channel gebündelt. Fällt ein Link aus, laufen die anderen weiter.');
Z('switch', 'Ordnen Sie die PoE-Standards der maximalen Leistung am Port (PSE) zu.',
  [['IEEE 802.3af (PoE)', '15,4 W'], ['IEEE 802.3at (PoE+)', '30 W'], ['IEEE 802.3bt Typ 3', '60 W'], ['IEEE 802.3bt Typ 4', '90 W']],
  'Am Gerät (PD) kommen wegen Leitungsverlusten etwas weniger an: 12,95 W bei af und 25,5 W bei at.');
M('switch', 'Was ist ein Mirror-Port (SPAN)?',
  ['Ein Port, auf den der Verkehr anderer Ports zur Analyse kopiert wird', 'Ein Port für Redundanz im Stack', 'Ein Port nur für Management', 'Ein Port mit doppelter Geschwindigkeit'], 0,
  'SPAN dient z. B. dem Mitschneiden mit Wireshark oder für ein IDS.');
M('switch', 'Ein Switch-Netz mit einer ungewollten Schleife (kein STP) zeigt plötzlich extrem hohe Last, alle Verbindungen brechen zusammen. Was ist die wahrscheinlichste Ursache?',
  ['Ein Broadcast-Sturm durch die Schleife', 'Ein ausgefallener DHCP-Server', 'Ein abgelaufenes Zertifikat', 'Ein falscher DNS-Eintrag'], 0,
  'Broadcasts werden endlos weitergeleitet und vervielfachen sich. Abhilfe: STP aktivieren, Loop Guard, Storm Control.');
X('switch', 'Welche beiden Maßnahmen schützen gegen Layer-2-Angriffe wie ARP-Spoofing oder MAC-Flooding? (2 Antworten)',
  ['Port Security', 'Dynamic ARP Inspection mit DHCP Snooping', 'Änderung der Subnetzmaske', 'Abschalten der Autonegotiation'], [0, 1],
  'Port Security begrenzt MACs pro Port. DHCP Snooping baut eine Bindungstabelle auf, die DAI zur Prüfung von ARP-Paketen nutzt.');
M('switch', 'Was ist das Native VLAN auf einem 802.1Q-Trunk?',
  ['Das VLAN, dessen Frames ungetaggt über den Trunk gehen', 'Das VLAN mit der höchsten ID', 'Ein VLAN nur für Management', 'Ein VLAN für WLAN-Geräte'], 0,
  'Das native VLAN wird ohne Tag übertragen. Es muss auf beiden Seiten gleich sein und sollte nicht VLAN 1 mit Nutzverkehr sein.');
F('switch', 'In einer Firma sollen Verwaltung, Gäste, Server und VoIP-Telefone getrennt werden. Beschreiben Sie das Konzept mit VLANs (Planung, Konfiguration der Ports, Kommunikation zwischen den VLANs, Sicherheit für Gäste).',
  'Planung: Je ein VLAN und IP-Subnetz pro Gruppe (z. B. 10 Verwaltung, 20 Gäste, 30 Server, 40 VoIP), Adressplan und Namensschema.\nPorts: Endgeräte an Access-Ports im jeweiligen VLAN, Uplinks zwischen Switches und zum Router/L3-Switch als 802.1Q-Trunk, nur benötigte VLANs erlauben.\nRouting: Inter-VLAN-Routing über Router-on-a-Stick oder Layer-3-Switch (SVIs).\nSicherheit: ACLs/Firewall-Regeln, Gäste nur ins Internet und nicht ins interne Netz, VoIP mit Voice-VLAN und ggf. QoS, ungenutzte Ports deaktivieren, Port Security.',
  [['Eigenes VLAN und Subnetz je Gruppe', 2], ['Access-Ports und Trunks (802.1Q) erklärt', 2], ['Inter-VLAN-Routing (Router/L3-Switch)', 2], ['Gäste isolieren (ACL/Firewall)', 2], ['Weitere Maßnahme (QoS/Voice-VLAN, Port Security, unbenutzte Ports sperren)', 1]]);
M('switch', 'Worin unterscheidet sich ein Layer-3-Switch von einem Layer-2-Switch?',
  ['Er kann zusätzlich zwischen IP-Netzen routen', 'Er arbeitet nur mit Glasfaser', 'Er hat keine MAC-Tabelle', 'Er ist immer unmanaged'], 0,
  'Ein L3-Switch beherrscht Routing in Hardware (z. B. Inter-VLAN-Routing über SVIs) und eignet sich für Core/Distribution.');

/* ===== Routing ===== */
M('route', 'Ein Router besitzt die Routen: 10.0.0.0/8 via A, 10.1.0.0/16 via B, 10.1.2.0/24 via C, 0.0.0.0/0 via D. Über welchen Next Hop wird ein Paket an 10.1.2.77 gesendet?',
  ['C', 'A', 'B', 'D'], 0,
  'Es gilt „Longest Prefix Match“: Die spezifischste passende Route (/24) gewinnt.');
M('route', 'Mit denselben Routen (10.0.0.0/8 via A, 10.1.0.0/16 via B, 10.1.2.0/24 via C, 0.0.0.0/0 via D): Wohin geht ein Paket an 10.1.5.9?',
  ['B', 'A', 'C', 'D'], 0,
  '10.1.5.9 passt auf /8 und /16, aber nicht auf das /24 (10.1.2.0–10.1.2.255). Das längste passende Präfix ist /16 → B.');
M('route', 'Was beschreibt die Default Route 0.0.0.0/0?',
  ['Das Ziel für alle Adressen, für die keine spezifischere Route existiert', 'Eine Route nur für Loopback', 'Eine Route für Multicast', 'Die Route zum DHCP-Server'], 0,
  'Die Default Route zeigt typischerweise Richtung Internet-Provider („Gateway of last resort“).');
M('route', 'Was unterscheidet statisches von dynamischem Routing?',
  ['Statische Routen trägt der Administrator manuell ein, dynamische werden per Protokoll gelernt', 'Statisches Routing ist immer schneller', 'Dynamisches Routing braucht keine Router', 'Statische Routen passen sich automatisch an Ausfälle an'], 0,
  'Statisch: einfach, kein Protokoll-Overhead, aber kein automatisches Umschalten. Dynamisch (OSPF, BGP …) reagiert auf Topologieänderungen.');
Z('route', 'Ordnen Sie das Routingverfahren bzw. Protokoll der Eigenschaft zu.',
  [['RIP', 'Distanzvektor, Metrik Hop-Anzahl (max. 15)'], ['OSPF', 'Link-State, interne Routing im Unternehmen'], ['BGP', 'Pfadvektor zwischen autonomen Systemen'], ['Statische Route', 'Manuell vom Administrator eingetragen']],
  'RIP ist einfach, aber auf 15 Hops begrenzt. OSPF nutzt Link-State-Datenbank und Dijkstra. BGP verbindet Provider und Unternehmen (AS).');
M('route', 'Wozu dient das TTL-Feld im IP-Header?',
  ['Es begrenzt die Lebensdauer eines Pakets, jeder Router reduziert den Wert um 1', 'Es gibt die Priorität an', 'Es enthält die Prüfsumme', 'Es bestimmt die Paketlänge'], 0,
  'Bei TTL = 0 verwirft der Router das Paket und sendet ICMP „Time Exceeded“. So enden Routing-Schleifen. Auch traceroute nutzt das.');
M('route', 'Wie ermittelt traceroute die Router auf dem Weg zum Ziel?',
  ['Es sendet Pakete mit schrittweise steigender TTL und wertet die ICMP-Time-Exceeded-Antworten aus', 'Es liest die Routingtabelle des Ziels aus', 'Es fragt den DNS-Server', 'Es nutzt SNMP auf allen Routern'], 0,
  'Jeder Router, bei dem die TTL auf 0 sinkt, antwortet mit ICMP Time Exceeded und verrät so seine Adresse.');
M('route', 'Was passiert, wenn ein Router für ein Paket weder eine passende Route noch eine Default Route hat?',
  ['Das Paket wird verworfen, meist mit ICMP „Destination Unreachable“', 'Es wird an alle Ports geflutet', 'Es wird an den DHCP-Server gesendet', 'Es wird zwischengespeichert, bis eine Route existiert'], 0,
  'Router fluten nicht. Ohne Route wird das Paket verworfen und der Absender per ICMP informiert.');
M('route', 'Welchen Zweck haben HSRP bzw. VRRP?',
  ['Redundantes Standardgateway über eine virtuelle IP-Adresse', 'Verschlüsselung zwischen Routern', 'Automatische IP-Vergabe', 'Zeitsynchronisation'], 0,
  'Zwei oder mehr Router teilen sich eine virtuelle IP/MAC. Fällt der aktive Router aus, übernimmt der Standby.');
M('route', 'Was ist ein autonomes System (AS) im Zusammenhang mit Routing?',
  ['Ein Netzbereich unter gemeinsamer Verwaltung mit einheitlicher Routingpolitik', 'Ein selbstkonfigurierender Switch', 'Ein virtualisierter Router', 'Ein Gerät mit zwei Netzwerkkarten'], 0,
  'Zwischen autonomen Systemen (Provider, große Firmen) wird BGP genutzt, innerhalb eines AS ein IGP wie OSPF.');
M('route', 'Eine Metrik im Routing dient dazu …',
  ['den besten Pfad unter mehreren möglichen Routen zu bewerten', 'Pakete zu verschlüsseln', 'MAC-Adressen aufzulösen', 'die MTU festzulegen'], 0,
  'Je nach Protokoll z. B. Hop-Anzahl (RIP), Kosten nach Bandbreite (OSPF).');
F('route', 'Beschreiben Sie, wie ein Router ein eingehendes IPv4-Paket weiterleitet.',
  '1. Router prüft den Ziel-MAC des Frames und entpackt das IP-Paket.\n2. Er verringert die TTL um 1 (bei 0 wird das Paket verworfen, ICMP Time Exceeded).\n3. Er sucht in der Routingtabelle die Route mit dem längsten passenden Präfix zur Zieladresse.\n4. Er bestimmt Next Hop und Ausgangsschnittstelle, löst die MAC-Adresse per ARP auf und baut einen neuen Frame.\n5. Er sendet den Frame. Gibt es keine Route, wird das Paket verworfen.',
  [['TTL verringern/prüfen', 1], ['Longest-Prefix-Match in der Routingtabelle', 2], ['Next Hop/Ausgangsinterface bestimmen', 1], ['Neuer Frame mit MAC per ARP', 2], ['Verwerfen ohne Route', 1]]);
