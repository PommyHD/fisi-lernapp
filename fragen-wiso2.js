/* Fragen WiSo Teil 2: Sozialversicherung & Lohn, Verträge & Verbraucher, Unternehmen & Wirtschaft, Nachhaltigkeit & Gesellschaft */

/* ===== Sozialversicherung & Lohn ===== */
Z('sozvers', 'Ordnen Sie den Zweig der Sozialversicherung seiner Aufgabe zu.',
  [['Krankenversicherung', 'Behandlung im Krankheitsfall, Krankengeld'], ['Pflegeversicherung', 'Leistungen bei Pflegebedürftigkeit'], ['Rentenversicherung', 'Altersrente, Erwerbsminderungsrente, Reha'], ['Arbeitslosenversicherung', 'Arbeitslosengeld und Vermittlung'], ['Unfallversicherung', 'Folgen von Arbeits- und Wegeunfällen sowie Berufskrankheiten']],
  'Es gibt fünf Zweige der gesetzlichen Sozialversicherung. Die Unfallversicherung wird allein vom Arbeitgeber finanziert, bei den anderen teilen sich Arbeitgeber und Arbeitnehmer die Beiträge im Wesentlichen hälftig.');
M('sozvers', 'Wie werden die Beiträge zur gesetzlichen Renten-, Kranken-, Pflege- und Arbeitslosenversicherung im Grundsatz aufgebracht?',
  ['Im Wesentlichen je zur Hälfte von Arbeitgeber und Arbeitnehmer (paritätisch)', 'Allein vom Arbeitnehmer', 'Allein vom Arbeitgeber', 'Vom Staat aus Steuern'], 0,
  'Ausnahmen: Unfallversicherung nur Arbeitgeber; bei der Pflegeversicherung zahlen Kinderlose einen Zuschlag allein.');
M('sozvers', 'Nach welchem Prinzip funktioniert die gesetzliche Rentenversicherung?',
  ['Umlageverfahren (Generationenvertrag): Die heutigen Beiträge finanzieren die laufenden Renten', 'Jeder spart ausschließlich für sich selbst an', 'Der Staat zahlt aus Gewinnen', 'Nur Beamte zahlen ein'], 0,
  'Dem steht das Kapitaldeckungsverfahren gegenüber (private Vorsorge). Der demografische Wandel belastet das Umlageverfahren.');
M('sozvers', 'Welches Prinzip gilt in der gesetzlichen Krankenversicherung?',
  ['Solidarprinzip: Beiträge richten sich nach dem Einkommen, Leistungen nach Bedarf', 'Äquivalenzprinzip: Beiträge richten sich nach dem persönlichen Krankheitsrisiko', 'Jeder zahlt den gleichen Betrag', 'Leistungen richten sich nach dem Einkommen'], 0,
  'In der privaten Krankenversicherung gilt dagegen das Äquivalenzprinzip: Beitrag nach Alter, Gesundheitszustand und gewähltem Tarif.');
M('sozvers', 'Wer zahlt Krankengeld, und ab wann?',
  ['Die Krankenkasse, nach Ende der sechswöchigen Entgeltfortzahlung durch den Arbeitgeber', 'Der Arbeitgeber ab dem ersten Tag', 'Das Finanzamt', 'Die Rentenversicherung nach drei Tagen'], 0,
  'Krankengeld beträgt in der Regel 70 % des Bruttoeinkommens, höchstens 90 % des Nettos, und wird bis zu 78 Wochen innerhalb von drei Jahren gezahlt.');
M('sozvers', 'Was ist die Beitragsbemessungsgrenze?',
  ['Das Einkommen, bis zu dem Beiträge zur Sozialversicherung erhoben werden; darüber hinaus bleibt Einkommen beitragsfrei', 'Der Mindestlohn', 'Die Höhe der Steuern', 'Die Grenze für Überstunden'], 0,
  'Die Grenzen werden jährlich angepasst und unterscheiden sich zwischen Renten-/Arbeitslosenversicherung und Kranken-/Pflegeversicherung.');
M('sozvers', 'Was beschreibt die Steuerklasse III?',
  ['Verheiratete bzw. eingetragene Lebenspartner, wenn der Partner Steuerklasse V hat (günstig für den Hauptverdiener)', 'Ledige Arbeitnehmer', 'Alleinerziehende', 'Zweit- und Nebenjobs'], 0,
  'I: ledig; II: alleinerziehend; III/V: Ehepaare mit sehr unterschiedlichem Einkommen; IV: Ehepaare mit ähnlichem Einkommen; VI: Zweitjob. Die Steuerklasse beeinflusst nur die monatliche Lohnsteuer, nicht die endgültige Steuerlast.');
M('sozvers', 'Was gehört NICHT zu den gesetzlichen Abzügen vom Bruttolohn?',
  ['Beiträge zur privaten Haftpflichtversicherung', 'Lohnsteuer', 'Beiträge zur Rentenversicherung', 'Beiträge zur Krankenversicherung'], 0,
  'Gesetzliche Abzüge sind Lohnsteuer, Solidaritätszuschlag (nur noch für hohe Einkommen), ggf. Kirchensteuer und die Arbeitnehmeranteile zur Sozialversicherung.');
R('sozvers', 'Ein Arbeitnehmer hat 2 800 € brutto. Abgezogen werden 340 € Steuern und 560 € Sozialversicherungsbeiträge. Wie hoch ist sein Nettoentgelt in Euro?', ['1900'], 'Netto = Brutto − Steuern − Sozialversicherung = 2 800 − 340 − 560 = 1 900 €.', { num: true, tol: 0, unit: '€' });
M('sozvers', 'Welche Voraussetzung gilt grundsätzlich für den Anspruch auf Arbeitslosengeld I?',
  ['Arbeitslos gemeldet sein und innerhalb der letzten 30 Monate mindestens 12 Monate versicherungspflichtig beschäftigt gewesen sein', 'Mindestens 10 Jahre Berufserfahrung', 'Zustimmung des Arbeitgebers', 'Ein Mindestalter von 55 Jahren'], 0,
  'Das Arbeitslosengeld beträgt 60 % (mit Kind 67 %) des pauschalierten Nettoentgelts. Die Bezugsdauer hängt von Versicherungszeit und Alter ab. Eigenkündigung kann eine Sperrzeit auslösen.');
Z('sozvers', 'Ordnen Sie die private Versicherung dem Zweck zu.',
  [['Privathaftpflicht', 'Schäden, die man anderen zufügt'], ['Berufsunfähigkeitsversicherung', 'Einkommensschutz bei dauerhafter Berufsunfähigkeit'], ['Hausratversicherung', 'Schäden an Möbeln und Geräten durch Einbruch, Feuer, Leitungswasser'], ['Rechtsschutzversicherung', 'Übernahme von Anwalts- und Gerichtskosten']],
  'Die private Haftpflicht gilt als eine der wichtigsten freiwilligen Versicherungen, weil Schadenersatz existenzbedrohend sein kann.');
M('sozvers', 'Was gehört zu den „drei Säulen“ der Altersvorsorge in Deutschland?',
  ['Gesetzliche Rente, betriebliche Altersversorgung, private Vorsorge', 'Sparbuch, Tagesgeld, Aktien', 'Rente, Pension, Sozialhilfe', 'Arbeitslosenversicherung, Pflegeversicherung, Krankenversicherung'], 0,
  'Die gesetzliche Rente allein sichert den Lebensstandard oft nicht ab. Betriebliche Altersversorgung wird häufig per Entgeltumwandlung finanziert.');
M('sozvers', 'Was ist ein „Minijob“ (geringfügige Beschäftigung)?',
  ['Eine Beschäftigung, deren Verdienst unter einer gesetzlichen Geringfügigkeitsgrenze liegt (orientiert am Mindestlohn)', 'Ein Job unter 5 Stunden pro Woche', 'Eine Ausbildung in Teilzeit', 'Ein Ehrenamt'], 0,
  'Für Minijobs gelten pauschale Abgaben des Arbeitgebers. Arbeitnehmer können sich von der Rentenversicherungspflicht befreien lassen, haben aber Anspruch auf Urlaub und Entgeltfortzahlung.');

/* ===== Verträge & Verbraucher ===== */
M('vertr', 'Wie kommt ein Kaufvertrag zustande?',
  ['Durch zwei übereinstimmende Willenserklärungen: Antrag und Annahme', 'Nur durch Unterschrift beider Parteien', 'Nur durch Übergabe der Ware', 'Nur durch Zahlung'], 0,
  'Ein Kaufvertrag ist grundsätzlich formfrei. Das Angebot im Laden (z. B. Preisschild) ist rechtlich oft nur eine Aufforderung zur Abgabe eines Angebots.');
Z('vertr', 'Ordnen Sie die Stufe der Geschäftsfähigkeit der Altersgruppe zu.',
  [['Geschäftsunfähig', 'Kinder unter 7 Jahren'], ['Beschränkt geschäftsfähig', 'Minderjährige von 7 bis 17 Jahren'], ['Voll geschäftsfähig', 'Volljährige ab 18 Jahren']],
  'Beschränkt Geschäftsfähige brauchen für die meisten Verträge die Zustimmung der Eltern; ohne Zustimmung ist der Vertrag schwebend unwirksam. Ausnahme: Taschengeldparagraph (§ 110 BGB) und rein rechtlich vorteilhafte Geschäfte.');
M('vertr', 'Was besagt das Trennungsprinzip im Kaufrecht?',
  ['Das Verpflichtungsgeschäft (Kaufvertrag) und das Erfüllungsgeschäft (Übereignung und Zahlung) sind rechtlich getrennt', 'Käufer und Verkäufer müssen räumlich getrennt sein', 'Der Kaufvertrag ist von der Rechnung zu trennen', 'Ware und Verpackung werden getrennt verkauft'], 0,
  'Mit dem Kaufvertrag verpflichten sich die Parteien. Erst durch Übergabe und Einigung geht das Eigentum über.');
M('vertr', 'Wie lange beträgt die gesetzliche Gewährleistungsfrist bei neuen Sachen im Verbrauchsgüterkauf?',
  ['Zwei Jahre ab Übergabe', 'Sechs Monate', 'Ein Jahr', 'Fünf Jahre'], 0,
  'Beim Verbrauchsgüterkauf wird in den ersten 12 Monaten vermutet, dass ein Mangel bereits bei Übergabe vorlag (Beweislastumkehr). Gebrauchte Sachen können auf ein Jahr verkürzt werden.');
M('vertr', 'Welche Rechte hat der Käufer bei einer mangelhaften Ware in welcher Reihenfolge?',
  ['Zuerst Nacherfüllung (Reparatur oder Ersatzlieferung), danach Rücktritt, Minderung oder Schadensersatz', 'Sofort Rücktritt vom Vertrag', 'Nur Minderung', 'Nur Schadensersatz'], 0,
  'Der Verkäufer hat zunächst das Recht zur zweiten Andienung. Erst wenn die Nacherfüllung fehlschlägt oder verweigert wird, können die anderen Rechte genutzt werden.');
M('vertr', 'Worin unterscheiden sich Gewährleistung und Garantie?',
  ['Die Gewährleistung ist gesetzlich vorgeschrieben (Verkäufer), die Garantie ist eine freiwillige Zusage (meist des Herstellers)', 'Beides ist identisch', 'Die Garantie ist gesetzlich, die Gewährleistung freiwillig', 'Garantie gibt es nur im Internet'], 0,
  'Eine Garantie erweitert die Rechte des Käufers, die gesetzlichen Gewährleistungsrechte bleiben daneben bestehen.');
M('vertr', 'Wie lange können Verbraucher einen online abgeschlossenen Kaufvertrag in der Regel widerrufen?',
  ['14 Tage ab Erhalt der Ware', '3 Tage', '30 Tage', 'Gar nicht'], 0,
  'Das Widerrufsrecht für Fernabsatzverträge muss nicht begründet werden. Ausnahmen gibt es z. B. für individuell angefertigte Ware oder versiegelte Datenträger, wenn das Siegel entfernt wurde.');
M('vertr', 'Wann kommt ein Schuldner in Zahlungsverzug?',
  ['Wenn er trotz Fälligkeit und Mahnung nicht zahlt (spätestens 30 Tage nach Fälligkeit und Zugang der Rechnung)', 'Sobald die Rechnung ausgestellt wurde', 'Nach einem Jahr', 'Nur bei Verbrauchern nach einem Gerichtsurteil'], 0,
  'Folgen: Verzugszinsen, Mahnkosten und ggf. Schadensersatz. Ist ein Zahlungstermin kalendermäßig bestimmt, tritt der Verzug auch ohne Mahnung ein.');
M('vertr', 'Nach welcher Zeit verjähren Ansprüche aus Kaufverträgen regelmäßig?',
  ['Drei Jahre, beginnend am Ende des Jahres der Fälligkeit', 'Ein Jahr', 'Dreißig Jahre', 'Zehn Tage'], 0,
  'Die regelmäßige Verjährungsfrist nach § 195 BGB beträgt 3 Jahre. Durch Mahnbescheid oder Klage kann die Verjährung gehemmt werden.');
M('vertr', 'Was ist das Ziel des gerichtlichen Mahnverfahrens?',
  ['Ein Vollstreckungstitel für unbestrittene Geldforderungen ohne aufwendigen Prozess', 'Eine Gerichtsverhandlung über Sachmängel', 'Die Entziehung der Geschäftsfähigkeit', 'Die Streichung von Schulden'], 0,
  'Ablauf: Mahnbescheid → Widerspruch (dann Streitverfahren) oder Vollstreckungsbescheid → Zwangsvollstreckung.');
M('vertr', 'Welche Aussage über Allgemeine Geschäftsbedingungen (AGB) ist richtig?',
  ['Überraschende oder unangemessen benachteiligende Klauseln sind unwirksam', 'AGB gelten immer, auch wenn sie nicht bekannt sind', 'AGB dürfen von Verbrauchern nicht gelesen werden', 'AGB ersetzen das Gesetz'], 0,
  'AGB müssen vor Vertragsschluss in zumutbarer Weise zugänglich gemacht werden und vom Vertragspartner akzeptiert werden.');
M('vertr', 'Wann ist ein Vertrag wegen arglistiger Täuschung anfechtbar und innerhalb welcher Frist?',
  ['Wenn der Käufer durch Täuschung zum Abschluss verleitet wurde, binnen eines Jahres nach Entdeckung', 'Nie, Täuschung ist unerheblich', 'Binnen 24 Stunden', 'Nur binnen 10 Jahren, wenn der Notar zustimmt'], 0,
  'Bei Irrtum muss die Anfechtung unverzüglich erfolgen. Das angefochtene Geschäft ist von Anfang an nichtig.');
R('vertr', 'Eine Rechnung lautet über 2 380 € brutto. Bei Zahlung innerhalb von 10 Tagen werden 2 % Skonto gewährt. Wie viel Euro sind zu zahlen?', ['2332.40', '2332,40'], '2 380 € × 0,98 = 2 332,40 €. Skonto wird vom Rechnungsbetrag abgezogen.', { num: true, tol: 0.01, unit: '€' });
R('vertr', 'Ein Gerät kostet netto 500 €. Wie hoch ist der Bruttopreis bei 19 % Umsatzsteuer in Euro?', ['595'], '500 € × 1,19 = 595 €. Die Umsatzsteuer beträgt 95 €.', { num: true, tol: 0.01, unit: '€' });
M('vertr', 'Was ist der Unterschied zwischen Eigentum und Besitz?',
  ['Eigentum ist die rechtliche Herrschaft über eine Sache, Besitz die tatsächliche Herrschaft', 'Beides ist dasselbe', 'Besitz ist das stärkere Recht', 'Eigentum gibt es nur bei Grundstücken'], 0,
  'Beispiel: Wer ein Notebook geleast hat, besitzt es, gehört ihm aber nicht.');
M('vertr', 'Welche Funktion hat die SCHUFA?',
  ['Sie sammelt Daten zur Kreditwürdigkeit von Verbrauchern und stellt Auskünfte für Vertragspartner bereit', 'Sie ist eine Verbraucherschutzbehörde', 'Sie vergibt Kredite', 'Sie führt das Handelsregister'], 0,
  'Jeder hat Anspruch auf kostenlose Selbstauskunft nach Art. 15 DSGVO.');

/* ===== Unternehmen & Wirtschaft ===== */
Z('betrieb', 'Ordnen Sie die Rechtsform der Haftung zu.',
  [['Einzelunternehmen', 'Unbeschränkte persönliche Haftung des Inhabers'], ['GmbH', 'Haftung der Gesellschafter nur mit der Einlage, Haftung der Gesellschaft mit Gesellschaftsvermögen'], ['OHG', 'Alle Gesellschafter haften unbeschränkt und gesamtschuldnerisch'], ['KG', 'Komplementär unbeschränkt, Kommanditist nur mit seiner Einlage']],
  'GmbH und AG sind juristische Personen. Die UG (haftungsbeschränkt) ist eine „Mini-GmbH“ ab 1 € Stammkapital.');
M('betrieb', 'Wie hoch ist das gesetzliche Mindest-Stammkapital einer GmbH?',
  ['25 000 €', '1 €', '50 000 €', '100 000 €'], 0,
  'Die UG (haftungsbeschränkt) kann schon mit 1 € gegründet werden, muss aber Rücklagen bilden. Das Grundkapital einer AG beträgt mindestens 50 000 €.');
M('betrieb', 'Was beschreibt das ökonomische Prinzip?',
  ['Mit gegebenen Mitteln den größtmöglichen Erfolg (Maximalprinzip) oder einen bestimmten Erfolg mit geringstmöglichen Mitteln (Minimalprinzip) erzielen', 'Immer den billigsten Anbieter wählen', 'Möglichst viel Gewinn ohne Rücksicht auf Gesetze', 'Staat bestimmt alle Preise'], 0,
  'Beispiel Maximalprinzip: Mit einem Budget von 10 000 € möglichst viele Server beschaffen. Minimalprinzip: Eine vorgegebene Leistung möglichst günstig erbringen.');
M('betrieb', 'Welche Produktionsfaktoren unterscheidet die Volkswirtschaftslehre klassisch?',
  ['Arbeit, Boden (Natur) und Kapital', 'Geld, Gold und Silber', 'Chef, Mitarbeiter, Kunde', 'Hardware, Software, Netzwerk'], 0,
  'In modernen Betrachtungen kommen Wissen und Technologie als weiterer Faktor hinzu.');
M('betrieb', 'Wie bildet sich in einer Marktwirtschaft grundsätzlich der Preis?',
  ['Durch Angebot und Nachfrage am Markt', 'Durch die Regierung', 'Durch die Produktionskosten allein', 'Durch den Betriebsrat'], 0,
  'Der Gleichgewichtspreis ist der Preis, bei dem angebotene und nachgefragte Menge übereinstimmen. Steigt die Nachfrage bei gleichem Angebot, steigt der Preis.');
Z('betrieb', 'Ordnen Sie den Wirtschaftssektor dem Beispiel zu.',
  [['Primärer Sektor', 'Landwirtschaft, Bergbau'], ['Sekundärer Sektor', 'Industrie und Handwerk (Produktion)'], ['Tertiärer Sektor', 'Dienstleistungen, z. B. IT-Services'], ['Quartärer Sektor', 'Wissensbasierte Leistungen, Information und Forschung']],
  'Ein IT-Systemhaus gehört zum Dienstleistungssektor.');
Z('betrieb', 'Ordnen Sie die Aufgabe dem betrieblichen Funktionsbereich zu.',
  [['Beschaffung', 'Einkauf von Hardware und Lizenzen'], ['Produktion/Leistungserstellung', 'Herstellen von Produkten bzw. Erbringen von Dienstleistungen'], ['Absatz/Marketing', 'Verkauf, Werbung, Kundenbetreuung'], ['Finanzierung', 'Kapitalbeschaffung und Liquidität'], ['Personalwesen', 'Einstellung, Entwicklung und Abrechnung von Mitarbeitern']],
  'Alle Funktionsbereiche müssen im Unternehmen zusammenspielen.');
M('betrieb', 'Welche Stellen führen in einem Stab-Linien-System Beratungsaufgaben aus, ohne Weisungsbefugnis?',
  ['Stabsstellen', 'Linienstellen', 'Abteilungsleiter', 'Geschäftsführer'], 0,
  'Beispiel: Eine Stabsstelle IT-Sicherheit berät die Geschäftsführung, kann aber keine Linienabteilungen anweisen.');
M('betrieb', 'Was ist der Unterschied zwischen Eigen- und Fremdfinanzierung?',
  ['Eigenfinanzierung stammt von den Eigentümern oder aus Gewinnen, Fremdfinanzierung von Gläubigern (z. B. Bankkredit)', 'Eigenfinanzierung ist immer teurer', 'Fremdfinanzierung kommt nur vom Staat', 'Beides sind Gehaltszahlungen'], 0,
  'Fremdkapital muss zurückgezahlt und verzinst werden. Eigenkapital haftet und verbessert die Kreditwürdigkeit.');
M('betrieb', 'Welcher Vorteil spricht typischerweise für Leasing von IT-Hardware statt Kauf?',
  ['Geringere Anfangsinvestition und planbare Raten bei regelmäßigem Austausch der Geräte', 'Das Gerät gehört dem Unternehmen sofort', 'Es entstehen niemals Kosten', 'Das Leasing ist steuerlich verboten'], 0,
  'Nachteil: In der Summe oft teurer. Das Eigentum bleibt beim Leasinggeber.');
R('betrieb', 'Ein Unternehmen hat Fixkosten von 20 000 € je Monat. Das Produkt wird für 50 € verkauft, die variablen Kosten betragen 30 € pro Stück. Ab welcher Menge ist die Gewinnschwelle (Break-even) erreicht?', ['1000'], 'Deckungsbeitrag je Stück: 50 − 30 = 20 €. Gewinnschwelle = Fixkosten / Deckungsbeitrag = 20 000 / 20 = 1 000 Stück.', { num: true, tol: 0, unit: 'Stück' });
R('betrieb', 'Ein Unternehmen erzielt Erlöse von 120 000 € und hat Kosten von 95 000 €. Wie hoch ist der Gewinn in Euro?', ['25000'], 'Gewinn = Erlöse − Kosten = 25 000 €.', { num: true, tol: 0, unit: '€' });
M('betrieb', 'Welche vier Ziele nennt das „magische Viereck“ der Wirtschaftspolitik?',
  ['Preisniveaustabilität, hoher Beschäftigungsstand, außenwirtschaftliches Gleichgewicht, stetiges und angemessenes Wirtschaftswachstum', 'Gewinn, Umsatz, Marktanteil, Kosten', 'Sicherheit, Freiheit, Gerechtigkeit, Wohlstand', 'Steuern, Zölle, Subventionen, Löhne'], 0,
  'Die Ziele stehen teilweise in Konflikt. Deshalb spricht man vom „magischen“ Viereck.');
M('betrieb', 'Was versteht man unter Inflation?',
  ['Einen anhaltenden Anstieg des allgemeinen Preisniveaus und damit eine sinkende Kaufkraft des Geldes', 'Einen Rückgang der Preise', 'Wachstum der Beschäftigung', 'Wertzuwachs von Aktien'], 0,
  'Messgröße ist der Verbraucherpreisindex. Zentralbanken streben mittelfristig eine moderate Inflation (EZB: 2 %) an.');
M('betrieb', 'Worin unterscheiden sich Prokura und Handlungsvollmacht?',
  ['Die Prokura ist umfassender und wird ins Handelsregister eingetragen; die Handlungsvollmacht deckt nur bestimmte Geschäfte oder Arten von Geschäften ab', 'Beides ist dasselbe', 'Die Handlungsvollmacht ist umfassender', 'Beides darf nur der Betriebsrat erteilen'], 0,
  'Die Prokura wird in das Handelsregister eingetragen und berechtigt zu allen gewöhnlichen und außergewöhnlichen Geschäften eines Handelsgewerbes (ohne Grundstücksveräußerung/-belastung).');
M('betrieb', 'Welchen Zweck hat das Handelsregister?',
  ['Es gibt öffentlich Auskunft über Kaufleute und Gesellschaften (Firma, Haftung, Vertretung)', 'Es verwaltet Steuern', 'Es führt Arbeitsverträge', 'Es regelt Löhne'], 0,
  'Es genießt öffentlichen Glauben. Eintragungen sind u. a. für GmbH, AG, OHG und KG Pflicht.');

/* ===== Nachhaltigkeit & Gesellschaft ===== */
M('nachh', 'Welche drei Dimensionen umfasst das Modell der nachhaltigen Entwicklung?',
  ['Ökologie, Ökonomie und Soziales', 'Politik, Recht, Kultur', 'Gewinn, Umsatz, Kosten', 'Energie, Wasser, Luft'], 0,
  'Nachhaltig heißt, heutige Bedürfnisse zu befriedigen, ohne die Möglichkeiten künftiger Generationen zu gefährden.');
M('nachh', 'Was versteht man unter „Green IT“?',
  ['Ressourcen- und energieeffizienter Einsatz von Informationstechnik über den gesamten Lebenszyklus', 'IT-Geräte, die grün lackiert sind', 'Ausschließlich Cloud-Dienste', 'Verzicht auf jegliche IT'], 0,
  'Maßnahmen: effiziente Hardware, Virtualisierung, Abschaltkonzepte, langlebige Geräte, Wiederverwendung und fachgerechtes Recycling.');
M('nachh', 'Was gibt der PUE-Wert (Power Usage Effectiveness) eines Rechenzentrums an?',
  ['Das Verhältnis von Gesamtenergieverbrauch des Rechenzentrums zum Verbrauch der IT-Geräte', 'Die Anzahl der Server', 'Die Verfügbarkeit in Prozent', 'Die CO₂-Menge pro Jahr'], 0,
  'Je näher der Wert an 1,0 liegt, desto effizienter ist das Rechenzentrum (weniger Energie für Kühlung und Infrastruktur).');
R('nachh', 'Ein Rechenzentrum verbraucht insgesamt 150 kW, davon 100 kW für die IT-Geräte. Wie hoch ist der PUE-Wert?', ['1.5', '1,5'], 'PUE = Gesamtenergie / IT-Energie = 150 / 100 = 1,5.', { num: true, tol: 0.01 });
M('nachh', 'Wie sind ausgemusterte IT-Geräte nach dem Elektro- und Elektronikgerätegesetz zu entsorgen?',
  ['Getrennt vom Hausmüll über Rücknahmestellen bzw. zertifizierte Entsorger', 'Im Restmüll', 'Im Gelben Sack', 'Auf dem Wertstoffhof gemeinsam mit Bauschutt'], 0,
  'Datenträger müssen vorher sicher gelöscht oder vernichtet werden (z. B. nach DIN 66399), da sonst Datenschutzverstöße drohen.');
M('nachh', 'Welche Gruppen von Merkmalen schützt das Allgemeine Gleichbehandlungsgesetz (AGG) vor Benachteiligung?',
  ['Rasse bzw. ethnische Herkunft, Geschlecht, Religion/Weltanschauung, Behinderung, Alter, sexuelle Identität', 'Nur das Geschlecht', 'Nur das Alter', 'Politische Parteimitgliedschaft und Einkommen'], 0,
  'Das AGG gilt u. a. bei Bewerbung, Einstellung, Beförderung und Kündigung. Bei Verstößen sind Entschädigung und Schadenersatz möglich.');
M('nachh', 'Welche Umweltmanagementnorm kann ein Unternehmen zur Verbesserung seiner Umweltleistung zertifizieren lassen?',
  ['ISO 14001', 'ISO 27001', 'ISO 9001', 'IEEE 802.11'], 0,
  'ISO 14001 = Umwelt, ISO 9001 = Qualität, ISO 27001 = Informationssicherheit, ISO 45001 = Arbeitsschutz.');
M('nachh', 'Was bedeutet „Corporate Social Responsibility“ (CSR)?',
  ['Freiwillige Übernahme gesellschaftlicher Verantwortung durch Unternehmen über gesetzliche Pflichten hinaus', 'Eine Pflicht zur Gewinnmaximierung', 'Ein Steuerverfahren', 'Ein IT-Sicherheitsstandard'], 0,
  'Beispiele: faire Lieferketten, Klimaschutz, Mitarbeiterförderung, regionales Engagement.');
M('nachh', 'Wie verändert die Digitalisierung die Arbeitswelt typischerweise?',
  ['Mehr flexible Arbeitsformen wie Homeoffice und Automatisierung, steigende Anforderungen an lebenslanges Lernen', 'Es gibt keinerlei Änderungen', 'Alle Berufe verschwinden', 'Arbeitszeitgesetze gelten nicht mehr'], 0,
  'Auch im Homeoffice gelten Arbeitszeit-, Datenschutz- und Arbeitsschutzregeln. Neue Berufsbilder und Weiterbildungen entstehen.');
M('nachh', 'Welche Fortbildung auf Aufstiegsebene steht Fachinformatikern nach der Ausbildung offen?',
  ['Z. B. Geprüfter Berufsspezialist, Bachelor Professional (IT-Systemmanagement/Wirtschaftsinformatik) oder Weiterbildung zum Techniker', 'Keine, die Ausbildung ist abschließend', 'Nur ein Studium im Ausland', 'Nur ein Hochschulstudium'], 0,
  'Die IHK bietet Fortbildungsabschlüsse nach dem BBiG an, die auch gefördert werden können (Aufstiegs-BAföG).');
F('nachh', 'Ein Unternehmen möchte seinen IT-Betrieb nachhaltiger gestalten. Nennen Sie drei konkrete Maßnahmen mit kurzer Begründung.',
  'Virtualisierung und Konsolidierung: weniger physische Server, geringerer Strom- und Kühlungsbedarf.\nEnergieeffiziente Hardware und Energiesparfunktionen: effiziente Netzteile (80 PLUS), Abschaltzeiten für Clients, Standby-Management.\nLanglebigkeit und Recycling: Geräte reparieren, wiederverwenden, fachgerecht entsorgen (ElektroG) statt früh ersetzen.\nWeitere: Ökostrom, effiziente Kühlkonzepte (Kalt-/Warmgang, freie Kühlung), Cloud-Anbieter mit nachweislich grünen Rechenzentren, Papierreduzierung durch digitale Prozesse.',
  [['Maßnahme 1 mit Begründung', 2], ['Maßnahme 2 mit Begründung', 2], ['Maßnahme 3 mit Begründung', 2]]);
