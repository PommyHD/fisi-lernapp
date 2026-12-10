/* Fragen IT-Systeme Teil 1: Hardware, Virtualisierung, Windows Server & AD, Linux, Storage */

/* ===== Hardware & Server ===== */
M('hw', 'Wie hoch ist eine Höheneinheit (1 HE) im 19-Zoll-Rack?',
  ['44,45 mm', '25,4 mm', '100 mm', '19 mm'], 0,
  '1 HE = 1,75 Zoll = 44,45 mm. Ein typischer Serverschrank hat 42 HE.');
M('hw', 'Wodurch unterscheidet sich ECC-Arbeitsspeicher von normalem RAM?',
  ['Er erkennt und korrigiert Ein-Bit-Fehler automatisch', 'Er ist immer schneller getaktet', 'Er benötigt keine Spannung', 'Er speichert Daten dauerhaft'], 0,
  'ECC (Error-Correcting Code) erhöht die Datenintegrität und ist für Server üblich.');
M('hw', 'Wofür dienen Management-Controller wie iLO, iDRAC oder IPMI auf Servern?',
  ['Fernverwaltung unabhängig vom Betriebssystem (Out-of-Band), z. B. Konsole, Power, Hardwarestatus', 'Verschlüsselung der Festplatten', 'Lastverteilung zwischen Servern', 'Datensicherung'], 0,
  'Der BMC hat eine eigene Netzwerkschnittstelle und funktioniert auch bei ausgeschaltetem oder abgestürztem OS. Er sollte in einem abgesicherten Management-VLAN liegen.');
M('hw', 'Was bedeutet „Hot-Swap“ bei Servern?',
  ['Komponenten wie Festplatten oder Netzteile können im laufenden Betrieb getauscht werden', 'Der Server wechselt automatisch den Standort', 'Zwei Server tauschen ihre IP-Adressen', 'Das BIOS wird im Betrieb aktualisiert'], 0,
  'Hot-Swap ist Voraussetzung für Wartung ohne Ausfallzeit, z. B. bei RAID-Laufwerken und redundanten Netzteilen.');
M('hw', 'Welcher USV-Typ bietet den besten Schutz, weil die Verbraucher dauerhaft über den Wechselrichter versorgt werden?',
  ['Online-USV (Doppelwandler)', 'Offline-USV (Standby)', 'Line-Interactive-USV', 'Überspannungsschutz-Steckdosenleiste'], 0,
  'Bei der Online-USV entsteht keine Umschaltzeit und die Ausgangsspannung ist stets stabil. Sie ist teurer und hat höhere Verluste.');
R('hw', 'Eine USV hat 1500 VA und einen Leistungsfaktor von 0,8. Wie viel Wirkleistung in Watt kann sie maximal liefern?', ['1200'], 'P = S × cos φ = 1500 VA × 0,8 = 1200 W.', { num: true, tol: 0, unit: 'Watt' });
R('hw', 'Ein Server nimmt dauerhaft 250 W auf und läuft 24 h an 365 Tagen. Wie hoch sind die Stromkosten pro Jahr bei 0,30 € je kWh (in Euro)?', ['657'], '0,25 kW × 8760 h = 2190 kWh; 2190 × 0,30 € = 657 €.', { num: true, tol: 1, unit: '€' });
R('hw', 'Wie viel kWh verbraucht ein Gerät mit 400 W Dauerlast an einem Tag (24 h)?', ['9.6', '9,6'], '0,4 kW × 24 h = 9,6 kWh.', { num: true, tol: 0.05, unit: 'kWh' });
Z('hw', 'Ordnen Sie die Schnittstelle bzw. Technik der Beschreibung zu.',
  [['SATA', 'Verbreitete Schnittstelle für Consumer-/Nearline-Laufwerke'], ['SAS', 'Enterprise-Schnittstelle, höhere Zuverlässigkeit, Dual-Port möglich'], ['NVMe', 'Anbindung per PCIe mit sehr niedriger Latenz und hoher Parallelität'], ['IPMI/BMC', 'Fernwartung außerhalb des Betriebssystems']],
  'SAS und NVMe sind typisch für Server. NVMe-SSDs sind per M.2, U.2 oder Add-in-Karte anschließbar.');
M('hw', 'Wie sollten Server im Rechenzentrum zur effizienten Kühlung aufgestellt werden?',
  ['In Kalt-/Warmgang-Anordnung, Luft von vorn nach hinten', 'Alle Server mit der Rückseite zur Kaltluft', 'Möglichst eng ohne Blindplatten', 'Offen im Raum verteilt'], 0,
  'Kaltgang vorn, Warmgang hinten; Blindblenden verhindern Kurzschlussströmung der Luft.');
M('hw', 'Wofür steht PXE-Boot?',
  ['Start eines Rechners über das Netzwerk, z. B. zur automatischen Installation', 'Booten von USB-Stick', 'Ein Windows-Update-Verfahren', 'Ein Verfahren zur Datenverschlüsselung'], 0,
  'Die Netzwerkkarte bezieht per DHCP/TFTP einen Bootloader und startet z. B. eine Imaging- oder Installationsumgebung.');
M('hw', 'Welche Funktion hat Secure Boot bei UEFI?',
  ['Es lässt nur signierte Bootloader und Treiber starten', 'Es verschlüsselt die Festplatte', 'Es sichert das BIOS-Passwort', 'Es beschleunigt den Start'], 0,
  'Secure Boot schützt vor Bootkits. Windows 11 setzt zusätzlich ein TPM 2.0 voraus.');
F('hw', 'Ein Unternehmen mit 40 Mitarbeitern benötigt einen neuen Dateiserver. Nennen Sie wichtige Kriterien für die Auswahl und Dimensionierung der Hardware und begründen Sie sie.',
  'Kapazität: Datenbestand plus Wachstum (z. B. 3 Jahre) und Reserve.\nPerformance: ausreichend CPU/RAM, SSD/NVMe für Zugriffszeiten, Netzwerkanbindung (mind. 1 Gbit/s, ggf. 10 Gbit/s).\nAusfallsicherheit: RAID, redundante Netzteile, USV, Hot-Swap-Laufwerke.\nWartung/Support: Herstellergarantie und Vor-Ort-Service (z. B. 4 h), Fernwartung (BMC).\nSonstiges: Bauform passend zum Rack, Energieeffizienz/Kosten, Lizenzen (Betriebssystem, CALs), Erweiterbarkeit.',
  [['Kapazität inkl. Wachstum', 2], ['Performance (CPU/RAM/SSD/Netz)', 2], ['Ausfallsicherheit (RAID, Netzteile, USV)', 2], ['Support/Garantie/Fernwartung', 1], ['Weitere Kriterien (Kosten, Lizenz, Bauform)', 1]]);

/* ===== Virtualisierung & Container ===== */
M('virt', 'Welche Aussage beschreibt einen Typ-1-Hypervisor (Bare-Metal)?',
  ['Er läuft direkt auf der Hardware, z. B. VMware ESXi, Hyper-V, Proxmox VE/KVM', 'Er läuft als normale Anwendung auf einem Desktop-Betriebssystem', 'Er ist nur für Container gedacht', 'Er ersetzt das BIOS'], 0,
  'Typ-1: direkt auf der Hardware, Einsatz im Rechenzentrum. Typ-2 (VirtualBox, VMware Workstation) läuft auf einem Wirtschaftsbetriebssystem.');
M('virt', 'Worin unterscheiden sich virtuelle Maschinen und Container grundlegend?',
  ['Container teilen sich den Kernel des Hosts, VMs bringen ein eigenes Betriebssystem mit', 'Container benötigen immer einen Hypervisor vom Typ 1', 'VMs sind leichter als Container', 'Container laufen nur unter Windows'], 0,
  'Container sind schlanker, starten schneller und nutzen weniger Ressourcen. VMs bieten stärkere Isolation und können unterschiedliche Betriebssysteme betreiben.');
M('virt', 'Warum ersetzt ein Snapshot einer VM kein Backup?',
  ['Er liegt auf demselben Speicher und hängt vom Basisdatenträger ab, bei Speicherausfall ist beides verloren', 'Snapshots sind immer verschlüsselt', 'Snapshots können nicht wiederhergestellt werden', 'Snapshots dauern zu lange'], 0,
  'Snapshots sind Zustandsmarker für kurzfristige Rückkehr (z. B. vor Updates). Lange Snapshot-Ketten kosten Performance und Speicher.');
M('virt', 'Wozu dient die Live-Migration (z. B. vMotion, Live Migration in Hyper-V)?',
  ['Eine laufende VM wird ohne Ausfall auf einen anderen Host verschoben', 'Die VM wird gesichert', 'Die VM wird in einen Container umgewandelt', 'Die VM wird gelöscht und neu erstellt'], 0,
  'Typisch bei Wartung eines Hosts. Voraussetzung ist meist gemeinsamer Speicher oder Storage-Migration und ein schnelles Netz.');
M('virt', 'Was bedeutet „Overcommitment“ bei der Virtualisierung?',
  ['Es werden den VMs insgesamt mehr virtuelle Ressourcen zugewiesen, als physisch vorhanden sind', 'Eine VM wird doppelt gesichert', 'Ein Host wird mit zwei Netzwerkkarten angebunden', 'Der Hypervisor läuft mit zu wenig Speicher'], 0,
  'Das spart Kosten, kann aber bei gleichzeitiger Last zu Engpässen führen (CPU-Wartezeit, Swapping, Ballooning).');
M('virt', 'Was ist der Unterschied zwischen Docker-Image und Docker-Container?',
  ['Das Image ist die unveränderliche Vorlage, der Container eine laufende Instanz davon', 'Beides ist dasselbe', 'Der Container ist die Vorlage, das Image die Instanz', 'Das Image enthält nur den Netzwerkteil'], 0,
  'Aus einem Image können beliebig viele Container gestartet werden. Daten, die bleiben sollen, gehören in Volumes.');
M('virt', 'Was bewirkt bei Docker der Parameter „-p 8080:80“?',
  ['Port 8080 des Hosts wird auf Port 80 im Container weitergeleitet', 'Port 80 des Hosts wird auf 8080 im Container abgebildet', 'Der Container nutzt zwei Ports gleichzeitig', 'Der Container wird 80 Sekunden verzögert gestartet'], 0,
  'Format: -p HOSTPORT:CONTAINERPORT. Der Dienst im Container ist dann über http://Host:8080 erreichbar.');
M('virt', 'Wofür wird Kubernetes eingesetzt?',
  ['Zur Orchestrierung von Containern: Verteilen, Skalieren, Selbstheilung', 'Zur Erstellung von Backups', 'Zur Verwaltung von Windows-Domänen', 'Zur Überwachung von Switchen'], 0,
  'Kubernetes steuert, auf welchen Knoten Pods laufen, startet ausgefallene Container neu und skaliert nach Last.');
M('virt', 'Welche Voraussetzung ist für einen HA-Cluster mit automatischem Neustart der VMs auf einem anderen Host üblicherweise nötig?',
  ['Gemeinsamer Speicher (Shared Storage) oder replizierter Speicher und mindestens zwei Hosts', 'Je ein eigener Switch pro VM', 'Dasselbe Betriebssystem in allen VMs', 'Ein Hypervisor vom Typ 2'], 0,
  'Fällt ein Host aus, starten die VMs auf den verbleibenden Hosts neu. Dafür muss deren Datenträger erreichbar sein (z. B. SAN, vSAN, Ceph).');
M('virt', 'Was bedeutet Thin Provisioning bei virtuellen Datenträgern?',
  ['Speicher wird erst bei tatsächlichem Bedarf belegt statt sofort in voller Größe', 'Der Datenträger ist verschlüsselt', 'Der Datenträger ist nur lesbar', 'Der Datenträger liegt im RAM'], 0,
  'Spart Speicher, erfordert aber Überwachung, damit der Pool nicht unerwartet volllaufen kann.');
Z('virt', 'Ordnen Sie den Begriff der Beschreibung zu.',
  [['Host', 'Physischer Server, auf dem VMs laufen'], ['Gast', 'Virtuelle Maschine mit eigenem Betriebssystem'], ['Template', 'Vorlage zum schnellen Klonen standardisierter VMs'], ['vSwitch / Bridge', 'Virtueller Switch, der VMs mit dem Netz verbindet']],
  'Templates beschleunigen die Bereitstellung. Der virtuelle Switch kann VLANs unterstützen.');
R('virt', 'Ein Cluster besteht aus 4 Hosts mit je 128 GB RAM. Ein Host fällt aus. Wie viel RAM (in GB) steht den übrigen Hosts insgesamt noch zur Verfügung?', ['384'], '3 verbleibende Hosts × 128 GB = 384 GB. Die VMs sollten bei der Planung auch in diesem Fall (N+1) noch hineinpassen.', { num: true, tol: 0, unit: 'GB' });
F('virt', 'Nennen Sie je zwei Vorteile und zwei Risiken bzw. Nachteile der Servervirtualisierung.',
  'Vorteile: bessere Hardwareauslastung und geringere Kosten (weniger Server, Strom, Platz); schnelle Bereitstellung per Template/Klon; Snapshots, Live-Migration, einfachere Wartung und Hochverfügbarkeit.\nRisiken: Der Host ist ein Single Point of Failure, wenn er nicht redundant ist; Überbuchung der Ressourcen führt zu Leistungseinbrüchen; zusätzliche Angriffsfläche (Hypervisor); höhere Komplexität/Know-how nötig; Lizenzkosten.',
  [['Zwei Vorteile genannt', 2], ['Zwei Risiken/Nachteile genannt', 2], ['Kurze Begründung bzw. Beispiel', 1]]);

/* ===== Windows Server & Active Directory ===== */
M('win', 'Wozu dient Active Directory Domain Services (AD DS)?',
  ['Zentrale Verwaltung von Benutzern, Computern und Gruppen und deren Authentifizierung in einer Domäne', 'Verteilung von IP-Adressen', 'Webserver-Hosting', 'Verwaltung von Backups'], 0,
  'AD ist der Verzeichnisdienst von Microsoft. Domänencontroller authentifizieren per Kerberos und verteilen Gruppenrichtlinien.');
M('win', 'In welcher Reihenfolge werden Gruppenrichtlinien (GPO) angewendet?',
  ['Lokal → Standort → Domäne → OU (LSDOU)', 'OU → Domäne → Standort → Lokal', 'Domäne → Lokal → OU → Standort', 'Zufällig, abhängig vom Alter der GPO'], 0,
  'Später angewendete Richtlinien überschreiben frühere (die näheste OU gewinnt). Erzwingen („Enforced“) und Vererbung blockieren verändern das.');
M('win', 'Was beschreibt die AGDLP-Regel?',
  ['Accounts kommen in Globale Gruppen, diese in Domänenlokale Gruppen, die erhalten die Permissions', 'Accounts erhalten direkt Berechtigungen auf Ordner', 'Admin-Gruppen verwalten Domänen-Lizenzen', 'Alle Gruppen werden global bereitgestellt'], 0,
  'AGDLP strukturiert Berechtigungen: Account → Global Group (nach Rolle) → Domain Local Group (nach Ressource) → Permission.');
M('win', 'Ein Benutzer hat auf einer Freigabe „Lesen“ und im NTFS „Vollzugriff“. Welche effektive Berechtigung erhält er über das Netzwerk?',
  ['Lesen – die restriktivere Berechtigung gilt', 'Vollzugriff', 'Ändern', 'Keine'], 0,
  'Bei Zugriff über das Netz werden Freigabe- und NTFS-Berechtigungen kombiniert, wirksam ist das jeweils Restriktivere. Lokal gelten nur die NTFS-Rechte.');
M('win', 'Welche Aufgabe hat WSUS (Windows Server Update Services)?',
  ['Zentrale Genehmigung und Verteilung von Microsoft-Updates im Unternehmen', 'Verwaltung von Benutzerkonten', 'Namensauflösung', 'Sicherung der Domänencontroller'], 0,
  'WSUS spart Internet-Bandbreite und erlaubt, Updates erst nach Tests freizugeben. Clients werden per GPO angebunden.');
M('win', 'Wofür wird ein Read-Only-Domänencontroller (RODC) eingesetzt?',
  ['Für Niederlassungen mit geringer physischer Sicherheit; er enthält keine schreibbare Kopie der Datenbank', 'Als Backup-Server', 'Als Fileserver', 'Als DHCP-Server'], 0,
  'Passwörter werden nur für zugelassene Konten gecacht. Änderungen werden an einen schreibbaren DC weitergeleitet.');
M('win', 'Welcher DNS-Eintragstyp hilft Clients, Domänencontroller im Netz zu finden?',
  ['SRV-Records', 'MX-Records', 'PTR-Records', 'TXT-Records'], 0,
  'AD registriert Dienste (LDAP, Kerberos) als SRV-Records. Daher funktioniert eine Domäne ohne korrekt konfiguriertes DNS nicht.');
X('win', 'Welche Rollen bzw. Dienste können unter Windows Server installiert werden? (2 Antworten)',
  ['DHCP-Server', 'Hyper-V', 'Apache Tomcat als Serverrolle', 'Ansible als Serverrolle'], [0, 1],
  'DHCP und Hyper-V sind Windows-Server-Rollen. Tomcat und Ansible sind zusätzlich installierbare Fremdsoftware.');
M('win', 'Mit welchem Befehl erzwingt man auf einem Client die sofortige Anwendung der Gruppenrichtlinien?',
  ['gpupdate /force', 'ipconfig /renew', 'sfc /scannow', 'net use /refresh'], 0,
  'gpresult /r zeigt, welche GPOs tatsächlich angewendet wurden (Fehlersuche).');
Z('win', 'Ordnen Sie das Werkzeug bzw. den Befehl der Aufgabe zu.',
  [['gpresult /r', 'Resultierende Gruppenrichtlinien anzeigen'], ['ipconfig /flushdns', 'DNS-Client-Cache leeren'], ['sfc /scannow', 'Systemdateien auf Beschädigung prüfen'], ['net use', 'Netzlaufwerke verbinden/anzeigen'], ['eventvwr', 'Ereignisanzeige öffnen']],
  'Diese Befehle gehören zum Standardwerkzeug bei der Fehlersuche auf Windows-Clients.');
Z('win', 'Ordnen Sie die FSMO-Rolle ihrer Aufgabe zu.',
  [['PDC-Emulator', 'Zeitsynchronisation, Passwortänderungen, Kontosperrungen'], ['RID-Master', 'Vergibt RID-Pools für neue Objekte (SIDs)'], ['Schemamaster', 'Änderungen am AD-Schema'], ['Domänennamenmaster', 'Hinzufügen und Entfernen von Domänen in der Gesamtstruktur'], ['Infrastrukturmaster', 'Aktualisiert Verweise auf Objekte anderer Domänen']],
  'Es gibt fünf FSMO-Rollen: zwei forestweit (Schema, Domänennamen) und drei pro Domäne (PDC, RID, Infrastruktur).');
M('win', 'Warum sollte man bei Windows Server nach Möglichkeit die Installationsoption „Server Core“ wählen?',
  ['Geringere Angriffsfläche und weniger Updates, da keine grafische Oberfläche installiert ist', 'Sie ist schneller beim Booten, bietet aber weniger Rollen', 'Sie ist nur für Testumgebungen gedacht', 'Sie ist kostenlos'], 0,
  'Server Core wird per PowerShell oder Remote-Tools (Windows Admin Center, RSAT) verwaltet.');
M('win', 'Welches Lizenzprinzip ist bei Windows Server für den Zugriff von Benutzern oder Geräten zusätzlich zu beachten?',
  ['Client Access Licenses (CALs)', 'Keine, die Serverlizenz genügt', 'Nur Lizenzen pro CPU-Kern', 'Jährliche Domänengebühr'], 0,
  'Neben der Serverlizenz (je Kern) braucht man CALs (User oder Device) für den Zugriff. Für Remote Desktop zusätzlich RDS-CALs.');
M('win', 'Was ist der Vorteil von LAPS (Local Administrator Password Solution)?',
  ['Das lokale Administratorpasswort wird pro Rechner automatisch zufällig gesetzt und zentral gespeichert', 'Es ersetzt Active Directory', 'Es verteilt Software', 'Es verschlüsselt Festplatten'], 0,
  'Dadurch entfällt ein identisches lokales Admin-Passwort auf allen Rechnern, das bei einer Kompromittierung Lateral Movement ermöglichen würde.');
F('win', 'In einer Firma mit 120 Mitarbeitern in den Abteilungen Verwaltung, Vertrieb und IT soll ein Active-Directory-Konzept entstehen. Beschreiben Sie Struktur, Berechtigungsvergabe und den sinnvollen Einsatz von Gruppenrichtlinien.',
  'Struktur: Eine Domäne, OUs je Standort/Abteilung (z. B. Verwaltung, Vertrieb, IT) mit Unter-OUs für Benutzer, Computer, Gruppen und Server.\nBerechtigungen: Nach AGDLP – Benutzer in Abteilungsgruppen (global), diese in domänenlokalen Ressourcengruppen (z. B. FS_Vertrieb_RW). Keine Rechte an einzelne Benutzer.\nGPOs: Passwort-/Sperrrichtlinien auf Domänenebene, Laufwerkszuordnung/Drucker pro Abteilung, Sicherheitsbaselines für Server, Windows-Update (WSUS), Sperrbildschirm/Zeitüberschreitung.\nBetrieb: Mindestens zwei Domänencontroller, regelmäßig sichern, Admin-Konten trennen, Delegation für den Helpdesk.',
  [['OU-Struktur sinnvoll', 2], ['Berechtigungen über Gruppen (AGDLP)', 2], ['Zwei geeignete GPO-Beispiele', 2], ['Redundanz/mind. zwei DCs oder Backup', 1], ['Trennung administrativer Konten/Delegation', 1]]);

/* ===== Linux ===== */
Z('lin', 'Ordnen Sie den Linux-Befehl seiner Aufgabe zu.',
  [['chmod', 'Dateirechte ändern'], ['chown', 'Besitzer einer Datei ändern'], ['grep', 'Text in Dateien suchen'], ['df -h', 'Freien Speicherplatz der Dateisysteme anzeigen'], ['systemctl', 'Dienste verwalten (systemd)'], ['ps aux', 'Laufende Prozesse anzeigen']],
  'chmod/chown steuern Rechte und Besitzer, grep sucht Muster, df zeigt Dateisysteme, systemctl verwaltet Dienste und ps listet Prozesse.');
M('lin', 'Welche Rechte hat eine Datei mit dem Rechtecode 754?',
  ['Besitzer: rwx, Gruppe: r-x, andere: r--', 'Besitzer: rwx, Gruppe: rwx, andere: r--', 'Besitzer: rw-, Gruppe: r-x, andere: r--', 'Besitzer: r-x, Gruppe: rwx, andere: r--'], 0,
  'r = 4, w = 2, x = 1. 7 = rwx, 5 = r-x, 4 = r--.');
M('lin', 'Welcher Befehl macht eine Datei skript.sh für den Besitzer ausführbar, ohne weitere Rechte zu ändern?',
  ['chmod u+x skript.sh', 'chmod 000 skript.sh', 'chown +x skript.sh', 'chmod a-r skript.sh'], 0,
  'u = user (Besitzer), g = group, o = others, a = alle. +x fügt das Ausführungsrecht hinzu.');
M('lin', 'In welchem Verzeichnis liegen unter Linux typischerweise die Konfigurationsdateien des Systems?',
  ['/etc', '/var/log', '/home', '/tmp'], 0,
  '/etc enthält Konfigurationen, /var/log Logs, /home die Benutzerverzeichnisse, /tmp temporäre Dateien.');
M('lin', 'Was bewirkt der Befehl „systemctl enable nginx“?',
  ['Der Dienst wird beim Systemstart automatisch gestartet', 'Der Dienst wird sofort gestoppt', 'Der Dienst wird deinstalliert', 'Der Dienst wird nur einmal neu gestartet'], 0,
  'enable = Autostart. start startet den Dienst sofort, status zeigt den Zustand. Beides lässt sich mit „enable --now“ kombinieren.');
M('lin', 'Welcher Cron-Eintrag führt ein Skript täglich um 02:30 Uhr aus?',
  ['30 2 * * * /pfad/skript.sh', '2 30 * * * /pfad/skript.sh', '* * 2 30 * /pfad/skript.sh', '30 2 1 * * /pfad/skript.sh'], 0,
  'Reihenfolge: Minute Stunde Tag-des-Monats Monat Wochentag. „30 2 * * *“ = 2:30 Uhr täglich.');
M('lin', 'Welcher Befehl installiert unter Debian/Ubuntu das Paket „nginx“?',
  ['sudo apt install nginx', 'sudo dnf install nginx', 'sudo rpm -e nginx', 'sudo pacman -S nginx'], 0,
  'Debian/Ubuntu nutzen apt, RHEL/Fedora dnf/yum, Arch pacman.');
M('lin', 'Wo werden öffentliche Schlüssel für die SSH-Anmeldung per Public Key auf dem Zielserver abgelegt?',
  ['~/.ssh/authorized_keys', '/etc/passwd', '/var/log/auth.log', '~/.ssh/id_rsa (privat)'], 0,
  'Der private Schlüssel bleibt auf dem Client (geschützt mit Passphrase). Auf dem Server steht nur der öffentliche Schlüssel.');
M('lin', 'Was bewirkt der Operator „>>“ in der Shell, z. B. „echo test >> datei.txt“?',
  ['Die Ausgabe wird an die Datei angehängt', 'Die Datei wird überschrieben', 'Die Ausgabe wird als Eingabe eines anderen Programms genutzt', 'Die Datei wird gelöscht'], 0,
  '> überschreibt, >> hängt an, | (Pipe) leitet die Ausgabe an den nächsten Befehl weiter.');
M('lin', 'Wie lautet ein sinnvoller Befehl, um sich die Logeinträge eines systemd-Dienstes anzusehen?',
  ['journalctl -u dienstname', 'cat /etc/hosts', 'systemctl reboot', 'ls /var/spool'], 0,
  'journalctl liest das systemd-Journal. Mit -f folgt man laufend neuen Einträgen, -u filtert nach Dienst.');
Z('lin', 'Ordnen Sie die LVM-Begriffe zu.',
  [['PV (Physical Volume)', 'Physischer Datenträger bzw. Partition für LVM'], ['VG (Volume Group)', 'Pool aus einem oder mehreren PVs'], ['LV (Logical Volume)', 'Aus der VG herausgeschnittenes „Laufwerk“ mit Dateisystem']],
  'Mit LVM lassen sich Volumes im Betrieb vergrößern. Ablauf: pvcreate → vgcreate → lvcreate → mkfs → mount.');
M('lin', 'Welchen Zweck hat sudo?',
  ['Einzelne Befehle mit erhöhten Rechten ausführen, ohne dauerhaft als root zu arbeiten', 'Neue Benutzer löschen', 'Pakete kompilieren', 'Das Passwort von root ändern'], 0,
  'sudo erlaubt feingranulare Rechte (Datei /etc/sudoers) und protokolliert die Nutzung.');
M('lin', 'Welcher Befehl beendet einen hängenden Prozess mit der Prozess-ID 4711 „hart“ (nicht abfangbar)?',
  ['kill -9 4711', 'kill -15 4711', 'ps 4711', 'stop 4711'], 0,
  'SIGTERM (15) bittet den Prozess zum Beenden, SIGKILL (9) beendet ihn sofort. Erst die höfliche Variante versuchen.');
M('lin', 'Mit welchem Befehl zeigt man unter Linux offene Ports und die zugehörigen Prozesse an?',
  ['ss -tulpn', 'ls -l /dev', 'mount -a', 'who'], 0,
  'ss ersetzt netstat. -t TCP, -u UDP, -l lauschend, -p Prozess, -n numerisch.');
M('lin', 'Wie kann man eine Partition dauerhaft beim Booten einhängen?',
  ['Eintrag in /etc/fstab', 'Eintrag in /etc/hosts', 'Befehl „mount“ ohne Parameter', 'Datei in /tmp anlegen'], 0,
  'In der fstab stehen Gerät (besser UUID), Mountpunkt, Dateisystem, Optionen, dump und fsck-Reihenfolge.');
F('lin', 'Auf einem frisch installierten Ubuntu-Server soll der Webserver nginx installiert, gestartet und beim Systemstart aktiviert werden. Außerdem soll die Firewall (ufw) Port 80 und 443 sowie SSH erlauben. Nennen Sie die Befehle in der richtigen Reihenfolge.',
  'sudo apt update\nsudo apt install nginx\nsudo systemctl enable --now nginx\nsudo ufw allow OpenSSH\nsudo ufw allow 80/tcp\nsudo ufw allow 443/tcp\nsudo ufw enable\nsudo ufw status\nPrüfung: systemctl status nginx, curl http://localhost',
  [['Paketquellen aktualisieren und nginx installieren', 2], ['Dienst starten und aktivieren (systemctl enable --now)', 2], ['Firewall-Regeln für 80/443', 2], ['SSH vor dem Aktivieren der Firewall erlauben', 2], ['Kontrolle (status/curl)', 1]]);
R('lin', 'Welcher Befehl (inkl. Option) zeigt den freien Speicherplatz aller Dateisysteme in menschenlesbarer Form an?', ['df -h'], 'df zeigt Dateisysteme, -h gibt Größen als MB/GB aus. du -sh ermittelt die Größe eines Verzeichnisses.');

/* ===== Storage & RAID ===== */
M('stor', 'Welche Eigenschaft hat RAID 0?',
  ['Striping ohne Redundanz: höhere Geschwindigkeit, aber Totalverlust bei Ausfall einer Platte', 'Spiegelung zweier Platten', 'Parität auf einer festen Platte', 'Ausfallsicherheit für zwei Platten'], 0,
  'RAID 0 verteilt Daten blockweise auf mehrere Platten und hat keinerlei Schutz.');
M('stor', 'Welche Mindestanzahl an Festplatten benötigt ein RAID 5?',
  ['3', '2', '4', '5'], 0,
  'RAID 5 nutzt verteilte Parität und übersteht den Ausfall einer Platte. Nutzkapazität = (n − 1) × Plattengröße.');
M('stor', 'Wie viele Plattenausfälle verkraftet ein RAID 6?',
  ['Zwei', 'Eine', 'Keine', 'Drei'], 0,
  'RAID 6 speichert doppelte Parität, benötigt mindestens 4 Platten und eignet sich für große Arrays mit langen Rebuild-Zeiten.');
M('stor', 'Welche Mindestanzahl an Platten braucht ein RAID 10?',
  ['4', '2', '3', '6'], 0,
  'RAID 10 ist ein Stripe über gespiegelte Paare: schnell und sicher, Nutzkapazität 50 %.');
R('stor', 'Ein RAID 5 besteht aus 4 Festplatten zu je 2 TB. Wie viel TB Nutzkapazität stehen zur Verfügung?', ['6'], '(n − 1) × 2 TB = 3 × 2 TB = 6 TB.', { num: true, tol: 0, unit: 'TB' });
R('stor', 'Ein RAID 6 besteht aus 6 Festplatten zu je 4 TB. Wie viel TB Nutzkapazität stehen zur Verfügung?', ['16'], '(n − 2) × 4 TB = 4 × 4 TB = 16 TB.', { num: true, tol: 0, unit: 'TB' });
R('stor', 'Ein RAID 10 besteht aus 6 Festplatten zu je 1 TB. Wie viel TB Nutzkapazität stehen zur Verfügung?', ['3'], 'Die Hälfte der Brutto-Kapazität: 6 TB / 2 = 3 TB.', { num: true, tol: 0, unit: 'TB' });
R('stor', 'Zwei Festplatten zu je 4 TB werden als RAID 1 betrieben. Wie viel TB Nutzkapazität stehen zur Verfügung?', ['4'], 'Bei Spiegelung entspricht die Nutzkapazität einer Platte.', { num: true, tol: 0, unit: 'TB' });
M('stor', 'Warum ist RAID kein Ersatz für eine Datensicherung?',
  ['RAID schützt nur vor Plattenausfall, nicht vor Löschen, Verschlüsselungstrojanern, Brand oder Controllerfehlern', 'RAID ist zu langsam für Backups', 'RAID sichert nur Programme', 'RAID speichert Daten nur kurzzeitig'], 0,
  'Versehentlich gelöschte oder verschlüsselte Daten sind auf allen gespiegelten Platten gleichzeitig weg.');
M('stor', 'Was ist ein Hot-Spare in einem RAID-System?',
  ['Eine bereitstehende Ersatzplatte, die bei Ausfall automatisch den Rebuild startet', 'Ein zusätzlicher Controller', 'Ein heißes Backup auf Band', 'Eine Platte für Logs'], 0,
  'Das verkürzt die Zeit mit reduzierter Redundanz, bis eine defekte Platte ersetzt ist.');
M('stor', 'Worin liegt der grundlegende Unterschied zwischen NAS und SAN?',
  ['NAS stellt Dateien über das Netzwerk bereit (SMB/NFS), ein SAN stellt Blockspeicher bereit (iSCSI/Fibre Channel)', 'NAS ist immer schneller', 'SAN arbeitet nur mit Kupfer', 'NAS ist nur für Backup'], 0,
  'NAS: Dateisystem liegt im Gerät. SAN: Der Server sieht die LUN als lokale Platte und formatiert sie selbst, z. B. für VM-Datenspeicher.');
Z('stor', 'Ordnen Sie Protokoll und Speicherart zu.',
  [['SMB / NFS', 'Dateiebene (NAS)'], ['iSCSI', 'Blockebene über IP-Netz (SAN)'], ['Fibre Channel', 'Blockebene über dediziertes Speichernetz'], ['S3 / Objektspeicher', 'Objekte mit Metadaten über HTTP-API']],
  'iSCSI transportiert SCSI-Befehle über Ethernet/IP und ist kostengünstiger als Fibre Channel.');
Z('stor', 'Ordnen Sie das Dateisystem seinem typischen Einsatz zu.',
  [['NTFS', 'Windows-Systemlaufwerke und Dateiserver'], ['ext4', 'Standard-Dateisystem vieler Linux-Distributionen'], ['ZFS', 'Dateisystem mit Prüfsummen, Snapshots und integriertem RAID'], ['exFAT / FAT32', 'Austausch mit Wechselmedien und Kameras']],
  'FAT32 begrenzt Dateien auf 4 GiB. exFAT hebt diese Grenze auf.');
M('stor', 'Welcher Vorteil ergibt sich beim Einsatz von SSDs gegenüber HDDs?',
  ['Deutlich geringere Zugriffszeiten und höhere IOPS', 'Höhere Kapazität pro Euro', 'Unbegrenzte Schreibzyklen', 'Immun gegen Datenverlust'], 0,
  'SSDs haben keine mechanischen Teile, aber begrenzte Schreibzyklen. HDDs bieten meist mehr Kapazität pro Euro.');
M('stor', 'Welche Funktion hat die Deduplizierung?',
  ['Sie speichert identische Datenblöcke nur einmal', 'Sie komprimiert nur Bilder', 'Sie verschlüsselt Backups', 'Sie verteilt Daten auf mehrere Standorte'], 0,
  'Vor allem bei Backups und VM-Images sparen sich dadurch große Mengen Speicher.');
M('stor', 'Warum ist RAID 5 bei sehr großen Festplatten (viele TB) zunehmend riskant?',
  ['Der lange Rebuild erhöht das Risiko eines zweiten Ausfalls oder Lesefehlers, wodurch alle Daten verloren gehen können', 'Es unterstützt keine großen Platten', 'Die Parität wird nicht mehr berechnet', 'Der Controller schaltet sich ab'], 0,
  'Deshalb setzt man bei großen Arrays eher auf RAID 6 oder RAID 10.');
F('stor', 'Für einen Dateiserver mit 8 TB Nutzdaten (Wachstum 20 % pro Jahr) soll ein Speicherkonzept erstellt werden. Wählen Sie ein RAID-Level, begründen Sie es und nennen Sie weitere Maßnahmen (Dimensionierung, Sicherung, Überwachung).',
  'Dimensionierung: 8 TB × 1,2³ ≈ 13,8 TB nach drei Jahren, plus Reserve ≈ 16 TB netto.\nRAID: RAID 6 oder RAID 10 wegen hoher Ausfallsicherheit und langer Rebuild-Zeiten großer Platten; RAID 6 kapazitätseffizienter, RAID 10 schneller bei Schreiblast.\nZusatz: Hot-Spare, Überwachung der SMART-Werte, Kontrolle freier Kapazität (Schwellwerte), Quotas.\nSicherung: RAID ersetzt kein Backup – tägliche Datensicherung nach 3-2-1-Regel mit getrennter Aufbewahrung.',
  [['Kapazität mit Wachstum berechnet/begründet', 2], ['RAID-Level sinnvoll gewählt und begründet', 2], ['Hot-Spare/Monitoring genannt', 1], ['Hinweis: RAID ist kein Backup + Sicherungskonzept', 2]]);
