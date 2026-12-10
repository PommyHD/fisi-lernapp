/* Fragen IT-Systeme Teil 2: Backup, Skripte, Cloud, ITIL/Doku/Projekte */

/* ===== Backup & Wiederherstellung ===== */
M('bak', 'Was besagt die 3-2-1-Regel der Datensicherung?',
  ['3 Kopien der Daten auf 2 verschiedenen Medien, davon 1 an einem anderen Ort', '3 Backups pro Tag, 2 pro Woche, 1 pro Monat', '3 Server, 2 Standorte, 1 Administrator', '3 Passwörter, 2 Faktoren, 1 Token'], 0,
  'Die Regel schützt vor Medienausfall, Standortverlust (Brand, Diebstahl) und Ransomware, wenn eine Kopie offline oder unveränderlich vorliegt.');
M('bak', 'Welche Sicherungen werden für eine vollständige Wiederherstellung am Freitag benötigt, wenn sonntags voll und Montag bis Donnerstag inkrementell gesichert wurde?',
  ['Die Vollsicherung und alle inkrementellen Sicherungen bis zum gewünschten Zeitpunkt', 'Nur die Vollsicherung', 'Nur die letzte inkrementelle Sicherung', 'Nur die Sicherungen von Montag und Donnerstag'], 0,
  'Inkrementell sichert nur Änderungen seit der letzten Sicherung (egal ob voll oder inkrementell). Bei der Wiederherstellung wird die gesamte Kette gebraucht.');
M('bak', 'Welche Aussage zur differentiellen Sicherung ist richtig?',
  ['Sie sichert alle Änderungen seit der letzten Vollsicherung', 'Sie sichert nur die Änderungen seit der letzten Sicherung jeder Art', 'Sie sichert immer alle Daten', 'Sie sichert nur Systemdateien'], 0,
  'Für die Wiederherstellung genügen die letzte Vollsicherung und die letzte differentielle Sicherung, die Sicherung wird mit jedem Tag aber größer.');
Z('bak', 'Ordnen Sie die Sicherungsart ihrer Eigenschaft zu.',
  [['Vollsicherung', 'Kopiert alle Daten, schnellste Wiederherstellung, größter Speicherbedarf'], ['Inkrementell', 'Sichert nur Änderungen seit der letzten Sicherung, kleinstes Backup, längere Wiederherstellung'], ['Differentiell', 'Sichert Änderungen seit der letzten Vollsicherung'], ['Image-Backup', 'Abbild des gesamten Datenträgers bzw. Systems']],
  'Je nach Backup-Fenster und gewünschter Wiederherstellungszeit kombiniert man die Verfahren, z. B. wöchentlich voll, täglich inkrementell.');
M('bak', 'Was beschreibt der RPO (Recovery Point Objective)?',
  ['Den maximal tolerierbaren Datenverlust, gemessen als Zeitspanne', 'Die maximale Zeit bis zur Wiederherstellung des Dienstes', 'Die Anzahl der Sicherungskopien', 'Die Dauer der Sicherung'], 0,
  'RPO bestimmt die Sicherungshäufigkeit (RPO 1 h → mindestens stündliche Sicherung/Replikation). RTO ist die zulässige Ausfallzeit bis zur Wiederherstellung.');
M('bak', 'Welche Aussage über den RTO (Recovery Time Objective) ist richtig?',
  ['Er gibt an, wie lange ein Ausfall höchstens dauern darf, bis der Dienst wieder läuft', 'Er gibt die tolerierbare Datenmenge an, die verloren gehen darf', 'Er beschreibt die Sicherungsgeschwindigkeit', 'Er beschreibt die Aufbewahrungsdauer'], 0,
  'Kleine RTOs verlangen schnelle Wiederherstellung, z. B. Replikation, Cluster oder Standby-Systeme statt Bandwiederherstellung.');
M('bak', 'Warum sind regelmäßige Restore-Tests wichtig?',
  ['Nur ein erfolgreich getesteter Restore beweist, dass das Backup nutzbar ist', 'Sie erhöhen die Backup-Geschwindigkeit', 'Sie ersetzen das Backup', 'Sie sind nur bei Bandsicherungen nötig'], 0,
  'Ein nicht getestetes Backup ist ein Risiko: Fehler in Medien, Schlüsseln oder Prozessen fallen sonst erst im Ernstfall auf.');
M('bak', 'Was beschreibt das Generationenprinzip (Großvater-Vater-Sohn) bei der Datensicherung?',
  ['Mehrere Sicherungsstände unterschiedlicher Häufigkeit (täglich, wöchentlich, monatlich) werden im Wechsel vorgehalten', 'Daten werden auf drei verschiedenen Servern gespeichert', 'Backups werden mit drei Schlüsseln verschlüsselt', 'Drei Administratoren prüfen jedes Backup'], 0,
  'So stehen auch ältere Stände zur Verfügung, falls ein Fehler erst später bemerkt wird.');
M('bak', 'Welche Maßnahme schützt Backups am besten vor Verschlüsselung durch Ransomware?',
  ['Offline- bzw. unveränderliche (immutable) Kopien, getrennt vom produktiven Netz', 'Backup auf einem im Netz gemappten Laufwerk', 'Backup auf derselben Festplatte wie die Daten', 'Gemeinsames Admin-Passwort für alle Systeme'], 0,
  'Angreifer löschen oder verschlüsseln erreichbare Backups gezielt. Air-Gap (Band, ausgeworfene Medien) und Immutability (WORM, Objektsperre) helfen.');
M('bak', 'Worin unterscheiden sich Backup und Archivierung?',
  ['Ein Backup dient der Wiederherstellung aktueller Daten, die Archivierung der langfristigen, unveränderlichen Aufbewahrung', 'Archive sind immer kleiner', 'Backups werden gesetzlich vorgeschrieben, Archive nicht', 'Es gibt keinen Unterschied'], 0,
  'Archivierung dient der Erfüllung von Aufbewahrungsfristen und Nachweispflichten und folgt rechtlichen Vorgaben.');
R('bak', 'Am Sonntag wird eine Vollsicherung von 800 GB erstellt. Von Montag bis Samstag werden täglich inkrementelle Sicherungen mit je 40 GB geändertem Datenbestand angelegt. Wie viel GB belegt das Backup nach dieser Woche insgesamt?', ['1040'], '800 GB + 6 × 40 GB = 1040 GB.', { num: true, tol: 0, unit: 'GB' });
R('bak', 'Nach der Vollsicherung entstehen täglich 30 GB neue oder geänderte Daten. Wie groß ist die differentielle Sicherung am Mittwoch (3. Tag nach der Vollsicherung)?', ['90'], 'Differentiell enthält alles seit der Vollsicherung: 3 × 30 GB = 90 GB.', { num: true, tol: 0, unit: 'GB' });
R('bak', 'Es müssen 2 TB (1 TB = 1000 GB) über eine 1-Gbit/s-Leitung gesichert werden (ohne Overhead). Wie viele Stunden dauert das (zwei Nachkommastellen)?', ['4.44', '4,44'], '2 TB = 2000 GB = 16 000 Gbit; 16 000 s ≈ 4,44 h.', { num: true, tol: 0.05, unit: 'Stunden' });
M('bak', 'Welche Anforderung muss an gesicherte Daten besonders beachtet werden, wenn sie das Rechenzentrum verlassen?',
  ['Verschlüsselung und gesichertes Schlüsselmanagement', 'Komprimierung auf 1 %', 'Aufbewahrung ohne Beschriftung', 'Speicherung im Klartext für schnelleren Restore'], 0,
  'Gestohlene Medien dürfen keine Daten preisgeben. Der Schlüssel muss getrennt und ebenfalls gesichert aufbewahrt werden.');
F('bak', 'Für ein Unternehmen mit zwei Servern (Dateiserver, Datenbankserver) soll ein Backupkonzept erstellt werden. Der Datenverlust darf höchstens 4 Stunden betragen (RPO), ein Server soll nach spätestens 8 Stunden wieder laufen (RTO). Beschreiben Sie Ihr Konzept (Verfahren, Häufigkeit, Medien/Orte, Test).',
  'Verfahren: Wöchentlich Vollsicherung, werktäglich inkrementell bzw. differentiell, für die Datenbank zusätzlich Transaktionslog-Sicherung/Snapshots alle 4 Stunden (oder häufiger), damit der RPO eingehalten wird.\nMedien/Orte: 3-2-1-Regel – lokale Sicherung auf NAS/Backupserver für schnellen Restore, zweite Kopie auf Band oder in einem Offsite-Speicher (Cloud mit Verschlüsselung, möglichst unveränderlich).\nRTO: Image-Backup/VM-Backup ermöglicht Wiederherstellung auf Ersatzhardware oder in virtueller Umgebung innerhalb von 8 Stunden; Wiederanlaufplan dokumentieren.\nBetrieb: Verschlüsselung, Überwachung der Jobs mit Alarmierung, regelmäßige Restore-Tests, Aufbewahrungsfristen (Generationenprinzip).',
  [['Verfahren/Häufigkeit passend zum RPO (4 h)', 2], ['Medien und Standorte (3-2-1, Offsite)', 2], ['Image/VM-Backup oder Wiederanlauf passend zum RTO', 2], ['Restore-Test', 1], ['Verschlüsselung/Überwachung/Aufbewahrung', 1]]);

/* ===== Skripte & Automatisierung ===== */
M('skript', 'Was bedeutet die Zeile „#!/bin/bash“ am Anfang eines Shell-Skripts?',
  ['Sie legt fest, dass das Skript mit der Bash ausgeführt wird (Shebang)', 'Sie kommentiert das Skript aus', 'Sie löscht alle Variablen', 'Sie definiert eine Funktion'], 0,
  'Die Shebang-Zeile gibt den Interpreter an. Das Skript muss außerdem ausführbar sein (chmod +x).');
M('skript', 'Nach welchem Muster sind PowerShell-Cmdlets benannt?',
  ['Verb-Substantiv, z. B. Get-Service', 'Substantiv-Verb, z. B. Service-Get', 'Nur Kleinbuchstaben ohne Bindestrich', 'Abkürzung aus drei Buchstaben'], 0,
  'Das einheitliche Muster erleichtert das Auffinden von Befehlen. Mit Get-Command und Get-Help lassen sich Cmdlets erkunden.');
Z('skript', 'Ordnen Sie dem PowerShell-Cmdlet den passenden Linux/Bash-Befehl zu.',
  [['Get-ChildItem', 'ls'], ['Get-Content', 'cat'], ['Select-String', 'grep'], ['Copy-Item', 'cp'], ['Get-Process', 'ps']],
  'Die PowerShell-Aliase (dir, cat, ps usw.) sind teils an die klassischen Befehle angelehnt, geben aber Objekte statt Text zurück.');
M('skript', 'Was gibt der PowerShell-Befehl „Get-Service | Where-Object { $_.Status -eq \'Stopped\' }“ aus?',
  ['Alle Dienste, die gestoppt sind', 'Alle laufenden Dienste', 'Alle Prozesse', 'Alle Benutzerkonten'], 0,
  'Die Pipeline reicht die Dienst-Objekte weiter, Where-Object filtert nach der Eigenschaft Status.');
M('skript', 'Welche Bedeutung hat der Rückgabewert (Exit Code) 0 bei einem Befehl unter Linux?',
  ['Der Befehl wurde erfolgreich beendet', 'Der Befehl ist fehlgeschlagen', 'Der Befehl wurde abgebrochen', 'Der Befehl wurde nicht gefunden'], 0,
  'Werte ungleich 0 kennzeichnen Fehler. In Skripten prüft man den Wert über $?.');
M('skript', 'Welches Konstrukt erzeugt in der Bash eine Schleife über die Werte 1 bis 3?',
  ['for i in 1 2 3; do echo $i; done', 'loop(1..3) { echo i }', 'while i < 3 then print i', 'foreach (1,2,3) { print }'], 0,
  'Die Bash-for-Schleife läuft über eine Liste. Mit seq 1 3 oder {1..3} lassen sich Bereiche erzeugen.');
M('skript', 'Welchen Vorteil bietet Ansible gegenüber manuell geschriebenen Skripten?',
  ['Agentenlose, deklarative Konfiguration vieler Server per Playbook (YAML), idempotent', 'Es ersetzt das Betriebssystem', 'Es braucht auf jedem Zielsystem einen eigenen Datenbankserver', 'Es läuft nur unter Windows'], 0,
  'Idempotent heißt: Mehrfaches Ausführen führt zum gleichen Endzustand. Ansible verbindet sich per SSH/WinRM.');
M('skript', 'Warum sollten Passwörter nicht im Klartext in Skripten stehen?',
  ['Jeder mit Lesezugriff oder Zugriff auf die Versionsverwaltung kann sie auslesen', 'Die Skripte laufen dann langsamer', 'Passwörter dürfen nur aus Ziffern bestehen', 'Das Skript wird dadurch nicht ausführbar'], 0,
  'Besser sind Secret-Stores, Umgebungsvariablen, SSH-Schlüssel oder gesicherte Credentials (z. B. Credential Manager, Vault).');
M('skript', 'Wozu nutzt man Versionsverwaltung wie Git für Skripte und Konfigurationen?',
  ['Änderungen nachvollziehen, zurückrollen und im Team zusammenarbeiten', 'Speicherplatz sparen', 'Skripte automatisch ausführen', 'Skripte verschlüsseln'], 0,
  'Git speichert die Historie mit Autor und Kommentar. Das ist auch Grundlage für „Infrastructure as Code“.');
M('skript', 'Wofür steht „Infrastructure as Code“ (IaC)?',
  ['Infrastruktur wird per Code beschrieben und automatisiert bereitgestellt, z. B. mit Terraform oder Ansible', 'Der Programmcode wird in Hardware gegossen', 'Jeder Server erhält einen QR-Code', 'Infrastruktur wird nur in der Cloud betrieben'], 0,
  'Vorteile: Reproduzierbarkeit, Versionierung, Dokumentation durch den Code selbst und schnellere Bereitstellung.');
M('skript', 'Wie lässt sich unter Windows ein Skript regelmäßig automatisch ausführen?',
  ['Mit der Aufgabenplanung (Task Scheduler)', 'Mit dem Geräte-Manager', 'Mit dem Defragmentierer', 'Mit der Systemsteuerung für Drucker'], 0,
  'Task Scheduler (taskschd.msc) startet Aufgaben zeit- oder ereignisgesteuert, unter Linux übernimmt cron oder ein systemd-Timer diese Rolle.');
F('skript', 'Schreiben Sie ein Bash-Skript (Pseudocode oder Bash), das prüft, ob die Belegung des Dateisystems „/“ über 90 % liegt, und in diesem Fall eine Warnung per E-Mail an admin@firma.de sendet. Erläutern Sie kurz, wie es regelmäßig ausgeführt wird.',
  '#!/bin/bash\nGRENZE=90\nBELEGT=$(df / --output=pcent | tail -1 | tr -dc \'0-9\')\nif [ "$BELEGT" -gt "$GRENZE" ]; then\n  echo "Root-Dateisystem zu ${BELEGT} % belegt" | mail -s "Warnung Speicherplatz" admin@firma.de\nfi\nAusführung regelmäßig per cron, z. B. stündlich: 0 * * * * /opt/skripte/check_disk.sh',
  [['Shebang/Variablen sinnvoll', 1], ['Auslesen der Belegung (df)', 2], ['Vergleich mit Schwellwert (if)', 2], ['E-Mail-Versand', 1], ['Regelmäßige Ausführung (cron/Timer)', 2]]);
F('skript', 'In einer Firma sollen 30 neue Benutzer aus einer CSV-Datei (Vorname, Nachname, Abteilung) im Active Directory angelegt werden. Beschreiben Sie, wie Sie das mit PowerShell automatisieren würden (Ablauf, wichtige Cmdlets, Absicherung).',
  'Ablauf: CSV mit Import-Csv einlesen, in einer Schleife (ForEach-Object) pro Zeile Benutzernamen nach Schema bilden (z. B. vorname.nachname), Benutzer mit New-ADUser in der passenden OU anlegen und Gruppenmitgliedschaft mit Add-ADGroupMember setzen.\nPasswort: Zufälliges Initialpasswort erzeugen, Änderung bei erster Anmeldung erzwingen (-ChangePasswordAtLogon $true), nicht im Klartext im Skript speichern.\nAbsicherung: Vorab Testlauf mit -WhatIf, Prüfung auf bereits vorhandene Benutzer (Get-ADUser), Fehlerbehandlung (try/catch) und Protokolldatei, Ausführung mit delegierten Rechten.',
  [['CSV einlesen und Schleife (Import-Csv, ForEach)', 2], ['New-ADUser und OU/Gruppen', 2], ['Passwort sicher behandelt', 2], ['Test/Fehlerbehandlung/Protokoll', 2]]);

/* ===== Cloud & Betrieb ===== */
Z('cloud', 'Ordnen Sie das Servicemodell der Beschreibung zu.',
  [['IaaS', 'Virtuelle Server, Speicher und Netz werden gemietet, Kunde verwaltet OS und Anwendungen'], ['PaaS', 'Plattform für die Entwicklung und den Betrieb von Anwendungen, Anbieter verwaltet das Betriebssystem'], ['SaaS', 'Fertige Software im Browser, z. B. Microsoft 365'], ['Private Cloud', 'Cloud-Infrastruktur nur für eine Organisation']],
  'Je weiter nach oben (SaaS), desto mehr Verantwortung trägt der Anbieter. Bei IaaS bleibt Patching und Absicherung des Betriebssystems beim Kunden.');
M('cloud', 'Was bedeutet das „Shared Responsibility Model“ in der Cloud?',
  ['Anbieter und Kunde teilen sich die Verantwortung für Sicherheit je nach Servicemodell', 'Der Anbieter ist für alles verantwortlich', 'Der Kunde ist für alles verantwortlich', 'Mehrere Kunden teilen sich dieselben Daten'], 0,
  'Der Anbieter sichert Rechenzentrum und Plattform, der Kunde Konfiguration, Zugriffsrechte und Daten.');
M('cloud', 'Was ist der Unterschied zwischen vertikaler und horizontaler Skalierung?',
  ['Vertikal: mehr Ressourcen für ein System, horizontal: mehr Systeme (Instanzen)', 'Vertikal: mehr Instanzen, horizontal: größere Instanz', 'Beides bedeutet dasselbe', 'Vertikal betrifft nur Netzwerke'], 0,
  'Horizontale Skalierung (Scale-out) erhöht auch die Ausfallsicherheit und passt gut zu Lastverteilung und Containern.');
M('cloud', 'Welche Rolle hat ein Auftragsverarbeitungsvertrag (AVV) beim Einsatz eines Cloud-Anbieters?',
  ['Er regelt, wie der Anbieter personenbezogene Daten im Auftrag verarbeitet (Art. 28 DSGVO)', 'Er legt Hardwarepreise fest', 'Er ersetzt das Passwort', 'Er regelt die Urlaubsplanung'], 0,
  'Ohne AVV ist die Nutzung eines Dienstleisters für personenbezogene Daten nicht zulässig. Standort in der EU und technisch-organisatorische Maßnahmen sind zu prüfen.');
M('cloud', 'Was versteht man unter Vendor Lock-in?',
  ['Starke Abhängigkeit von einem Anbieter, sodass ein Wechsel schwierig oder teuer wird', 'Ein Passwortschutz für Server', 'Ein Exklusivrabatt', 'Ein VLAN für Hersteller'], 0,
  'Gegenmaßnahmen: offene Standards, Portabilität, Exit-Strategie, Multi-Cloud.');
M('cloud', 'Warum liegt die Verantwortung für Backups von Microsoft-365-Daten trotz SaaS beim Kunden?',
  ['Der Anbieter stellt die Verfügbarkeit des Dienstes sicher, nicht zwingend die Wiederherstellung vom Kunden gelöschter oder verschlüsselter Daten', 'Microsoft sichert nie Daten', 'Die Cloud hat keine Server', 'Backups sind in der Cloud verboten'], 0,
  'Löschen, Fehlbedienung und Ransomware-Synchronisation lassen sich nicht allein durch Papierkorb-/Versionsfunktionen abdecken.');
M('cloud', 'Was beschreibt die „Elastizität“ von Cloud-Diensten?',
  ['Ressourcen lassen sich nach Bedarf schnell vergrößern oder verkleinern und werden nutzungsabhängig abgerechnet', 'Kabel lassen sich dehnen', 'Daten werden komprimiert', 'Server sind aus Gummi'], 0,
  'Das Prinzip „Pay-as-you-go“ vermeidet teure Überkapazitäten.');
M('cloud', 'Wozu dient ein Service Level Agreement (SLA)?',
  ['Es legt Leistungsumfang, Verfügbarkeit, Reaktions- und Lösungszeiten sowie Vertragsstrafen fest', 'Es regelt die IP-Adressvergabe', 'Es beschreibt die Netzwerkkabel', 'Es ist ein Passwort-Schutzverfahren'], 0,
  'Typische Angaben: Verfügbarkeit (z. B. 99,9 %), Servicezeiten, Reaktionszeit nach Priorität, Bonus/Malus.');
F('cloud', 'Ein mittelständisches Unternehmen überlegt, seinen E-Mail- und Dateiserver in die Cloud zu verlagern. Nennen Sie je zwei Vorteile und zwei Risiken bzw. zu prüfende Punkte (technisch, rechtlich, wirtschaftlich).',
  'Vorteile: geringere Investitionen und Wartungsaufwand (Betrieb durch den Anbieter), hohe Verfügbarkeit und Skalierbarkeit, ortsunabhängiger Zugriff.\nRisiken/Prüfpunkte: Datenschutz (AVV, Serverstandort EU, DSGVO), Abhängigkeit vom Anbieter (Lock-in), laufende Kosten (Lizenzen, Traffic), Internetanbindung als Single Point of Failure, Sicherheit (MFA, Rechtekonzept), Backup und Exit-Strategie.',
  [['Zwei Vorteile', 2], ['Datenschutz/Recht berücksichtigt', 2], ['Wirtschaftlicher oder technischer Risikopunkt', 2], ['Backup/Exit/Anbindung genannt', 1]]);

/* ===== ITIL, Dokumentation & Projekte ===== */
Z('itsm', 'Ordnen Sie den ITIL-Prozess seiner Aufgabe zu.',
  [['Incident Management', 'Störung schnellstmöglich beheben, Dienst wiederherstellen'], ['Problem Management', 'Ursache wiederkehrender Störungen finden und beseitigen'], ['Change Management', 'Änderungen geplant, bewertet und genehmigt umsetzen'], ['Service Request', 'Standardanfrage, z. B. neuer Benutzerzugang']],
  'Incident = Symptom beheben, Problem = Ursache. Änderungen durchlaufen vorher eine Risikobewertung und haben einen Rückfallplan.');
M('itsm', 'Wie wird die Priorität eines Tickets üblicherweise bestimmt?',
  ['Aus Auswirkung (Impact) und Dringlichkeit (Urgency)', 'Nach dem Alter des Mitarbeiters', 'Nach der Länge der Meldung', 'Nach dem Zufallsprinzip'], 0,
  'Ein Totalausfall des ERP-Systems für das ganze Unternehmen hat hohe Auswirkung und hohe Dringlichkeit und wird entsprechend zuerst bearbeitet.');
M('itsm', 'Was gehört in einen Change-Antrag (RFC) mindestens?',
  ['Beschreibung der Änderung, Begründung, Risiko, Zeitpunkt und Rückfallplan', 'Nur der Name des Antragstellers', 'Nur das Datum', 'Nur der Preis'], 0,
  'Ein Rückfallplan (Rollback) ist entscheidend, falls die Änderung scheitert.');
M('itsm', 'Wofür steht „Second-Level-Support“?',
  ['Fachlich tiefere Bearbeitung von Tickets, die der First-Level nicht lösen konnte', 'Support nur am zweiten Werktag', 'Telefonischer Zusatzsupport für Kunden', 'Verwaltung der Rechnungen'], 0,
  'First Level nimmt auf und löst Standardfälle, Second Level analysiert vertieft, Third Level (Hersteller/Entwicklung) behebt komplexe Ursachen.');
M('itsm', 'Worin unterscheiden sich Lastenheft und Pflichtenheft?',
  ['Das Lastenheft beschreibt die Anforderungen des Auftraggebers (Was), das Pflichtenheft die Umsetzung durch den Auftragnehmer (Wie)', 'Beides ist dasselbe', 'Das Lastenheft schreibt der Auftragnehmer, das Pflichtenheft der Auftraggeber', 'Das Pflichtenheft enthält nur Preise'], 0,
  'Zuerst formuliert der Auftraggeber das Lastenheft, daraus erstellt der Auftragnehmer das Pflichtenheft mit technischer Lösung.');
M('itsm', 'Was beschreibt das „magische Dreieck“ des Projektmanagements?',
  ['Das Spannungsverhältnis zwischen Zeit, Kosten und Qualität/Leistung', 'Die drei Projektphasen', 'Die drei Rollen im Projekt', 'Die drei Risikostufen'], 0,
  'Eine Änderung in einem Eckpunkt wirkt sich auf die anderen aus (z. B. mehr Leistung braucht mehr Zeit oder Budget).');
M('itsm', 'Was ist der kritische Pfad in einem Netzplan?',
  ['Die Folge von Vorgängen ohne Pufferzeit, die die Gesamtdauer des Projekts bestimmt', 'Der Weg mit den meisten Mitarbeitern', 'Der teuerste Vorgang', 'Der kürzeste Weg im Netzwerk'], 0,
  'Verzögert sich ein Vorgang auf dem kritischen Pfad, verschiebt sich das Projektende.');
M('itsm', 'Welche Aussage zur Dokumentation von IT-Systemen ist richtig?',
  ['Sie sollte aktuell, nachvollziehbar und für Vertretungen verständlich sein (Netzplan, Konfigurationen, Abläufe)', 'Sie ist nur für den Ersteller gedacht', 'Passwörter gehören im Klartext in den Netzplan', 'Dokumentation ist nur bei Fehlern nötig'], 0,
  'Zugangsdaten gehören in einen geschützten Passwortmanager. Eine gute Doku verkürzt Einarbeitung und Fehlersuche.');
M('itsm', 'Was ist ein Abnahmeprotokoll?',
  ['Ein Dokument, das die erfolgreiche Übergabe und die Erfüllung der vereinbarten Leistungen bestätigt', 'Eine Rechnung', 'Eine Fehlermeldung', 'Eine Sicherungsliste'], 0,
  'Mit der Abnahme gehen Gefahr und Gewährleistungsfristen auf den Auftraggeber über bzw. beginnen zu laufen. Mängel werden festgehalten.');
M('itsm', 'Welche Vorgehensweise nutzt Scrum?',
  ['Iterativ-inkrementell in Sprints mit Rollen Product Owner, Scrum Master und Entwicklungsteam', 'Starre Phasen ohne Rückmeldung', 'Reine Einzelarbeit ohne Planung', 'Ein jährlich einmaliges Release'], 0,
  'Scrum ist ein agiles Rahmenwerk. Im Gegensatz zum Wasserfallmodell sind Anforderungen veränderlich.');
R('itsm', 'Eine Investition von 12 000 € spart jährlich 4 000 € an Kosten ein. Nach wie vielen Jahren hat sich die Anschaffung amortisiert?', ['3'], 'Amortisationszeit = Investition / jährliche Ersparnis = 12 000 / 4 000 = 3 Jahre.', { num: true, tol: 0, unit: 'Jahre' });
R('itsm', 'Ein Server kostet 6 000 € in der Anschaffung. Pro Jahr fallen 900 € Strom, 600 € Wartung und 300 € Lizenzen an. Wie hoch sind die Gesamtkosten (TCO) nach 4 Jahren in Euro?', ['13200'], 'Laufende Kosten: 900 + 600 + 300 = 1 800 € pro Jahr, × 4 = 7 200 €. Plus 6 000 € Anschaffung = 13 200 €.', { num: true, tol: 0, unit: '€' });
R('itsm', 'Nutzwertanalyse: Produkt A erhält Preis 8 Punkte (Gewichtung 40 %), Leistung 6 Punkte (35 %) und Support 9 Punkte (25 %). Wie hoch ist der Gesamtnutzwert?', ['7.55', '7,55'], '0,40 × 8 + 0,35 × 6 + 0,25 × 9 = 3,2 + 2,1 + 2,25 = 7,55.', { num: true, tol: 0.01 });
F('itsm', 'Ein Mitarbeiter meldet: „Ich kann keine E-Mails mehr senden und empfangen.“ Beschreiben Sie Ihr systematisches Vorgehen bei der Fehlersuche, von der Aufnahme bis zur Dokumentation.',
  '1. Ticket aufnehmen: Symptome, Zeitpunkt, Fehlermeldung, Umfang (nur ein Nutzer oder viele?), Priorität.\n2. Eingrenzen: Gerät, Netzwerkverbindung (Link, IP, Gateway, DNS), Zugriff auf andere Dienste, Webmail prüfen, Mailserver/Dienst erreichbar (Ping, Port 993/587), Konto gesperrt?\n3. Hypothese prüfen und beheben (Bottom-up nach OSI, schrittweise, jeweils eine Änderung).\n4. Funktion mit dem Anwender testen und Ticket schließen.\n5. Dokumentation: Ursache, Lösung, ggf. Wissensdatenbank-Eintrag; bei Wiederholung Problemmanagement einschalten.',
  [['Ticket mit Symptomen/Umfang erfassen', 1], ['Systematisch eingrenzen (Netz, Dienst, Konto)', 3], ['Änderungen einzeln testen/beheben', 1], ['Test mit Anwender und Abschluss', 1], ['Dokumentation/Wissensdatenbank', 1]]);
