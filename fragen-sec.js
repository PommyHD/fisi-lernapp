/* Fragen IT-Sicherheit & Datenschutz */

/* ===== Schutzziele & Angriffe ===== */
M('schutz', 'Welche drei Schutzziele bilden das klassische CIA-Triad der IT-Sicherheit?',
  ['Vertraulichkeit, Integrität, Verfügbarkeit', 'Vertraulichkeit, Identität, Anonymität', 'Integrität, Authentizität, Archivierung', 'Verfügbarkeit, Haftung, Anonymität'], 0,
  'Vertraulichkeit (nur Berechtigte lesen), Integrität (Daten bleiben unverändert und korrekt), Verfügbarkeit (Systeme sind nutzbar). Ergänzt werden oft Authentizität und Verbindlichkeit.');
Z('schutz', 'Ordnen Sie dem Schutzziel eine typische Maßnahme zu.',
  [['Vertraulichkeit', 'Verschlüsselung und Zugriffsrechte'], ['Integrität', 'Hashwerte und digitale Signaturen'], ['Verfügbarkeit', 'Redundanz, USV und Backup'], ['Authentizität', 'Zertifikate und Multifaktor-Authentifizierung']],
  'Jede Maßnahme zielt auf ein Schutzziel: Verschlüsselung → Vertraulichkeit, Signatur/Hash → Integrität, Redundanz → Verfügbarkeit, MFA/Zertifikat → Authentizität.');
M('schutz', 'Welches Schutzziel wird bei einem DDoS-Angriff in erster Linie verletzt?',
  ['Verfügbarkeit', 'Vertraulichkeit', 'Integrität', 'Verbindlichkeit'], 0,
  'Bei einem Distributed-Denial-of-Service wird ein Dienst durch Überlastung unerreichbar gemacht.');
M('schutz', 'Was kennzeichnet Phishing?',
  ['Täuschung per gefälschter Nachricht oder Webseite, um Zugangsdaten oder Zahlungen zu erschleichen', 'Ein Programm, das sich selbst über das Netz verbreitet', 'Das Erraten von Passwörtern durch Ausprobieren', 'Das Abhören von Netzverkehr'], 0,
  'Typische Merkmale: Dringlichkeit, falscher Absender, verdächtige Links oder Anhänge. Schutz: Sensibilisierung, MFA, Filter, Meldeweg.');
Z('schutz', 'Ordnen Sie Schadsoftware bzw. Angriff der Beschreibung zu.',
  [['Ransomware', 'Verschlüsselt Daten und fordert Lösegeld'], ['Trojaner', 'Tarnt sich als nützliches Programm'], ['Wurm', 'Verbreitet sich selbstständig über Netze'], ['Man-in-the-Middle', 'Angreifer schaltet sich unbemerkt in die Kommunikation ein'], ['SQL-Injection', 'Einschleusen von Datenbankbefehlen über Eingabefelder']],
  'Gegenmaßnahmen: Backups, Patches, Eingabevalidierung/Prepared Statements, Verschlüsselung mit Zertifikatsprüfung.');
M('schutz', 'Was ist ein Zero-Day-Exploit?',
  ['Ein Angriff auf eine Schwachstelle, für die es noch keinen Patch des Herstellers gibt', 'Ein Angriff, der nach Mitternacht stattfindet', 'Ein Angriff mit Null Schaden', 'Ein Hardwaredefekt'], 0,
  'Es bleiben keine „Tage“ zum Patchen. Hier helfen Segmentierung, Härtung und Überwachung.');
M('schutz', 'Welcher Zweck steht hinter Patchmanagement?',
  ['Bekannte Schwachstellen zeitnah durch Updates zu schließen', 'Mehr Speicherplatz zu schaffen', 'Benutzer zu verwalten', 'Netzwerke zu verkabeln'], 0,
  'Die meisten erfolgreichen Angriffe nutzen bekannte, nicht gepatchte Lücken. Updates werden erst getestet und dann priorisiert (kritisch zuerst) verteilt.');
M('schutz', 'Worin unterscheiden sich Vulnerability-Scan und Penetrationstest?',
  ['Der Scan findet bekannte Schwachstellen automatisiert, der Pentest nutzt sie gezielt aus und prüft die Angreifbarkeit', 'Beides ist identisch', 'Der Pentest läuft nur automatisch', 'Der Scan darf ohne Erlaubnis durchgeführt werden'], 0,
  'Pentests brauchen eine schriftliche Beauftragung und klare Regeln, sonst können sie strafbar sein.');
M('schutz', 'Was bedeutet „Defense in Depth“ (gestaffelte Sicherheit)?',
  ['Mehrere unabhängige Schutzschichten, sodass der Ausfall einer Maßnahme nicht alles gefährdet', 'Ein einziges sehr starkes Passwort', 'Nur eine Firewall am Rand', 'Verzicht auf Zugriffsrechte'], 0,
  'Beispiele: Perimeter-Firewall, Segmentierung, Endpoint-Schutz, Rechteverwaltung, Verschlüsselung, Monitoring, Schulung.');
X('schutz', 'Welche beiden Maßnahmen schützen am besten vor den Folgen eines Ransomware-Angriffs? (2 Antworten)',
  ['Regelmäßige, getrennt aufbewahrte (offline/unveränderliche) Backups', 'Zeitnahes Einspielen von Sicherheitsupdates', 'Verbergen der WLAN-SSID', 'Umbenennen des Administratorkontos in „Admin2“'], [0, 1],
  'Backups ermöglichen die Wiederherstellung ohne Lösegeld, Patches verkleinern die Angriffsfläche. Die anderen beiden Maßnahmen bieten kaum Schutz.');
M('schutz', 'Was ist Social Engineering?',
  ['Manipulation von Menschen, um an vertrauliche Informationen oder Zugang zu kommen', 'Ein Angriff auf soziale Netzwerke mit Viren', 'Die Entwicklung sozialer Software', 'Die Planung von Teamarbeit'], 0,
  'Der Faktor Mensch ist oft das schwächste Glied. Schulungen und klare Prozesse (z. B. Rückruf bei Überweisungsänderungen) helfen.');
M('schutz', 'Was bedeutet CVSS?',
  ['Ein Standard zur Bewertung des Schweregrads von Schwachstellen (Score 0–10)', 'Ein Verschlüsselungsverfahren', 'Eine Firewall-Regelsprache', 'Ein Backup-Format'], 0,
  'CVE benennt Schwachstellen eindeutig (z. B. CVE-2024-1234), CVSS bewertet sie. Der Score hilft bei der Priorisierung der Patches.');
F('schutz', 'Ein Mitarbeiter meldet, dass auf seinem Rechner plötzlich Dateien nicht mehr geöffnet werden können und eine Lösegeldforderung angezeigt wird. Beschreiben Sie die ersten Maßnahmen und das weitere Vorgehen.',
  'Sofort: Rechner vom Netzwerk trennen (Kabel ziehen/WLAN aus), nicht ausschalten, wenn forensische Spuren wichtig sind; Vorfall melden (IT-Sicherheit/Vorgesetzte), weitere Mitarbeiter warnen.\nAnalyse: Umfang feststellen (weitere Systeme, Freigaben), Ransomware-Variante identifizieren, Logs sichern, ggf. Behörden/Datenschutzbeauftragten informieren (Meldepflicht prüfen).\nBeseitigung: Betroffene Systeme neu aufsetzen, Zugangsdaten ändern, Einfallstor schließen (Patch, E-Mail-Filter).\nWiederherstellung: Daten aus sauberem Backup zurückspielen, Funktion testen.\nNachbereitung: Ursache dokumentieren, Maßnahmen (Awareness, Backup-Konzept) verbessern. Kein Lösegeld zahlen.',
  [['Isolation vom Netz', 2], ['Meldung/Eskalation', 1], ['Ausbreitung prüfen/Analyse', 2], ['Wiederherstellung aus Backup', 2], ['Ursache beheben/Dokumentation', 1]]);

/* ===== Kryptografie & Zertifikate ===== */
M('krypto', 'Worin unterscheiden sich symmetrische und asymmetrische Verschlüsselung?',
  ['Symmetrisch nutzt denselben Schlüssel zum Ver- und Entschlüsseln, asymmetrisch ein Schlüsselpaar (öffentlich/privat)', 'Symmetrisch benötigt zwei Schlüssel, asymmetrisch einen', 'Asymmetrisch ist immer schneller', 'Es gibt keinen Unterschied'], 0,
  'Symmetrisch (AES) ist schnell für große Datenmengen, hat aber das Problem der Schlüsselverteilung. Asymmetrisch (RSA, ECC) löst das, ist aber langsamer.');
Z('krypto', 'Ordnen Sie das Verfahren der Kategorie zu.',
  [['AES', 'Symmetrische Verschlüsselung'], ['RSA', 'Asymmetrisches Verfahren'], ['SHA-256', 'Hashfunktion'], ['Diffie-Hellman', 'Schlüsselaustausch über unsichere Leitung']],
  'AES ist heutiger Standard für Datenverschlüsselung (z. B. AES-256). SHA-256 ist eine Einwegfunktion, die einen Fingerabdruck erzeugt.');
M('krypto', 'Wie funktioniert eine digitale Signatur?',
  ['Der Absender signiert mit seinem privaten Schlüssel, der Empfänger prüft mit dem öffentlichen Schlüssel', 'Der Empfänger signiert mit seinem öffentlichen Schlüssel', 'Es wird nur der Hashwert veröffentlicht, ohne Schlüssel', 'Die Nachricht wird mit einem Klartext-Passwort versehen'], 0,
  'Die Signatur belegt Integrität und Authentizität (Nichtabstreitbarkeit). Vertraulichkeit entsteht dadurch nicht.');
M('krypto', 'Wie arbeitet HTTPS (TLS) im Grundprinzip?',
  ['Zertifikatsprüfung und Schlüsselaustausch asymmetrisch, anschließend Datenverschlüsselung symmetrisch', 'Alle Daten werden nur asymmetrisch verschlüsselt', 'Es wird nur ein Hash übertragen', 'Der Server schickt seinen privaten Schlüssel an den Client'], 0,
  'Hybridverfahren: Asymmetrie für Authentifizierung/Schlüsselaustausch, danach schnelle symmetrische Sitzungsschlüssel.');
M('krypto', 'Wozu dient eine Zertifizierungsstelle (CA)?',
  ['Sie bestätigt durch Signatur, dass ein öffentlicher Schlüssel zu einer bestimmten Identität gehört', 'Sie verwaltet IP-Adressen', 'Sie speichert private Schlüssel der Nutzer', 'Sie liefert Sicherheitsupdates'], 0,
  'Clients vertrauen Root-CAs und prüfen die Zertifikatskette (Chain of Trust). Interne PKI-Dienste (z. B. AD CS) stellen Zertifikate für das Unternehmen aus.');
M('krypto', 'Warum sollten Passwörter in Datenbanken mit Salt gehasht werden?',
  ['Damit gleiche Passwörter unterschiedliche Hashes ergeben und Rainbow-Tables nutzlos werden', 'Damit sie wieder entschlüsselt werden können', 'Damit sie kürzer sind', 'Damit sie nie abgelaufen sind'], 0,
  'Gute Verfahren: bcrypt, scrypt, Argon2 oder PBKDF2 mit individuellem Salt. Schnelle Hashes wie MD5 sind ungeeignet.');
M('krypto', 'Welche Aussage zu MD5 trifft zu?',
  ['Es gilt als unsicher (Kollisionen), für Sicherheitszwecke sollte SHA-256 oder besser genutzt werden', 'Es ist ein Verschlüsselungsverfahren', 'Es ist derzeit der sicherste Hash', 'Es erzeugt Schlüsselpaare'], 0,
  'Kollisionen lassen sich gezielt erzeugen. Als Prüfsumme gegen zufällige Fehler ist MD5 noch brauchbar, nicht aber als Sicherheitsmechanismus.');
M('krypto', 'Der Browser zeigt „Zertifikat abgelaufen“. Welche Folge ist am wahrscheinlichsten, wenn man die Warnung ignoriert?',
  ['Die Identität des Servers kann nicht mehr vertrauenswürdig bestätigt werden, Angreifer könnten sich dazwischenschalten', 'Der Server ist ausgeschaltet', 'Die Daten werden nicht mehr gespeichert', 'Der Browser nutzt automatisch IPv6'], 0,
  'Die Verschlüsselung funktioniert technisch weiter, aber die Authentizitätsprüfung ist ungültig. Zertifikatslaufzeiten sollten überwacht und automatisiert erneuert werden (z. B. ACME).');
M('krypto', 'Wofür werden BitLocker bzw. LUKS eingesetzt?',
  ['Zur Verschlüsselung ganzer Datenträger (Data at Rest)', 'Zur Verschlüsselung von E-Mails während der Übertragung', 'Zur Namensauflösung', 'Zur Lastverteilung'], 0,
  'Das schützt Daten bei Diebstahl oder Verlust von Notebooks/Platten. Der Schlüssel (oder die Wiederherstellungsinformation) muss sicher hinterlegt werden.');
Z('krypto', 'Ordnen Sie den Einsatz zu.',
  [['S/MIME oder PGP', 'Verschlüsselung und Signatur von E-Mails'], ['IPsec / WireGuard', 'Verschlüsselte VPN-Tunnel'], ['TLS 1.2/1.3', 'Absicherung von Webverkehr und vielen anderen Diensten'], ['SSH', 'Verschlüsselte Fernadministration']],
  'Verschlüsselung gibt es auf verschiedenen Ebenen: Transport (TLS, VPN), Anwendung (E-Mail) und Speicher (Festplatte).');
M('krypto', 'Welche Mindestanforderung gilt heute für die Schlüssellänge bei AES?',
  ['128 Bit (empfohlen: 256 Bit)', '40 Bit', '56 Bit', '64 Bit'], 0,
  'DES (56 Bit) ist veraltet. AES-128 ist derzeit sicher, AES-256 bietet zusätzliche Reserve.');

/* ===== Firewall, VPN & Netzsicherheit ===== */
M('fw', 'Was kennzeichnet eine Stateful-Inspection-Firewall?',
  ['Sie merkt sich den Zustand von Verbindungen und lässt passende Antwortpakete automatisch zu', 'Sie prüft nur Absender-MAC-Adressen', 'Sie arbeitet ausschließlich auf Schicht 1', 'Sie speichert alle Daten dauerhaft'], 0,
  'Dadurch genügt eine Regel für ausgehende Verbindungen. Antworten gehören zur Verbindungstabelle und müssen nicht separat erlaubt werden.');
M('fw', 'Welchen Zweck hat eine DMZ (Demilitarisierte Zone)?',
  ['Ein separates Netz für öffentlich erreichbare Server, getrennt vom internen LAN', 'Ein Netz für Gäste ohne Internet', 'Ein Backupnetz', 'Ein Management-Netz für Switches'], 0,
  'Wird ein DMZ-Server kompromittiert, ist das interne Netz durch weitere Firewall-Regeln noch geschützt.');
M('fw', 'Was bedeutet das Prinzip „Deny all, allow by exception“ bei Firewallregeln?',
  ['Standardmäßig wird alles blockiert, nur ausdrücklich benötigter Verkehr wird erlaubt', 'Es wird alles erlaubt, bekannte Angriffe werden blockiert', 'Es gibt keine Regeln', 'Nur ausgehender Verkehr wird geprüft'], 0,
  'Das ist der sicherere Ansatz („Whitelist“) und folgt dem Prinzip der minimalen Rechte.');
M('fw', 'Wie werden die Regeln einer Firewall-ACL üblicherweise abgearbeitet?',
  ['Von oben nach unten, die erste zutreffende Regel gilt', 'Von unten nach oben', 'Alle Regeln gleichzeitig, die strengste gewinnt', 'Zufällig'], 0,
  'Deshalb stehen spezifische Regeln oben und die generelle Blockregel („deny any“) am Ende.');
M('fw', 'Worin unterscheiden sich IDS und IPS?',
  ['Ein IDS erkennt und meldet Angriffe, ein IPS greift aktiv ein und blockiert sie', 'Ein IDS blockiert, ein IPS meldet nur', 'Beide sind identisch', 'IDS arbeitet nur auf Servern, IPS nur im WLAN'], 0,
  'IPS sitzt inline im Datenpfad. Zu aggressive Regeln erzeugen False Positives und können legitimen Verkehr blockieren.');
M('fw', 'Was leistet eine Next-Generation-Firewall (NGFW) zusätzlich zu einer klassischen Stateful-Firewall?',
  ['Anwendungserkennung, Benutzerbezug, IPS und häufig TLS-Inspektion', 'Nur eine schnellere Taktrate', 'Ausschließlich WLAN-Management', 'Mailserver-Funktionen'], 0,
  'Regeln können sich dadurch auf Anwendungen und Benutzer beziehen, nicht nur auf Ports und IP-Adressen.');
Z('fw', 'Ordnen Sie den VPN-Typ bzw. das Verfahren zu.',
  [['Site-to-Site-VPN', 'Verbindet zwei Standortnetze dauerhaft'], ['Remote-Access-VPN', 'Verbindet einzelne Mitarbeiter von unterwegs mit dem Firmennetz'], ['IPsec', 'Protokollsuite mit IKE (UDP 500/4500) und ESP für verschlüsselte Tunnel'], ['WireGuard', 'Modernes, schlankes VPN-Protokoll (UDP, z. B. Port 51820)']],
  'Bei Site-to-Site übernehmen Router/Firewalls den Tunnel. Bei Remote Access nutzen Clients Software oder integrierte Betriebssystem-Funktionen.');
M('fw', 'Was ist der Unterschied zwischen Split-Tunneling und Full-Tunnel bei einem VPN?',
  ['Beim Split-Tunneling geht nur Verkehr zu Firmenzielen durch den Tunnel, sonst direkt ins Internet; beim Full-Tunnel geht alles durch den Tunnel', 'Beim Full-Tunnel wird nichts verschlüsselt', 'Beim Split-Tunneling gibt es zwei Verschlüsselungen', 'Es gibt keinen Unterschied'], 0,
  'Full-Tunnel erlaubt zentrale Kontrolle (Firewall, Proxy), kostet aber Bandbreite. Split-Tunneling entlastet, kann aber Risiken vom Endgerät ins Firmennetz tragen.');
M('fw', 'Was beschreibt „Zero Trust“?',
  ['Kein Gerät und kein Benutzer wird allein wegen seines Standorts im Netz vertraut, jede Anfrage wird geprüft', 'Es gibt keine Passwörter mehr', 'Alle Daten werden gelöscht', 'Nur lokale Benutzer dürfen zugreifen'], 0,
  'Kernelemente: starke Authentifizierung, minimale Rechte, Segmentierung, laufende Überprüfung des Gerätezustands.');
M('fw', 'Wozu dient 802.1X im Netzwerk?',
  ['Portbasierte Zugangskontrolle: Ein Gerät wird erst nach erfolgreicher Authentifizierung ins Netz gelassen', 'Verschlüsselung von Dateien', 'VLAN-Tagging', 'Zeitsynchronisation'], 0,
  'Supplicant (Client), Authenticator (Switch/AP) und Authentifizierungsserver (RADIUS) arbeiten zusammen.');
M('fw', 'Was ist ein Honeypot?',
  ['Ein absichtlich verwundbar wirkendes Lockvogel-System zur Erkennung und Analyse von Angriffen', 'Ein Backup-Server', 'Ein Switch für Gäste', 'Ein Verschlüsselungsverfahren'], 0,
  'Honeypots liefern Frühwarnungen und Informationen über Angreifermethoden, dürfen aber das reale Netz nicht gefährden.');
M('fw', 'Wogegen schützt eine Web Application Firewall (WAF) hauptsächlich?',
  ['Angriffe auf Webanwendungen wie SQL-Injection und Cross-Site-Scripting', 'Stromausfälle', 'Defekte Switch-Ports', 'Zu geringe Bandbreite'], 0,
  'Die WAF filtert HTTP(S)-Anfragen auf Anwendungsebene und ergänzt, ersetzt aber nicht sichere Programmierung.');
F('fw', 'Ein Webserver soll aus dem Internet erreichbar sein (Port 443) und auf eine Datenbank im internen Netz zugreifen (Port 3306). Skizzieren Sie ein sicheres Netzkonzept und die notwendigen Firewall-Regeln.',
  'Konzept: Dreizonen-Modell mit Internet – Firewall – DMZ (Webserver) – Firewall – internes Netz (Datenbank) bzw. eine Firewall mit drei Interfaces.\nRegeln: Internet → DMZ-Webserver: TCP 443 erlaubt. DMZ-Webserver → Datenbank: nur TCP 3306 (Quelle genau diese Server-IP, Ziel DB-IP) erlaubt. Internet → internes Netz: verboten. DMZ → internes Netz sonst: verboten. Interner Zugriff auf DMZ nur für Administration (z. B. SSH) von definierten Hosts.\nZusatz: Standardmäßig alles blockieren, Logging, Patchen, TLS-Zertifikat, ggf. WAF und Datenbank mit eigenem Benutzer mit minimalen Rechten.',
  [['DMZ/Zonentrennung', 2], ['Regel Internet → Webserver auf 443', 1], ['Regel Webserver → DB nur auf 3306 und nur diese Hosts', 2], ['Blockierung Internet → intern/alles andere gesperrt', 2], ['Zusatzmaßnahme (Logging, WAF, Härtung)', 1]]);

/* ===== Authentifizierung & Zugriff ===== */
Z('zugriff', 'Ordnen Sie dem Authentifizierungsfaktor ein Beispiel zu.',
  [['Wissen', 'Passwort oder PIN'], ['Besitz', 'Hardware-Token oder Smartphone-App (TOTP)'], ['Inhärenz (Sein)', 'Fingerabdruck oder Gesichtserkennung']],
  'Multifaktor-Authentifizierung kombiniert mindestens zwei verschiedene Faktoren. Zwei Passwörter sind nur ein Faktor.');
M('zugriff', 'Welche Passwortempfehlung entspricht dem aktuellen Stand (z. B. BSI/NIST)?',
  ['Lange Passphrasen, Einmaligkeit pro Dienst, Passwortmanager, kein erzwungener regelmäßiger Wechsel ohne Anlass', 'Möglichst kurze, komplizierte Passwörter, monatlich ändern', 'Ein Passwort für alle Dienste', 'Das Passwort auf einem Zettel am Monitor'], 0,
  'Länge schlägt Komplexität. Gewechselt wird bei Verdacht auf Kompromittierung. Zusätzlich MFA aktivieren.');
M('zugriff', 'Was bedeutet das Prinzip der minimalen Rechte (Least Privilege)?',
  ['Benutzer und Systeme erhalten nur die Rechte, die sie für ihre Aufgabe benötigen', 'Alle Benutzer sind Administratoren', 'Rechte werden nie geändert', 'Nur der Chef hat Rechte'], 0,
  'Das begrenzt den Schaden bei Fehlern oder Kompromittierung. Beispiel: Tägliche Arbeit mit Standardkonto, Admin-Konto getrennt.');
M('zugriff', 'Was beschreibt RBAC (Role-Based Access Control)?',
  ['Rechte werden Rollen zugewiesen, Benutzer erhalten Rollen', 'Rechte werden direkt jedem Benutzer einzeln vergeben', 'Rechte werden zufällig vergeben', 'Es gibt nur einen Benutzer'], 0,
  'Das vereinfacht Verwaltung und Audits. Wechselt jemand die Abteilung, ändert man die Rolle statt vieler Einzelrechte.');
M('zugriff', 'Welchen Vorteil bietet Single Sign-On (SSO)?',
  ['Nach einmaliger Anmeldung kann der Benutzer mehrere Anwendungen nutzen, ohne sich neu anzumelden', 'Es entfernt alle Passwörter', 'Es verschlüsselt Festplatten', 'Es beschleunigt WLAN'], 0,
  'Typisch: Kerberos in Windows-Domänen oder SAML/OpenID Connect in der Cloud. Der Identity Provider muss besonders gut gesichert sein.');
M('zugriff', 'Wie funktioniert ein Einmalpasswort nach TOTP (z. B. Authenticator-App)?',
  ['Aus einem gemeinsamen Geheimnis und der aktuellen Zeit wird alle 30 Sekunden ein neuer Code berechnet', 'Der Server schickt bei jeder Anmeldung ein Passwort per Brief', 'Der Code ist ein statisches Passwort', 'Der Code wird aus der IP-Adresse gebildet'], 0,
  'Das Geheimnis wird einmalig per QR-Code übertragen. Phishing-resistenter sind FIDO2/Passkeys.');
M('zugriff', 'Warum sollten Administratoren getrennte Konten für Alltagsaufgaben und administrative Tätigkeiten nutzen?',
  ['Eine Kompromittierung des Alltagskontos (z. B. durch Phishing) soll keine Adminrechte liefern', 'Es spart Lizenzen', 'Admin-Konten dürfen nicht ins Internet', 'Es ist gesetzlich verboten, ein Konto zu teilen'], 0,
  'Dazu gehören dedizierte Admin-Workstations und Protokollierung privilegierter Aktionen.');
M('zugriff', 'Was gehört zu einem ordentlichen Offboarding eines ausgeschiedenen Mitarbeiters?',
  ['Konten sperren, Berechtigungen entziehen, Hardware zurückholen, Daten übergeben', 'Das Konto bleibt unverändert', 'Das Passwort bleibt gleich', 'Nur das Büro wird geräumt'], 0,
  'Vergessene Konten sind ein Sicherheitsrisiko. Ein dokumentierter Prozess mit Checkliste verhindert das.');
M('zugriff', 'Welche Maßnahme schützt am direktesten vor Brute-Force-Angriffen auf Anmeldeformulare?',
  ['Kontosperre bzw. Verzögerung nach Fehlversuchen und MFA', 'Größere Bildschirme', 'Kürzere Passwörter', 'Dauerhafte Anmeldung'], 0,
  'Rate Limiting, CAPTCHA, IP-Sperren und MFA erschweren das automatisierte Raten.');
M('zugriff', 'Was bedeutet die Aufgabentrennung (Separation of Duties)?',
  ['Kritische Aufgaben werden auf verschiedene Personen verteilt (Vier-Augen-Prinzip)', 'Alle Aufgaben macht eine Person', 'Aufgaben werden ausgelagert', 'Aufgaben werden nicht dokumentiert'], 0,
  'Beispiel: Wer Rechnungen erfasst, gibt sie nicht frei. In der IT: Entwickler dürfen nicht direkt in Produktion ändern.');
M('zugriff', 'Was leistet ein Passwortmanager?',
  ['Er speichert eindeutige, starke Passwörter verschlüsselt und füllt sie sicher ein', 'Er ersetzt die Firewall', 'Er sichert Daten auf Band', 'Er löscht abgelaufene Konten automatisch'], 0,
  'Mit einem starken Master-Passwort und MFA reduziert er Wiederverwendung und Phishing-Risiken.');

/* ===== Datenschutz & DSGVO ===== */
M('dsgvo', 'Was sind personenbezogene Daten nach DSGVO?',
  ['Alle Informationen, die sich auf eine identifizierte oder identifizierbare natürliche Person beziehen', 'Nur Name und Adresse', 'Nur Daten in Papierform', 'Nur Gesundheitsdaten'], 0,
  'Auch Kundennummern, Standortdaten, Online-Kennungen und IP-Adressen können personenbezogen sein.');
M('dsgvo', 'Welche Daten zählen zu den „besonderen Kategorien“ (Art. 9 DSGVO) mit erhöhtem Schutz?',
  ['Gesundheitsdaten, biometrische Daten, Religion, politische Meinung', 'Name und Telefonnummer', 'E-Mail-Adresse', 'Geburtstag'], 0,
  'Ihre Verarbeitung ist grundsätzlich untersagt und nur in Ausnahmefällen (z. B. ausdrückliche Einwilligung) erlaubt.');
X('dsgvo', 'Welche zwei Grundsätze der Verarbeitung nennt Art. 5 DSGVO? (2 Antworten)',
  ['Datenminimierung', 'Zweckbindung', 'Gewinnmaximierung', 'Unbegrenzte Speicherung'], [0, 1],
  'Weitere Grundsätze: Rechtmäßigkeit, Transparenz, Richtigkeit, Speicherbegrenzung, Integrität/Vertraulichkeit und Rechenschaftspflicht.');
Z('dsgvo', 'Ordnen Sie das Betroffenenrecht der Beschreibung zu.',
  [['Auskunftsrecht (Art. 15)', 'Betroffene erfahren, welche Daten über sie gespeichert sind'], ['Recht auf Berichtigung (Art. 16)', 'Falsche Daten müssen korrigiert werden'], ['Recht auf Löschung (Art. 17)', 'Daten sind unter bestimmten Voraussetzungen zu löschen'], ['Recht auf Datenübertragbarkeit (Art. 20)', 'Herausgabe der Daten in strukturiertem, gängigem Format'], ['Widerspruchsrecht (Art. 21)', 'Verarbeitung aus bestimmten Gründen kann untersagt werden']],
  'Anträge sind grundsätzlich innerhalb eines Monats zu beantworten. Die IT muss Daten auffindbar machen und löschen können.');
R('dsgvo', 'Innerhalb von wie vielen Stunden muss eine Verletzung des Schutzes personenbezogener Daten in der Regel der Aufsichtsbehörde gemeldet werden (ab Kenntnis, bei Risiko für Betroffene)?', ['72'], 'Art. 33 DSGVO: unverzüglich und möglichst binnen 72 Stunden. Bei hohem Risiko sind auch die Betroffenen zu informieren (Art. 34).', { num: true, tol: 0, unit: 'Stunden' });
M('dsgvo', 'Mit welchem Bußgeldrahmen kann die DSGVO bei schweren Verstößen belegt werden?',
  ['Bis 20 Mio. € oder 4 % des weltweiten Jahresumsatzes (je nachdem, was höher ist)', 'Bis 500 €', 'Bis 10 000 €', 'Es gibt keine Bußgelder'], 0,
  'Für geringere Verstöße gelten Obergrenzen von 10 Mio. € bzw. 2 %.');
M('dsgvo', 'Wann ist ein Auftragsverarbeitungsvertrag (AVV) nach Art. 28 DSGVO nötig?',
  ['Wenn ein Dienstleister personenbezogene Daten im Auftrag verarbeitet, z. B. Hosting, Fernwartung, Cloud-Backup', 'Nur bei Papierakten', 'Nur wenn der Dienstleister im Ausland sitzt', 'Nie'], 0,
  'Der Auftragsverarbeiter handelt weisungsgebunden. Verantwortlich bleibt der Auftraggeber.');
M('dsgvo', 'Was bedeutet „Privacy by Design / by Default“?',
  ['Datenschutz wird schon bei der Entwicklung berücksichtigt und die datenschutzfreundlichsten Einstellungen sind voreingestellt', 'Daten werden nie gespeichert', 'Nur Einwilligungen werden dokumentiert', 'Datenschutz wird nur bei Beschwerden geprüft'], 0,
  'Art. 25 DSGVO. Beispiel: Nur erforderliche Felder im Formular, Standard-Freigaben minimal, kurze Speicherfristen.');
M('dsgvo', 'Worin unterscheiden sich Pseudonymisierung und Anonymisierung?',
  ['Bei der Pseudonymisierung ist mit Zusatzinformationen eine Zuordnung noch möglich, bei der Anonymisierung nicht mehr', 'Beides ist dasselbe', 'Anonymisierte Daten sind weiterhin personenbezogen', 'Pseudonymisierung bedeutet Verschlüsselung der Festplatte'], 0,
  'Pseudonymisierte Daten bleiben personenbezogen. Wirklich anonyme Daten fallen nicht mehr unter die DSGVO.');
M('dsgvo', 'Welche Aufgabe erfüllt das Verzeichnis von Verarbeitungstätigkeiten (Art. 30 DSGVO)?',
  ['Es dokumentiert, welche personenbezogenen Daten zu welchem Zweck, wie lange und mit welchen Schutzmaßnahmen verarbeitet werden', 'Es listet alle Mitarbeiter mit Gehältern', 'Es ist die Liste aller Passwörter', 'Es ersetzt das Backupkonzept'], 0,
  'Das Verzeichnis ist Grundlage für Nachweispflichten gegenüber der Aufsichtsbehörde.');
M('dsgvo', 'Was sind technische und organisatorische Maßnahmen (TOMs) nach Art. 32 DSGVO?',
  ['Schutzmaßnahmen wie Zugriffskontrolle, Verschlüsselung, Backups, Schulungen und Berechtigungskonzepte', 'Eine Preisliste für Software', 'Eine Liste von Servern', 'Reisekostenregeln'], 0,
  'Das Schutzniveau muss dem Risiko angemessen sein. TOMs werden dokumentiert und regelmäßig überprüft.');
M('dsgvo', 'Daten sollen in ein Land außerhalb der EU/des EWR übermittelt werden. Was ist grundsätzlich nötig?',
  ['Eine Grundlage wie Angemessenheitsbeschluss, Standardvertragsklauseln oder verbindliche Unternehmensregeln', 'Nichts, innerhalb der Welt gelten gleiche Regeln', 'Nur ein Anruf beim Provider', 'Nur eine Einwilligung des Datenschutzbeauftragten'], 0,
  'Bei Drittlandtransfers ist das Schutzniveau sicherzustellen (Kapitel V DSGVO).');
M('dsgvo', 'Wann ist eine Datenschutz-Folgenabschätzung (DSFA) erforderlich?',
  ['Wenn eine Verarbeitung voraussichtlich ein hohes Risiko für die Rechte und Freiheiten der Betroffenen bringt', 'Bei jedem Mailversand', 'Nur bei Papierakten', 'Nie bei Software'], 0,
  'Beispiele: umfangreiche Videoüberwachung, Profiling, große Mengen sensibler Daten.');
M('dsgvo', 'Was ist bei der Videoüberwachung im Eingangsbereich eines Unternehmens zu beachten?',
  ['Rechtsgrundlage und Erforderlichkeit prüfen, sichtbar kennzeichnen, Speicherdauer begrenzen', 'Keine Hinweise nötig, solange die Kamera klein ist', 'Aufzeichnungen unbegrenzt speichern', 'Nur Mitarbeiter dürfen nicht gefilmt werden, Kunden schon'], 0,
  'Informationspflichten (Hinweisschild), kurze Löschfristen (meist wenige Tage), Zugriffsbeschränkung auf Aufnahmen.');
F('dsgvo', 'Ein Mitarbeiter verliert einen unverschlüsselten USB-Stick mit Kundendaten (Namen, Adressen, Bestellhistorie). Beschreiben Sie, was das Unternehmen datenschutzrechtlich zu veranlassen hat und welche technischen Maßnahmen künftig sinnvoll sind.',
  'Sofort: Vorfall intern melden, Datenschutzbeauftragten/Geschäftsleitung informieren, Sachverhalt dokumentieren (Art, Umfang, Zeitpunkt).\nBewertung: Risiko für die Betroffenen einschätzen. Bei Risiko Meldung an die Aufsichtsbehörde binnen 72 Stunden (Art. 33), bei hohem Risiko zusätzlich Benachrichtigung der Betroffenen (Art. 34).\nMaßnahmen: Zugangsdaten/Passwörter ändern, falls betroffen; Gegenmaßnahmen prüfen.\nPrävention: Verschlüsselte Datenträger (BitLocker To Go), Richtlinie zu Wechselmedien oder USB-Sperre, Schulung, Datensparsamkeit, Nutzung gesicherter Freigaben statt USB-Stick.',
  [['Interne Meldung/Dokumentation', 1], ['Risikobewertung', 1], ['Meldung innerhalb 72 h an Aufsichtsbehörde', 2], ['Benachrichtigung Betroffener bei hohem Risiko', 1], ['Technische/organisatorische Prävention', 2]]);

/* ===== BSI, ISMS & Notfall ===== */
M('bsi', 'Wofür ist der IT-Grundschutz des BSI gedacht?',
  ['Als Vorgehensweise und Katalog (Bausteine) zum Aufbau eines angemessenen Informationssicherheitsniveaus', 'Als Software zur Virenerkennung', 'Als Netzwerkprotokoll', 'Als Hardware-Standard für Server'], 0,
  'Das IT-Grundschutz-Kompendium enthält Bausteine mit Anforderungen und Gefährdungen. Es ist an ISO 27001 anschlussfähig.');
M('bsi', 'Was ist ein ISMS?',
  ['Ein Managementsystem für Informationssicherheit mit Zielen, Verantwortlichkeiten, Prozessen und kontinuierlicher Verbesserung', 'Ein Intrusion-Schutz-Modul', 'Ein Mailserver-Standard', 'Ein Switch-Management-System'], 0,
  'Die Norm ISO/IEC 27001 beschreibt Anforderungen an ein ISMS. Ablauf nach PDCA: Plan, Do, Check, Act.');
M('bsi', 'Wie wird ein Risiko üblicherweise bewertet?',
  ['Aus Eintrittswahrscheinlichkeit und möglicher Schadenshöhe', 'Nur aus der Zahl der Mitarbeiter', 'Nur aus dem Preis der Hardware', 'Gar nicht, Risiken werden nur geschätzt'], 0,
  'Risikomatrix: Wahrscheinlichkeit × Auswirkung. Behandlung: vermeiden, vermindern, übertragen (Versicherung) oder bewusst akzeptieren.');
R('bsi', 'Ein Ereignis tritt mit einer Wahrscheinlichkeit von 0,2 pro Jahr ein und verursacht 50 000 € Schaden. Wie hoch ist das jährliche Risiko (erwarteter Schaden) in Euro?', ['10000'], '0,2 × 50 000 € = 10 000 € pro Jahr. Mit diesem Wert lässt sich die Wirtschaftlichkeit einer Schutzmaßnahme vergleichen.', { num: true, tol: 0, unit: '€' });
Z('bsi', 'Ordnen Sie die Option der Risikobehandlung dem Beispiel zu.',
  [['Vermeiden', 'Einen unsicheren Dienst abschalten'], ['Vermindern', 'Patchen und Härten des Servers'], ['Übertragen', 'Cyberversicherung abschließen'], ['Akzeptieren', 'Geringes Restrisiko bewusst tragen und dokumentieren']],
  'Jede Entscheidung gehört begründet dokumentiert, die Restrisiken trägt die Geschäftsleitung.');
M('bsi', 'Welche drei Stufen des Schutzbedarfs unterscheidet das BSI?',
  ['Normal, hoch, sehr hoch', 'Niedrig, mittel, kritisch', 'A, B, C', 'Grün, gelb, rot'], 0,
  'Die Einstufung erfolgt je Schutzziel (Vertraulichkeit, Integrität, Verfügbarkeit) und nach dem Maximumprinzip pro System.');
M('bsi', 'Was versteht man unter einer Business Impact Analysis (BIA)?',
  ['Die Analyse, welche Geschäftsprozesse bei Ausfall welche Folgen haben und wie schnell sie wieder laufen müssen', 'Die Planung von Werbekampagnen', 'Ein Test der Stromversorgung', 'Die Berechnung der Betriebskosten'], 0,
  'Ergebnisse sind RTO/RPO je Prozess und die Priorisierung der Wiederherstellung im Notfall.');
M('bsi', 'Welche Phasen gehören zu einem Incident-Response-Prozess?',
  ['Vorbereitung, Erkennung, Eindämmung, Beseitigung, Wiederherstellung, Nachbereitung', 'Bestellung, Lieferung, Rechnung', 'Planen, Bauen, Verkaufen', 'Download, Installation, Löschen'], 0,
  'Ein vorbereiteter Notfallplan mit Verantwortlichkeiten und Kontaktlisten spart im Ernstfall wertvolle Zeit.');
M('bsi', 'Welche der folgenden Maßnahmen gehört zum physischen Schutz eines Serverraums?',
  ['Zutrittskontrolle mit Protokollierung, Brandschutz und Klimatisierung', 'Ein Passwort auf dem Bildschirmschoner', 'Ein Antivirenprogramm', 'Eine Firewall-Regel'], 0,
  'Dazu zählen auch USV, Wasserschutz, Einbruchmeldeanlage und getrennte Brandabschnitte.');
M('bsi', 'Wozu dienen regelmäßige Security-Awareness-Schulungen?',
  ['Mitarbeiter erkennen Angriffe wie Phishing und verhalten sich sicher', 'Sie ersetzen die Firewall', 'Sie erhöhen die Netzwerkgeschwindigkeit', 'Sie sind nur für Administratoren'], 0,
  'Der Faktor Mensch ist ein Haupteinfallstor. Wirksam sind kurze, wiederkehrende Schulungen und Phishing-Simulationen.');
M('bsi', 'Was bedeutet „Clean Desk Policy“?',
  ['Vertrauliche Unterlagen und Datenträger werden am Arbeitsplatz nicht offen liegen gelassen, Bildschirme werden gesperrt', 'Der Schreibtisch wird täglich desinfiziert', 'Nur weiße Schreibtische sind erlaubt', 'Jeder darf jeden Arbeitsplatz nutzen'], 0,
  'Das schützt vor unbefugter Einsichtnahme in Büros, Homeoffice und bei Publikumsverkehr.');
F('bsi', 'Für ein Unternehmen soll die Schutzbedarfsfeststellung durchgeführt werden. Beschreiben Sie die Vorgehensweise an einem Beispiel (Server mit Personaldaten) und erläutern Sie, welche Maßnahmen sich daraus ergeben können.',
  'Vorgehen: Systeme/Prozesse erfassen, für jedes Schutzziel (Vertraulichkeit, Integrität, Verfügbarkeit) die möglichen Schäden betrachten (finanziell, rechtlich, Reputation) und in Normal/Hoch/Sehr hoch einstufen. Der höchste Wert bestimmt den Schutzbedarf des Systems (Maximumprinzip).\nBeispiel Personalserver: Vertraulichkeit sehr hoch (Gehälter, Gesundheitsdaten), Integrität hoch (Abrechnung), Verfügbarkeit normal bis hoch.\nMaßnahmen: Zugriff nur für Personalabteilung (Rechtekonzept, MFA), Verschlüsselung der Datenträger und Backups, Protokollierung, getrenntes VLAN, regelmäßige Backups mit Restore-Test, ggf. redundante Hardware je nach Verfügbarkeitsanforderung.',
  [['Systematisches Vorgehen (Schutzziele und Stufen)', 2], ['Maximumprinzip genannt', 1], ['Beispiel sinnvoll eingestuft', 2], ['Passende Maßnahmen für Vertraulichkeit/Integrität/Verfügbarkeit', 2]]);
