/* Fragen WiSo Teil 1: Ausbildung, Arbeitsvertrag & Kündigung, Arbeitszeit & Arbeitsschutz, Mitbestimmung & Tarif */

/* ===== Ausbildung & BBiG ===== */
M('ausb', 'Was ist die gesetzliche Grundlage für die betriebliche Berufsausbildung in Deutschland?',
  ['Das Berufsbildungsgesetz (BBiG)', 'Das Bürgerliche Gesetzbuch (BGB) allein', 'Das Handelsgesetzbuch (HGB)', 'Das Kündigungsschutzgesetz (KSchG)'], 0,
  'Das BBiG regelt Ausbildungsvertrag, Rechte und Pflichten, Probezeit, Prüfungen und Zuständigkeiten. Für Jugendliche gilt zusätzlich das Jugendarbeitsschutzgesetz.');
M('ausb', 'Was versteht man unter dem „dualen System“ der Berufsausbildung?',
  ['Ausbildung an zwei Lernorten: im Betrieb (Praxis) und in der Berufsschule (Theorie)', 'Zwei Ausbildungsberufe gleichzeitig', 'Ausbildung zu zweit', 'Ausbildung mit zwei Prüfungen im selben Jahr'], 0,
  'Der Betrieb vermittelt Fertigkeiten nach Ausbildungsrahmenplan, die Berufsschule berufsbezogene und allgemeine Inhalte nach Lehrplan.');
M('ausb', 'Wie lange kann die Probezeit im Berufsausbildungsverhältnis dauern?',
  ['Mindestens 1 Monat, höchstens 4 Monate', 'Mindestens 2 Wochen, höchstens 6 Monate', 'Genau 3 Monate', 'Mindestens 6 Monate'], 0,
  '§ 20 BBiG. Während der Probezeit kann das Ausbildungsverhältnis von beiden Seiten jederzeit ohne Frist und ohne Angabe von Gründen gekündigt werden.');
M('ausb', 'Unter welchen Voraussetzungen kann ein Azubi nach der Probezeit kündigen?',
  ['Mit einer Frist von vier Wochen, wenn er die Ausbildung aufgeben oder einen anderen Beruf erlernen will', 'Jederzeit ohne Frist', 'Gar nicht', 'Nur mit Zustimmung der Berufsschule'], 0,
  'Aus wichtigem Grund ist die Kündigung ohne Frist möglich. Der Ausbildende kann nach der Probezeit nur aus wichtigem Grund kündigen (§ 22 BBiG).');
M('ausb', 'Welche Stelle ist für die Überwachung der Berufsausbildung, das Verzeichnis der Berufsausbildungsverhältnisse und die Abschlussprüfung zuständig?',
  ['Die zuständige Stelle, z. B. die IHK', 'Das Arbeitsamt', 'Die Berufsschule', 'Die Berufsgenossenschaft'], 0,
  'Die IHK führt das Verzeichnis, berät Ausbildende und Auszubildende und nimmt die Prüfungen ab. Handwerksberufe liegen bei der Handwerkskammer.');
X('ausb', 'Welche Pflichten haben Auszubildende laut BBiG? (2 Antworten)',
  ['Sie müssen sich bemühen, die Ausbildungsziele zu erreichen (Lernpflicht)', 'Sie müssen einen Ausbildungsnachweis (Berichtsheft) führen', 'Sie müssen das Ausbildungsmaterial selbst bezahlen', 'Sie dürfen Betriebsgeheimnisse weitergeben'], [0, 1],
  'Weitere Pflichten: Weisungen befolgen, Betriebsordnung beachten, Berufsschule und Prüfungen besuchen, Schweigepflicht, pfleglicher Umgang mit Einrichtungen.');
X('ausb', 'Welche Pflichten hat der Ausbildende? (2 Antworten)',
  ['Ausbildungsmittel kostenlos zur Verfügung stellen', 'Zum Berufsschulbesuch und zu Prüfungen freistellen', 'Dem Auszubildenden Überstunden ohne Ausgleich anordnen', 'Auszubildende nur Ausbildungsfremdes erledigen lassen'], [0, 1],
  'Weitere Pflichten: Ausbildungsziel vermitteln, Ausbilder bestellen, Auszubildende charakterlich fördern, angemessene Vergütung zahlen, Zeugnis ausstellen. Aufgaben müssen dem Ausbildungszweck dienen.');
M('ausb', 'Welche Angabe muss die Niederschrift des Berufsausbildungsvertrags nach § 11 BBiG u. a. enthalten?',
  ['Beginn und Dauer der Ausbildung sowie Dauer der Probezeit', 'Das Alter des Geschäftsführers', 'Die Telefonnummer des Betriebsrats', 'Den Dienstwagen des Ausbilders'], 0,
  'Pflichtangaben u. a.: Art, sachliche und zeitliche Gliederung, Ausbildungsstätte, tägliche Ausbildungszeit, Vergütung, Urlaub, Kündigungsvoraussetzungen, Hinweise auf Tarifverträge.');
M('ausb', 'Wann muss der Ausbildungsvertrag der zuständigen Stelle zur Eintragung vorgelegt werden?',
  ['Unverzüglich nach Vertragsabschluss', 'Nach der Abschlussprüfung', 'Erst nach der Probezeit', 'Gar nicht, sie erfährt es beim Prüfungsantrag'], 0,
  'Der Ausbildende beantragt die Eintragung in das Verzeichnis der Berufsausbildungsverhältnisse. Das ist Voraussetzung für die Prüfungszulassung.');
M('ausb', 'Wozu dient der Ausbildungsnachweis (Berichtsheft)?',
  ['Er dokumentiert den Ausbildungsverlauf und ist Voraussetzung für die Zulassung zur Abschlussprüfung', 'Er ersetzt das Arbeitszeugnis', 'Er ist Grundlage der Gehaltsabrechnung', 'Er wird nur auf Wunsch geführt'], 0,
  'Der Ausbildende muss das Führen ermöglichen (während der Ausbildungszeit) und regelmäßig durchsehen.');
M('ausb', 'Wie viel Prozent des Gesamtergebnisses macht Teil 1 der gestreckten Abschlussprüfung (Einrichten eines IT-gestützten Arbeitsplatzes) bei den IT-Berufen aus?',
  ['20 %', '10 %', '50 %', '40 %'], 0,
  'Teil 1 zählt 20 %. Teil 2 mit Projekt (50 %) und den drei schriftlichen Bereichen (je 10 %) bildet die restlichen 80 %.');
M('ausb', 'Wie oft kann eine nicht bestandene Abschlussprüfung wiederholt werden?',
  ['Zweimal', 'Gar nicht', 'Beliebig oft', 'Einmal'], 0,
  '§ 37 BBiG. Das Ausbildungsverhältnis verlängert sich auf Verlangen bis zur nächsten Wiederholungsprüfung, höchstens um ein Jahr.');
M('ausb', 'Aus welchen Gruppen setzt sich der Prüfungsausschuss der IHK zusammen?',
  ['Arbeitgebervertreter, Arbeitnehmervertreter und Lehrkräfte der Berufsschule', 'Nur Arbeitgebervertreter', 'Nur Lehrkräfte', 'Betriebsrat und Geschäftsführung'], 0,
  'Der Ausschuss besteht aus mindestens drei Mitgliedern; Arbeitgeber und Arbeitnehmer sind in gleicher Zahl vertreten.');
M('ausb', 'Welchen Anspruch hat ein Azubi am Ende der Ausbildung auf ein Zeugnis?',
  ['Auf Verlangen auf ein qualifiziertes Zeugnis mit Angaben zu Führung und Leistung', 'Nur auf ein einfaches Zeugnis, auch auf Wunsch', 'Nur bei Übernahme in ein Arbeitsverhältnis', 'Kein Anspruch'], 0,
  'Ein einfaches Zeugnis enthält Art, Dauer, Ziel der Ausbildung und erworbene Fertigkeiten. Das qualifizierte Zeugnis bewertet zusätzlich Führung und Leistung.');
M('ausb', 'Für wen gilt das Jugendarbeitsschutzgesetz?',
  ['Für Beschäftigte unter 18 Jahren', 'Für alle Beschäftigten', 'Nur für Praktikanten', 'Nur für Beschäftigte unter 14 Jahren'], 0,
  'Für unter 18-Jährige gelten u. a. Höchstarbeitszeiten (8 Stunden täglich, 40 Stunden pro Woche), Pausenregeln, ein besonderer Urlaubsanspruch und ärztliche Untersuchungen.');
Z('ausb', 'Ordnen Sie den Begriff der Beschreibung zu.',
  [['Ausbildungsrahmenplan', 'Sachliche und zeitliche Gliederung der betrieblichen Ausbildung'], ['Rahmenlehrplan', 'Vorgaben für den Unterricht in der Berufsschule'], ['Ausbildungsordnung', 'Rechtsverordnung zum Beruf mit Berufsbild und Prüfungsanforderungen'], ['Ausbildungsnachweis', 'Berichtsheft zur Dokumentation der Ausbildung']],
  'Die Ausbildungsordnung für Fachinformatiker gilt seit 2020. Der betriebliche Ausbildungsplan wird aus dem Rahmenplan abgeleitet.');

/* ===== Arbeitsvertrag & Kündigung ===== */
M('arbvertrag', 'Wie kommt ein Arbeitsvertrag zustande?',
  ['Durch übereinstimmende Willenserklärungen von Arbeitgeber und Arbeitnehmer, auch mündlich', 'Nur schriftlich beim Notar', 'Nur durch Beschluss des Betriebsrats', 'Nur durch Eintragung ins Handelsregister'], 0,
  'Der Arbeitsvertrag ist formfrei. Nach dem Nachweisgesetz muss der Arbeitgeber die wesentlichen Vertragsbedingungen aber schriftlich festhalten und aushändigen.');
M('arbvertrag', 'Wie lange darf die Probezeit in einem unbefristeten Arbeitsverhältnis höchstens dauern, und welche Kündigungsfrist gilt dann?',
  ['Höchstens 6 Monate, Kündigungsfrist 2 Wochen', 'Höchstens 3 Monate, Kündigungsfrist 4 Wochen', 'Höchstens 12 Monate, keine Frist', 'Höchstens 1 Monat, Kündigungsfrist 1 Tag'], 0,
  '§ 622 Abs. 3 BGB: Während einer vereinbarten Probezeit von höchstens sechs Monaten gilt eine Frist von zwei Wochen.');
M('arbvertrag', 'Wie lautet die gesetzliche Grundkündigungsfrist nach § 622 BGB?',
  ['Vier Wochen zum Fünfzehnten oder zum Ende eines Kalendermonats', 'Eine Woche zum Wochenende', 'Drei Monate zum Quartalsende', 'Zwei Wochen zum Monatsanfang'], 0,
  'Für Kündigungen durch den Arbeitgeber verlängert sich die Frist mit der Betriebszugehörigkeit (z. B. 2 Jahre → 1 Monat zum Monatsende).');
M('arbvertrag', 'Wie muss eine Kündigung eines Arbeitsverhältnisses erfolgen, damit sie wirksam ist?',
  ['Schriftlich mit eigenhändiger Unterschrift (nicht per E-Mail)', 'Mündlich vor Zeugen', 'Per E-Mail genügt', 'Per WhatsApp-Nachricht'], 0,
  '§ 623 BGB verlangt die Schriftform. Elektronische Form ist ausgeschlossen. Wichtig ist der Zugang beim Empfänger.');
M('arbvertrag', 'Welche Bedingung muss erfüllt sein, damit das Kündigungsschutzgesetz (KSchG) in einem Betrieb gilt?',
  ['Das Arbeitsverhältnis besteht länger als 6 Monate und im Betrieb arbeiten in der Regel mehr als 10 Arbeitnehmer', 'Der Betrieb hat einen Betriebsrat', 'Der Arbeitnehmer ist über 50 Jahre alt', 'Der Betrieb hat mehr als 1000 Mitarbeiter'], 0,
  'Auszubildende werden bei der Zählung nicht mitgerechnet. In Kleinbetrieben gilt das KSchG nicht, trotzdem darf eine Kündigung nicht willkürlich oder diskriminierend sein.');
Z('arbvertrag', 'Ordnen Sie den Kündigungsgrund einem Beispiel zu.',
  [['Personenbedingt', 'Dauerhafte Arbeitsunfähigkeit aus gesundheitlichen Gründen'], ['Verhaltensbedingt', 'Wiederholtes unentschuldigtes Fehlen trotz Abmahnung'], ['Betriebsbedingt', 'Stilllegung einer Abteilung mit Sozialauswahl'], ['Außerordentlich (fristlos)', 'Diebstahl im Betrieb']],
  'Bei verhaltensbedingter Kündigung ist in der Regel vorher eine Abmahnung nötig. Betriebsbedingte Kündigungen verlangen eine Sozialauswahl (Alter, Betriebszugehörigkeit, Unterhaltspflichten, Schwerbehinderung).');
M('arbvertrag', 'Wie lange hat ein Arbeitnehmer Zeit, gegen eine Kündigung Klage beim Arbeitsgericht zu erheben (Kündigungsschutzklage)?',
  ['Drei Wochen ab Zugang der Kündigung', 'Vier Monate', 'Ein Jahr', 'Zwei Tage'], 0,
  '§ 4 KSchG. Nach Ablauf der Frist gilt die Kündigung in der Regel als wirksam, auch wenn sie fehlerhaft war.');
M('arbvertrag', 'Was gilt für die Anhörung des Betriebsrats vor einer Kündigung?',
  ['Der Betriebsrat muss vor jeder Kündigung angehört werden, sonst ist die Kündigung unwirksam', 'Er muss nur bei fristlosen Kündigungen angehört werden', 'Er wird nie beteiligt', 'Er muss nur nachträglich informiert werden'], 0,
  '§ 102 BetrVG. Der Betriebsrat kann Bedenken oder Widerspruch äußern, die Kündigung aber nicht verbieten.');
M('arbvertrag', 'Innerhalb welcher Frist muss eine fristlose Kündigung nach § 626 BGB ausgesprochen werden?',
  ['Innerhalb von zwei Wochen ab Kenntnis der Kündigungsgründe', 'Innerhalb von 24 Stunden', 'Innerhalb von sechs Monaten', 'Es gibt keine Frist'], 0,
  'Voraussetzung ist ein wichtiger Grund, der die Fortsetzung bis zum Ende der Kündigungsfrist unzumutbar macht.');
M('arbvertrag', 'Welche Voraussetzung muss eine Abmahnung grundsätzlich erfüllen?',
  ['Sie rügt das konkrete Fehlverhalten, fordert zur Änderung auf und droht arbeitsrechtliche Konsequenzen an', 'Sie ist nur mündlich möglich', 'Sie enthält bereits die Kündigung', 'Sie ist nur für Führungskräfte gedacht'], 0,
  'Rüge-, Warn- und Dokumentationsfunktion. Sie kommt in die Personalakte, nach angemessener Zeit kann Entfernung verlangt werden.');
M('arbvertrag', 'Welche Besonderheit gilt für die Befristung von Arbeitsverträgen ohne sachlichen Grund (TzBfG)?',
  ['Bis zu 2 Jahre, innerhalb dieser Zeit bis zu dreimal verlängerbar', 'Beliebig lange und unbegrenzt verlängerbar', 'Nur bis 6 Monate', 'Nur bei Auszubildenden erlaubt'], 0,
  'Eine sachgrundlose Befristung ist nur bei Neueinstellungen möglich. Bei Vorbeschäftigung im selben Betrieb ist sie in der Regel ausgeschlossen.');
M('arbvertrag', 'Wie viel gesetzlichen Mindesturlaub haben Arbeitnehmer nach dem Bundesurlaubsgesetz bei einer 5-Tage-Woche?',
  ['20 Arbeitstage (24 Werktage bei einer 6-Tage-Woche)', '30 Arbeitstage', '14 Arbeitstage', '40 Arbeitstage'], 0,
  'Gesetzlich sind 24 Werktage (Mo–Sa) vorgesehen, umgerechnet 20 Arbeitstage. Tarif- oder Arbeitsvertrag sehen häufig mehr vor.');
M('arbvertrag', 'Was muss ein erkrankter Arbeitnehmer nach dem Entgeltfortzahlungsgesetz beachten?',
  ['Die Arbeitsunfähigkeit unverzüglich melden und nach spätestens drei Kalendertagen eine ärztliche Bescheinigung vorlegen (bzw. früher, wenn verlangt)', 'Er muss sich nicht melden, wenn er weniger als eine Woche fehlt', 'Er muss die Krankmeldung erst nach der Genesung abgeben', 'Er darf erst nach vier Wochen krankgeschrieben werden'], 0,
  'Der Anspruch auf Entgeltfortzahlung besteht bis zu 6 Wochen je Krankheit und entsteht nach 4 Wochen Beschäftigungsdauer. Danach zahlt die Krankenkasse Krankengeld.');
M('arbvertrag', 'Welche Art Zeugnis darf ein Arbeitnehmer bei Beendigung des Arbeitsverhältnisses verlangen?',
  ['Ein einfaches oder qualifiziertes Zeugnis, das wahrheitsgemäß und wohlwollend formuliert sein muss', 'Nur ein mündliches Lob', 'Ein Zeugnis nur bei Eigenkündigung', 'Nur eine Beschäftigungsbescheinigung auf Wunsch des Arbeitsamts'], 0,
  '§ 109 GewO. Das qualifizierte Zeugnis enthält Leistung und Verhalten. Es darf das Fortkommen nicht unnötig erschweren.');
M('arbvertrag', 'Welche Personengruppe genießt besonderen Kündigungsschutz?',
  ['Schwangere, Beschäftigte in Elternzeit, Schwerbehinderte und Betriebsratsmitglieder', 'Alle Beschäftigten über 30 Jahre', 'Nur leitende Angestellte', 'Nur Auszubildende im 1. Jahr'], 0,
  'Eine Kündigung braucht hier meist die Zustimmung einer Behörde (z. B. Integrationsamt, Aufsichtsbehörde) und ist in der Regel nur ausnahmsweise zulässig.');
F('arbvertrag', 'Ein Arbeitnehmer erhält am 15. März eine ordentliche Kündigung durch den Arbeitgeber (Betriebszugehörigkeit 4 Jahre, Betrieb mit 40 Beschäftigten). Nennen Sie vier Aspekte, die geprüft werden sollten, um die Wirksamkeit der Kündigung zu beurteilen.',
  '1. Form: Schriftlich mit Originalunterschrift und Zugang beim Arbeitnehmer.\n2. Betriebsrat (falls vorhanden) wurde vor der Kündigung ordnungsgemäß angehört.\n3. Kündigungsfrist: Wurde die verlängerte gesetzliche bzw. vertragliche Frist eingehalten (bei 4 Jahren Betriebszugehörigkeit: 1 Monat zum Monatsende)?\n4. Kündigungsgrund nach KSchG (Betrieb über 10 Beschäftigte, Beschäftigungszeit über 6 Monate): personen-, verhaltens- oder betriebsbedingt, bei verhaltensbedingten Gründen vorherige Abmahnung, bei betriebsbedingten Gründen Sozialauswahl.\n5. Sonderkündigungsschutz (Schwangerschaft, Elternzeit, Schwerbehinderung).\n6. Frist für die Kündigungsschutzklage: 3 Wochen.',
  [['Schriftform/Zugang', 1], ['Betriebsrat angehört', 1], ['Kündigungsfrist geprüft', 1], ['Kündigungsgrund nach KSchG (inkl. Abmahnung/Sozialauswahl)', 2], ['Sonderkündigungsschutz oder Klagefrist 3 Wochen', 1]]);

/* ===== Arbeitszeit & Arbeitsschutz ===== */
M('arbschutz', 'Wie lange darf die werktägliche Arbeitszeit nach dem Arbeitszeitgesetz regelmäßig höchstens betragen?',
  ['8 Stunden, verlängerbar auf bis zu 10 Stunden bei Ausgleich', '6 Stunden', '12 Stunden ohne Ausgleich', '9 Stunden fest'], 0,
  'Die Verlängerung auf 10 Stunden ist nur zulässig, wenn innerhalb von sechs Kalendermonaten oder 24 Wochen im Durchschnitt 8 Stunden werktäglich nicht überschritten werden.');
M('arbschutz', 'Wie lange muss die Ruhezeit nach Beendigung der täglichen Arbeitszeit mindestens betragen?',
  ['11 Stunden', '8 Stunden', '6 Stunden', '14 Stunden'], 0,
  '§ 5 ArbZG. Ausnahmen gibt es z. B. im Krankenhaus oder bei Bereitschaftsdienst unter bestimmten Bedingungen.');
M('arbschutz', 'Welche Ruhepausen sind bei einer Arbeitszeit von mehr als 9 Stunden mindestens vorgeschrieben?',
  ['45 Minuten', '15 Minuten', '30 Minuten', '60 Minuten'], 0,
  'Bei mehr als 6 bis zu 9 Stunden: 30 Minuten. Die Pause kann in Abschnitte von mindestens 15 Minuten aufgeteilt werden.');
M('arbschutz', 'Was ist eine Gefährdungsbeurteilung nach dem Arbeitsschutzgesetz?',
  ['Die Ermittlung und Bewertung von Gefährdungen am Arbeitsplatz mit Festlegung von Schutzmaßnahmen', 'Eine Bewertung der Mitarbeiterleistung', 'Eine Beurteilung der Kreditwürdigkeit', 'Ein Test der Netzwerksicherheit'], 0,
  'Sie ist Pflicht für den Arbeitgeber und umfasst auch psychische Belastungen, Bildschirmarbeit und Brandschutz. Sie ist zu dokumentieren und zu aktualisieren.');
M('arbschutz', 'Wer trägt die gesetzliche Unfallversicherung für Arbeits- und Wegeunfälle und wer zahlt die Beiträge?',
  ['Die Berufsgenossenschaft bzw. Unfallkasse, Beiträge zahlt allein der Arbeitgeber', 'Die Krankenkasse, Beiträge zahlt der Arbeitnehmer', 'Die Rentenversicherung, Beiträge je zur Hälfte', 'Das Finanzamt'], 0,
  'Die Unfallversicherung ist der einzige Zweig der Sozialversicherung, der ausschließlich vom Arbeitgeber finanziert wird.');
M('arbschutz', 'Für welche Brandklasse ist ein Kohlendioxid-Löscher (CO₂) besonders geeignet, z. B. bei Bränden elektrischer Geräte in Serverräumen?',
  ['Er ist für Brände flüssiger Stoffe und elektrischer Anlagen geeignet, ohne Rückstände zu hinterlassen', 'Er ist nur für Metallbrände geeignet', 'Er ist nur für Holz und Papier geeignet', 'Er ist für Fettbrände in der Küche vorgeschrieben'], 0,
  'Wasser ist bei elektrischen Anlagen unter Spannung tabu. CO₂ löscht rückstandsfrei, erstickt aber auch: auf Lüftung und Personenschutz achten.');
Z('arbschutz', 'Ordnen Sie die Brandklasse dem Brandgut zu.',
  [['A', 'Feste Stoffe (Holz, Papier, Textilien)'], ['B', 'Flüssige oder flüssig werdende Stoffe (Benzin, Öl)'], ['C', 'Gase (Methan, Propan)'], ['D', 'Metalle (Magnesium, Aluminium)'], ['F', 'Speiseöle und -fette']],
  'Pulverlöscher sind universell, aber für Büros und IT-Räume wegen der Verschmutzung meist nur zweite Wahl.');
M('arbschutz', 'Welche Anforderung gilt für einen Bildschirmarbeitsplatz?',
  ['Ergonomische Einrichtung (Blendfreiheit, Sitzhöhe, Blickabstand) und Unterbrechungen der Bildschirmarbeit', 'Der Monitor muss direkt vor dem Fenster stehen', 'Der Bildschirm muss möglichst nah (unter 20 cm) stehen', 'Es sind ausschließlich Stehpulte erlaubt'], 0,
  'Nach der Arbeitsstättenverordnung hat der Arbeitgeber geeignete Arbeitsmittel zu stellen. Bei Bildschirmarbeit ist eine angemessene Sehhilfe über arbeitsmedizinische Vorsorge anzubieten.');
M('arbschutz', 'Wie lange darf der Mutterschutz vor und nach der Entbindung dauern?',
  ['6 Wochen vor und 8 Wochen nach der Geburt', '2 Wochen vor und 2 Wochen nach der Geburt', '12 Monate nach der Geburt', '3 Jahre nach der Geburt'], 0,
  'Bei Früh- und Mehrlingsgeburten verlängert sich die Schutzfrist nach der Geburt auf 12 Wochen. Elternzeit besteht bis zu 3 Jahre je Kind.');
M('arbschutz', 'Wozu dient eine Sicherheitsunterweisung?',
  ['Beschäftigte werden über Gefahren und Schutzmaßnahmen am Arbeitsplatz informiert, vor Beginn und regelmäßig', 'Sie ersetzt den Arbeitsvertrag', 'Sie ist nur für Besucher vorgesehen', 'Sie ist eine Zusatzprüfung bei der IHK'], 0,
  'Unterweisungen sind zu dokumentieren und mindestens jährlich zu wiederholen (je nach Gefährdung).');
M('arbschutz', 'Wer überwacht in Betrieben die Einhaltung des Arbeitsschutzes von außen?',
  ['Die staatlichen Arbeitsschutzbehörden (z. B. Gewerbeaufsicht) und die Berufsgenossenschaft', 'Die IHK ausschließlich', 'Der Betriebsrat allein', 'Die Gewerkschaft'], 0,
  'Intern unterstützen Fachkraft für Arbeitssicherheit, Betriebsarzt und Sicherheitsbeauftragte (ab 20 Beschäftigten).');

/* ===== Mitbestimmung & Tarif ===== */
M('mitbest', 'Ab wie vielen ständigen wahlberechtigten Arbeitnehmern kann ein Betriebsrat gewählt werden?',
  ['Ab 5 Arbeitnehmern, von denen 3 wählbar sind', 'Ab 20 Arbeitnehmern', 'Ab 50 Arbeitnehmern', 'Ab 100 Arbeitnehmern'], 0,
  '§ 1 BetrVG. Die Wahl findet alle 4 Jahre statt. Der Arbeitgeber darf sie nicht behindern.');
M('mitbest', 'Wann kann eine Jugend- und Auszubildendenvertretung (JAV) gewählt werden?',
  ['In Betrieben mit Betriebsrat und mindestens 5 Beschäftigten unter 18 Jahren oder Auszubildenden unter 25 Jahren', 'In jedem Betrieb mit mindestens 2 Azubis', 'Nur in Betrieben mit mehr als 500 Beschäftigten', 'Nur wenn der Chef zustimmt'], 0,
  'Die JAV vertritt die Interessen der Jugendlichen und Auszubildenden gegenüber dem Betriebsrat und dem Arbeitgeber. Die Amtszeit beträgt 2 Jahre.');
X('mitbest', 'In welchen Angelegenheiten hat der Betriebsrat ein echtes Mitbestimmungsrecht (§ 87 BetrVG)? (2 Antworten)',
  ['Beginn und Ende der täglichen Arbeitszeit sowie Pausen', 'Einführung technischer Einrichtungen zur Überwachung von Verhalten oder Leistung', 'Festlegung der Unternehmensstrategie und Preise', 'Auswahl der Lieferanten'], [0, 1],
  'Bei Software, die Mitarbeiterdaten auswertet (z. B. Zeiterfassung, Monitoring), muss der Betriebsrat zustimmen. Über die Unternehmensstrategie entscheidet der Arbeitgeber allein.');
M('mitbest', 'Worin unterscheidet sich ein Tarifvertrag von einer Betriebsvereinbarung?',
  ['Tarifverträge schließen Gewerkschaften mit Arbeitgebern oder Arbeitgeberverbänden, Betriebsvereinbarungen Betriebsrat und Arbeitgeber im Betrieb', 'Beides wird vom Staat erlassen', 'Tarifverträge gelten nur für Beamte', 'Es gibt keinen Unterschied'], 0,
  'Tarifverträge regeln Löhne, Arbeitszeit, Urlaub etc. für Branchen oder Regionen, Betriebsvereinbarungen betriebsspezifische Fragen.');
M('mitbest', 'Wie nennt man das Recht der Tarifparteien, Arbeitsbedingungen ohne staatliche Einmischung auszuhandeln?',
  ['Tarifautonomie (Art. 9 Abs. 3 GG)', 'Betriebsautonomie', 'Schlichtungsrecht', 'Verbraucherschutz'], 0,
  'Dazu gehört auch das Recht auf Arbeitskampf (Streik, Aussperrung) als letztes Mittel nach gescheiterten Verhandlungen.');
Z('mitbest', 'Ordnen Sie den Begriff der Erklärung zu.',
  [['Friedenspflicht', 'Während der Laufzeit des Tarifvertrags darf nicht gestreikt werden'], ['Urabstimmung', 'Gewerkschaftsmitglieder stimmen über einen Streik ab'], ['Günstigkeitsprinzip', 'Abweichende Regelungen sind zulässig, wenn sie für den Arbeitnehmer günstiger sind'], ['Schlichtung', 'Ein neutraler Vermittler versucht eine Einigung herbeizuführen']],
  'Der Streik ist rechtmäßig, wenn er von einer Gewerkschaft getragen wird, nach Ablauf der Friedenspflicht erfolgt und das letzte Mittel ist.');
M('mitbest', 'Welches Gericht ist für Streitigkeiten zwischen Arbeitnehmer und Arbeitgeber aus dem Arbeitsverhältnis zuständig?',
  ['Das Arbeitsgericht', 'Das Amtsgericht', 'Das Verwaltungsgericht', 'Das Sozialgericht'], 0,
  'Im Arbeitsgerichtsverfahren erster Instanz trägt jede Partei ihre Anwaltskosten selbst. Das Verfahren beginnt mit einer Güteverhandlung.');
M('mitbest', 'Welche Aufgabe hat die Gewerkschaft im Tarifsystem?',
  ['Sie vertritt die Interessen der Arbeitnehmer bei Tarifverhandlungen', 'Sie stellt die Arbeitnehmer ein', 'Sie legt die Preise der Produkte fest', 'Sie führt das Handelsregister'], 0,
  'Gewerkschaften sind Zusammenschlüsse von Arbeitnehmern (Koalitionsfreiheit nach Art. 9 GG). Arbeitgeberverbände vertreten die Gegenseite.');
M('mitbest', 'Was versteht man unter der „Allgemeinverbindlicherklärung“ eines Tarifvertrags?',
  ['Der Tarifvertrag gilt auch für nicht tarifgebundene Arbeitgeber und Arbeitnehmer der Branche', 'Der Tarifvertrag wird abgeschafft', 'Der Tarifvertrag gilt nur für Gewerkschaftsmitglieder', 'Der Tarifvertrag gilt nur befristet'], 0,
  'Das Bundesarbeitsministerium kann einen Tarifvertrag für allgemeinverbindlich erklären, z. B. bei besonderem öffentlichem Interesse.');
M('mitbest', 'Welche Aussage zur Mitbestimmung im Aufsichtsrat größerer Kapitalgesellschaften trifft zu?',
  ['Arbeitnehmervertreter sind im Aufsichtsrat vertreten, bei Unternehmen ab 2000 Beschäftigten paritätisch besetzt', 'Der Aufsichtsrat besteht nur aus Gewerkschaftern', 'Arbeitnehmer sind nie vertreten', 'Nur der Betriebsrat entscheidet über Gewinnverwendung'], 0,
  'Es gibt Drittelbeteiligung (ab 500) und paritätische Mitbestimmung (ab 2000 Arbeitnehmern). Bei Stimmengleichheit hat der Vorsitzende (Anteilseigner) ein Zweitstimmrecht.');
