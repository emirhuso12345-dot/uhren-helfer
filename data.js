// Die Schatzjäger — Uhren-Helfer Offline-Datenbank (35+ Marken, Punzen, 60-Sekunden-Check & 10-Kapitel-Handbuch)

const BRANDS_DATA = [
  { name: "GUB Glashütte", origin: "Deutschland (DDR)", cat: "de", models: "Spezimatic (Kal. 74/75, 26 Rubis), Spezichron, Q1-Güteuhren, Handaufzug Kal. 60/70.1", buy: "30 – 90 €", sell: "130 – 350 € (Q1 bis 500 €)", tip: "ACHTUNG: Nicht mit Ruhla (0 Jewels, 10–30 €) verwechseln! Nur wo Glashütte/GUB steht, steckt echtes Ankerwerk drin." },
  { name: "Ruhla (UMF 24)", origin: "Deutschland (DDR)", cat: "de", models: "Einfache Stiftanker-Uhren ohne Lagersteine (0 Jewels), oft verchromt & bunt", buy: "5 – 15 €", sell: "10 – 30 €", tip: "Massenware! Lohnt sich fast nie über 15 € — außer sehr seltene Chronographen/Sondermodelle im Bestzustand." },
  { name: "Junghans", origin: "Deutschland", cat: "de", models: "Junghans Meister (Kal. J80/J84/J85), Max Bill, Chronometer (J82/J83), Trilastic", buy: "40 – 120 €", sell: "150 – 700 € (Gold > 1.000 €)", tip: "Nur mechanische Meister/Chronometer suchen! Normale 1990er Quarz-Junghans sind meist unter 20 € wert." },
  { name: "Dugena", origin: "Deutschland", cat: "de", models: "Dugena Chronographen (Valjoux 7733/7734), Watertrip Diver, Festa, Monza Automatik", buy: "15 – 80 €", sell: "80 – 350 € (Chronos 400–900 €)", tip: "Riesen-Geheimtipp! Viele Verkäufer kennen den Wert der verbauten Schweizer ETA/Valjoux-Werke nicht." },
  { name: "Laco & Stowa", origin: "Deutschland", cat: "de", models: "50er/60er Laco Sport/Duromat, Stowa Seatime Diver, historische 1940er B-Uhren", buy: "20 – 60 €", sell: "70 – 220 € (1940er B-Uhr > 1.500 €)", tip: "Bei angeblichen 1940er Militäruhren höchste Fälschungsgefahr (oft umgebaute Taschenuhren)!" },
  { name: "A. Lange & Söhne / Union Glashütte", origin: "Deutschland", cat: "luxus", models: "Antike 585/750 Gold-Taschenuhren mit Glashütter 3/4-Platine", buy: "Stark variabel", sell: "2.000 – 15.000 €+", tip: "FALLE: Steht 'System Glashütte' drauf, ist es eine Schweizer Nachahmung (Silber nur 80–250 €)!" },
  { name: "Hanhart / Tutima / Sinn", origin: "Deutschland", cat: "luxus", models: "Hanhart Flieger-Chronos & Stoppuhren, Sinn 103/142/156 Einsatzuhren", buy: "50 – 500 €", sell: "Stoppuhr 80–250 € | Sinn/Chrono 900–5.000 €+", tip: "Auch mechanische Hanhart-Handstoppuhren aus Kisten bringen schnell 100–250 €!" },
  { name: "Anker / Bifora / ZentRa / Kienzle", origin: "Deutschland", cat: "de", models: "Standard-Handaufzug (günstig) vs. 585er Goldgehäuse, Diver & Chronographen", buy: "10 – 40 €", sell: "25 – 350 €+ (je nach Gold/Chrono)", tip: "Auf jedem deutschen Flohmarkt! Einfache Stiftanker liegen lassen — gezielt nach 585er Gold oder Chronos schauen." },
  { name: "Omega", origin: "Schweiz", cat: "ch", models: "Genève, Seamaster (Automatik/Cosmic), Constellation, De Ville (Kal. 562/565/601)", buy: "120 – 300 €", sell: "Genève 300–600 € | Seamaster 500–1.200 €", tip: "PROFI-TRICK: 10x-Lupe genau in die Plexiglas-Mitte richten — Original-Gläser haben ein winziges Ω-Zeichen!" },
  { name: "Tissot", origin: "Schweiz", cat: "ch", models: "Seastar, PR 516 / GL (Rennsport), Visodate, Navigator", buy: "25 – 75 €", sell: "80 – 380 €", tip: "Edelstahlgehäuse und signierte 'T'-Krone bringen deutlich höhere eBay-Preise als abgeriebene Vergoldungen." },
  { name: "Certina", origin: "Schweiz", cat: "ch", models: "Certina DS & DS-2 (Double Security, Kal. 25-651), PH200M Diver, Blue Ribbon", buy: "40 – 110 €", sell: "150 – 380 € (Diver/Chrono > 1.000 €)", tip: "ERKENNUNGSZEICHEN: Die geprägte Schildkröte auf dem Edelstahlboden ist ein sofortiges Qualitätsmerkmal!" },
  { name: "Longines", origin: "Schweiz", cat: "ch", models: "Flagship, Conquest, Admiral, Kaliber 30L, 585/750 Gold-Dresswatches", buy: "80 – 220 €", sell: "250 – 800 €+ (Gold/Chrono höher)", tip: "Geflügeltes Stundenglas-Logo. Achte mit der Lupe auf Redials (neu bedruckte Blätter kommen häufiger vor)." },
  { name: "Zenith", origin: "Schweiz", cat: "ch", models: "Respirator, Sporto, Defy, klassische 50er/60er Automatik- & Handaufzugsuhren", buy: "80 – 220 €", sell: "300 – 900 €+ (El Primero weit höher)", tip: "Fünfzackiger Stern als Logo. Von Flohmarkt-Laien oft unterschätzt!" },
  { name: "IWC Schaffhausen", origin: "Schweiz", cat: "luxus", models: "Kaliber 89 (Handaufzug), Kal. 853/854 Automatik, Ingenieur, Yacht Club, Taschenuhren", buy: "300 – 700 €", sell: "800 – 2.500 €+ (Gold höher)", tip: "PROFI-TRICK: Oft steht nur 'International Watch Co.' in Schreibschrift drauf — + winziger FISCH auf der Krone!" },
  { name: "Tudor & Rolex", origin: "Schweiz", cat: "luxus", models: "Tudor Oyster / Oyster Prince / Rosen-Logo ('Case by Rolex Geneva')", buy: "250 – 600 €", sell: "Tudor 900 – 3.500 €+", tip: "99 % aller Flohmarkt-Rolex sind Fakes! Aber TUDOR kennen viele Verkäufer nicht — echter Geheimtipp!" },
  { name: "Heuer (vor TAG Heuer!) & Breitling", origin: "Schweiz", cat: "luxus", models: "Heuer Carrera, Autavia, Handstoppuhren; Breitling Navitimer, Top Time, Sprint", buy: "Stoppuhr 40€ | Chrono 400€+", sell: "Stoppuhr 120–400 € | Chrono 1.500–8.000 €+", tip: "Bei Breitling-Fakes funktionieren die Stopp-Drücker nicht oder verstellen nur das Datum!" },
  { name: "Rado", origin: "Schweiz", cat: "ch", models: "Golden Horse, Green Horse, DiaStar (Hartmetall), Captain Cook", buy: "40 – 140 €", sell: "150 – 550 €+", tip: "ANKER-TEST: Bei mechanischen Rado-Automaten dreht sich der winzige Anker bei 12 Uhr frei mit, wenn man sie kippt!" },
  { name: "Oris", origin: "Schweiz", cat: "ch", models: "Pointer Date (Zeigerdatum), Chronoris, Big Crown", buy: "40 – 140 €", sell: "180 – 800 €", tip: "MUMBAI-FALLE: Bunte 'Oris 17 Jewels' mit grellem Zifferblatt sind oft billige Indien-Basteluhren (Wert max. 25 €)!" },
  { name: "Enicar", origin: "Schweiz", cat: "ch", models: "Sherpa, Star Jewels, Ocean Pearl (Saturn-Logo)", buy: "40 – 140 €", sell: "150 – 900 €+", tip: "Extrem gefragte Sammlermarke! Sofort stehen bleiben, wenn du das Saturn-Logo siehst." },
  { name: "Eterna / Eterna-Matic", origin: "Schweiz", cat: "ch", models: "Eterna-Matic (5-Punkte-Logo!), KonTiki Taucher- & Sportuhren", buy: "50 – 150 €", sell: "180 – 1.200 €", tip: "Erfinder des Kugellager-Rotors (symbolisiert durch die 5 kleinen Punkte auf dem Blatt)." },
  { name: "Mido", origin: "Schweiz", cat: "ch", models: "Multifort, Commander, Ocean Star (oft Einschalengehäuse)", buy: "35 – 100 €", sell: "120 – 420 €", tip: "Sehr robuste Schweizer Qualitätsuhren mit stabiler Nachfrage auf eBay." },
  { name: "Nivada (Grenchen)", origin: "Schweiz", cat: "ch", models: "Antarctic, Depthmaster, Chronomaster Aviator Sea Diver", buy: "40 – 150 €", sell: "150 – 1.500 €+", tip: "Chronographen von Nivada gehören zu den teuersten Geheimtipps überhaupt." },
  { name: "Doxa", origin: "Schweiz", cat: "ch", models: "50er/60er Dresswatches, Grafic, legendäre Doxa Sub 300 (oranges Blatt!)", buy: "25 – 100 €", sell: "80 – 250 € (Sub 300 > 1.500 €)", tip: "Eine alte orangefarbene Doxa Sub 300 auf dem Flohmarkt ist ein absoluter Hauptgewinn!" },
  { name: "Universal Genève", origin: "Schweiz", cat: "luxus", models: "Polerouter (Microtor-Automatik!), Compax & Tri-Compax Chronographen", buy: "100 – 400 €", sell: "600 – 6.000 €+", tip: "RIESEN-GEHEIMTIPP: Der Name klingt für Laien schlicht, aber Sammler zahlen Spitzenpreise!" },
  { name: "Jaeger-LeCoultre (JLC)", origin: "Schweiz", cat: "luxus", models: "Memovox (Wecker), Reverso, Futurematic, Atmos-Tischuhren", buy: "300 – 800 €", sell: "900 – 5.000 €+", tip: "Absolute Uhrmacher-Elite. Auch auf antike verglaste Atmos-Tischuhren achten!" },
  { name: "Patek Philippe / Vacheron / Audemars", origin: "Schweiz", cat: "luxus", models: "Die 'Heilige Dreifaltigkeit' der Schweizer Uhrmacherei", buy: "Nur mit 100% Prüfung!", sell: "5.000 – 50.000 €+", tip: "Auf Flohmärkten extrem hohe Fake-Gefahr — bei echten Erbstücken aber sofort fünfstellig!" },
  { name: "Movado / Hamilton / Favre-Leuba", origin: "CH / USA", cat: "ch", models: "Movado Kingmatic, Hamilton Khaki/Ventura, Favre-Leuba Sea Chief/Bivouac", buy: "40 – 140 €", sell: "120 – 1.000 €+", tip: "Achtung bei Favre-Leuba: Häufig bunte Mumbai Specials im Umlauf — Schrift mit Lupe prüfen!" },
  { name: "Roamer / BWC / Lip / Yema", origin: "CH / DE / FR", cat: "ch", models: "Roamer Anfibio, BWC Chrono, Lip Nautic-Ski, Yema Superman / Rallygraf", buy: "30 – 120 €", sell: "80 – 1.800 € (Yema Top!)", tip: "Französische Vintage-Sportuhren (Yema & Lip) erzielen bei Sammlern Spitzenpreise." },
  { name: "Seiko Vintage", origin: "Japan", cat: "jp", models: "Seiko 5 (30–110 €), Lord Matic Kal. 5606 (150–350 €), 6139/6138 Chrono & King Seiko (350–900 €+)", buy: "Seiko 5: 15€ | LM/Chrono: 50–150€", sell: "40 – 900 €+", tip: "MUMBAI-WARNUNG bei Seiko 5! Prüfe die 8-stellige Bodennummer und meide grell lackierte Blätter." },
  { name: "Citizen & Orient Vintage", origin: "Japan", cat: "jp", models: "Citizen Bullhead Chrono (8110A), Challenge Diver; Orient King Diver & Weekly Auto", buy: "20 – 90 €", sell: "60 – 480 €", tip: "Normale Quarz-Modelle liegen lassen — gezielt nach mechanischen Automatik-Chronos & Divern suchen!" },
  { name: "Poljot & Raketa (UdSSR)", origin: "UdSSR / Russland", cat: "jp", models: "Poljot 3133 Chronograph (150–400 €!), Poljot Signal Wecker, Raketa 'Big Zero' & 24h", buy: "10 – 120 €", sell: "30 – 400 €", tip: "Auf 'СДЕЛАНО В СССР' (Made in USSR) achten. Einfache Handaufzug-Poljots liegen bei 20–50 €." },
  { name: "Vostok (Wostok)", origin: "UdSSR / Russland", cat: "jp", models: "Amphibia (Taucheruhr) & Komandirskie (Militär-Design)", buy: "15 – 40 €", sell: "40 – 130 €", tip: "Sehr beliebt bei Einsteigern, extrem robust und leicht weiterzuverkaufen." },
  { name: "Bulova (Accutron)", origin: "USA / CH", cat: "ch", models: "Accutron Spaceview (offenes grünes Werk!), Accutron 214/218, Snorkel Diver", buy: "50 – 180 €", sell: "200 – 900 €+", tip: "SUMM-TEST: Eine echte Bulova Accutron Stimmgabeluhr tickt nicht — sie SUMMT leise am Ohr!" },
  { name: "Waltham & Elgin (Taschenuhren)", origin: "USA", cat: "ch", models: "Klassische amerikanische Taschenuhren (besonders 17–21 Jewels Railroad Grade)", buy: "25 – 90 €", sell: "70 – 400 €+", tip: "Hochwertige Ankerwerke, besonders gesucht mit massiven Gold- oder guten Gold-Filled-Gehäusen." }
];

const PUNZEN_DATA = [
  { id: "585", label: "585 / 14K", status: "green", title: "14 Karat MASSIVGOLD (58,5 % Feingold)", text: "Echter Gold-Jackpot! Allein der Materialwert eines Herrengehäuses liegt oft bei 200–500 €+, bei Gold-Taschenuhren 350–800 €+. Achte darauf, ob der innere Staubdeckel auch gestempelt ist!" },
  { id: "750", label: "750 / 18K", status: "green", title: "18 Karat MASSIVGOLD (75,0 % Feingold)", text: "Luxusklasse! Sehr häufig bei Omega, IWC, Longines und hochwertigen Schweizer Taschenuhren. Enormer Mindestwert allein durch das reine Goldgewicht." },
  { id: "333", label: "333 / 8K", status: "green", title: "8 Karat MASSIVGOLD (33,3 % Feingold)", text: "Typisch deutscher Goldstempel (besonders bei 50er/60er Damenuhren). Echter Edelmetallwert — lohnt sich bei günstigen Flohmarktpreisen fast immer!" },
  { id: "800", label: "800 + Halbmond & Krone", status: "amber", title: "Deutsches ECHTSILBER (80 % Feinsilber)", text: "Klassiker bei antiken Taschenuhren (ab 1888). Defekt / Zylinderhemmung: nur ca. 20–40 € Silberwert. Laufend mit Ankerhemmung: 60–150 €+." },
  { id: "ch_gold", label: "Eichhörnchen / Helvetia", status: "green", title: "Schweizer MASSIVGOLD-Punzen", text: "Eichhörnchen = 14K (585) Gold. Helvetia-Kopf (Frauenkopf) = 18K (750) Gold. Bernhardinerkopf = Schweizer Gold ab 1995. Immer hochwertig!" },
  { id: "plaque", label: "10µ / 20µ / Plaqué / G.F.", status: "red", title: "NUR VERGOLDET (Kein Massivgold!)", text: "Hauchdünne Goldauflage (0,01–0,02 mm) auf Messing/Stahl. Materialwert Gold = praktisch 0 €. Bezahle niemals Goldpreise für Plaqué, Doublé oder Gold Filled (G.F.)!" },
  { id: "steel", label: "Edelstahlboden / Steel Back", status: "red", title: "KEIN Massivgold!", text: "Wenn der Boden aus Edelstahl besteht, ist das goldfarbene Gehäuse zu 99,9 % nur vergoldet. Echte Golduhren haben auch einen gestempelten Goldboden." },
  { id: "metal", label: "Métal / Cuivre / Alpaca", status: "red", title: "Unedles Metall (Staubdeckel-Falle!)", text: "Steht dies auf dem inneren Deckel einer Gold- oder Silber-Taschenuhr, besteht dieser Deckel aus Messing — niemals beim Goldgewicht mitrechnen!" },
  { id: "omega", label: "Omega Ω im Plexiglas", status: "green", title: "Original-Omega Echtheitsmerkmal!", text: "Halte die 10x-Lupe genau über die Mitte des Plexiglases: Ein mikroskopisch kleines eingeprägtes Ω bestätigt ein echtes Original-Omega-Glas!" },
  { id: "certina", label: "Certina Schildkröte", status: "green", title: "Certina DS (Double Security)", text: "Die geprägte Schildkröte auf dem Stahlboden zeigt die begehrte, stoßgeschützte DS-Kultserie (eBay „Verkauft“ meist 150–380 €+, Diver > 1.000 €)." },
  { id: "iwc", label: "IWC Fisch-Krone", status: "green", title: "Original Vintage-IWC Merkmal!", text: "Ein winziges Fisch-Symbol auf der seitlichen Krone ist das klassische Zeichen wasserdichter Vintage-Uhren von IWC Schaffhausen." },
  { id: "rado", label: "Rado Drehbarer Anker", status: "green", title: "Rado Automatik-Test", text: "Bei echten mechanischen Rado-Uhren dreht sich das kleine Anker-Symbol bei 12 Uhr frei mit, wenn man die Uhr kippt!" }
];

const CHECK_QUESTIONS = [
  { id: "q1", step: "1. Antrieb (0–15 Sek.)", text: "Läuft die Uhr beim Schütteln/Aufziehen an UND gleitet der Sekundenzeiger flüssig (Mechanik)?", good: "yes", ko: false },
  { id: "q2", step: "2. Fake-Alarm (15–25 Sek.)", text: "Steht 'Automatic' drauf, aber der Zeiger springt hart im 1-Sekunden-Takt?", good: "no", ko: true },
  { id: "q3", step: "3. Gehäuse & Gold (25–35 Sek.)", text: "Blättert an den Kanten Chrom/Gold ab oder zeigt die Uhr grünen Rost an der Zeigerachse?", good: "no", ko: true },
  { id: "q4", step: "4. Krone & Datum (35–45 Sek.)", text: "Lassen sich die Zeiger sauber drehen (ohne Schleifen) und hat die Handaufzugs-Krone normalen Widerstand?", good: "yes", ko: false },
  { id: "q5", step: "5. Lupen-Check (45–55 Sek.)", text: "Ist der Zifferblatt-Druck gestochen scharf (kein grelles 'Mumbai Special' / schlechtes Redial)?", good: "yes", ko: false },
  { id: "q6", step: "6. Preis-Formel (55–60 Sek.)", text: "Liegt der Preis deutlich unter dem eBay-'Verkauft'-Wert (nach Abzug möglicher Reparaturen)?", good: "yes", ko: false }
];

const HANDBOOK_CHAPTERS = [
  {
    title: "01. Grundausrüstung unter 25 €",
    html: `<p>Mit weniger als 25 € bist du 95 % aller Flohmarkt-Besucher weit voraus:</p>
    <ul>
      <li><strong>10x Uhrmacherlupe (10–20 €):</strong> Unverzichtbar für Punzen (585, 800, 20µ), Redials und das Omega-Glas-Logo.</li>
      <li><strong>Kleiner Neodym-Magnet (3 €):</strong> Echtes Gold, Silber und Messing sind <strong>niemals magnetisch</strong>! (Niemals direkt ans laufende Werk halten!)</li>
      <li><strong>Smartphone + 2 Apps:</strong> eBay-App (Filter „Verkaufte Artikel“) + Google Lens.</li>
      <li><strong>Kleines Bargeld (5€, 10€, 20€):</strong> Niemals beim 25€-Deal mit einem 100€-Schein zahlen!</li>
    </ul>`
  },
  {
    title: "02. Mechanik verstehen in 5 Minuten",
    html: `<p><strong>Automatik (Rotor-Uhr):</strong> Sanft am Ohr schwenken — du hörst das weiche Surren des halbkreisförmigen Rotors.</p>
    <p><strong>Handaufzug:</strong> Über die Krone aufziehen (feines Klicken bis zum sanften Anschlag — niemals überdrehen!).</p>
    <p><strong>Sekundenzeiger-Test:</strong> Mechanik <strong>gleitet</strong> (5–8 Schritte/Sek.). Quarz <strong>springt</strong> 1x pro Sekunde.</p>
    <p><strong>Lagersteine (Jewels):</strong> 0–7 Jewels = einfaches Stiftankerwerk (meist 10–30 €). 15–17 Jewels = guter Handaufzug. 21–30 Jewels = typische Automatik.</p>`
  },
  {
    title: "03. Der 60-Sekunden-Flohmarkt-Check",
    html: `<ul>
      <li><strong>0–10 Sek. Haptik:</strong> Wertiges Gewicht? Plexiglas-Kratzer sind egal (für 5 € mit PolyWatch polierbar!).</li>
      <li><strong>10–20 Sek. Antrieb:</strong> 5–8x sanft schwenken oder 3–4x aufziehen. Klappert der Rotor hart? Dreht Krone leer durch? → Warnsignal!</li>
      <li><strong>20–30 Sek. Krone & Datum:</strong> Zeiger über 12 Uhr drehen. <em>Achtung:</em> Niemals Datums-Schnellverstellung zwischen 21:00 und 03:00 Uhr nutzen!</li>
      <li><strong>30–40 Sek. 10x-Lupe:</strong> Scharfe Schrift? Kein Rost/Wasserschaden am Zifferblatt?</li>
      <li><strong>40–50 Sek. Punzen:</strong> Boden und Hörner nach 585, 750, 800 oder 20µ absuchen.</li>
      <li><strong>50–60 Sek. Preischeck:</strong> eBay „Verkaufte Artikel“ prüfen und Kauf-Formel anwenden!</li>
    </ul>`
  },
  {
    title: "04. Plaqué vs. Echtgold & Silber (Punzen)",
    html: `<p><strong>Massivgold:</strong> 333 (8K), 585 (14K / Schweizer Eichhörnchen), 750 (18K / Schweizer Helvetia-Kopf). Bleibt auch bei tiefen Kratzern goldfarben!</p>
    <p><strong>Echtsilber:</strong> 800, 835, 925 + deutsches Reichsstempelzeichen <strong>Halbmond & Krone</strong>.</p>
    <p><strong>Nur vergoldet (0 € Goldwert!):</strong> 10µ, 20µ, Plaqué, Doublé, G.F. (Gold Filled), Edelstahlboden / Stainless Steel Back.</p>
    <p><strong>Staubdeckel-Trick:</strong> Bei Taschenuhren steht innen oft „Métal“ oder „Cuivre“ — dieser innere Deckel ist Messing, kein Gold!</p>`
  },
  {
    title: "05. Fakes, Redials & Mumbai Specials",
    html: `<ul>
      <li><strong>Plumpe Fakes:</strong> „Automatic“ auf dem Blatt, aber springender Quarzzeiger; abblätterndes Chrom; glatter Boden statt Relief.</li>
      <li><strong>Mumbai Specials (Indien):</strong> Grell-bunte, frisch lackierte Blätter (oft Oris, Seiko 5, Favre-Leuba, HMT) mit dicker, schiefer Schrift.</li>
      <li><strong>Redials:</strong> Neu bedruckte Zifferblätter halbieren den Sammlerwert oft um 50 %+.</li>
      <li><strong>Frankenwatches:</strong> Zusammengewürfelte Teile aus verschiedenen Jahrzehnten (z. B. nagelneue Zeiger auf stark gealtertem Blatt).</li>
    </ul>`
  },
  {
    title: "06. Das 35+ Marken-Lexikon (Nutze auch Menüpunkt 1!)",
    html: `<p>Alle 35+ Marken mit Kaufzielen, eBay-„Verkauft“-Werten und geheimen Tricks findest du direkt durchsuchbar im Startmenü unter <strong>„🔍 Marken-Check (35+ Marken)“</strong>!</p>
    <p><strong>Die 5 wichtigsten Merksätze:</strong> GUB Glashütte (130–350 €+) ≠ Ruhla (10–30 €) &bull; Omega hat oft ein winziges Ω im Plexiglas &bull; Certina DS hat die Schildkröte am Boden &bull; Rado Automatik hat den drehbaren Anker &bull; Tudor ist die oft unerkannte Rolex-Schwestermarke!</p>`
  },
  {
    title: "07. Antike Taschenuhren richtig bewerten",
    html: `<p><strong>Zylinderhemmung („Cylindre 10 Rubis“):</strong> Einfache Massenware, kaum reparierbar. Defekte 800er Silber-Uhr = nur ca. 20–40 € Silberwert.</p>
    <p><strong>Ankerhemmung („Ancre / 15–17 Rubis“):</strong> Hochwertig und wartbar! Laufende 800er Silber-Uhr = 60–150 €+. Massive 585/750 Gold-Taschenuhren starten allein durchs Goldgewicht bei 350–800 €+ (Spitzenmarken IWC/Lange weit darüber!).</p>
    <p><strong>Emaille-Test:</strong> Blatt schräg ins Licht halten — feine Haarrisse drücken den Wert um 30–50 %.</p>`
  },
  {
    title: "08. Die Revisions-Falle & Kauf-Formel",
    html: `<p><strong>Echte Uhrmacher-Kosten in Deutschland:</strong> Plexiglas selbst polieren = 5 € &bull; Neues Lederband = 15 € &bull; Vollrevision Handaufzug = 150–250 € &bull; Automatik = 200–350 € &bull; Chronograph = 350–600 €+.</p>
    <p><strong>Schatzjäger-Formel:</strong> Max. Preis = (eBay „Verkauft“ &times; 0,85) &minus; Reparatur &minus; Gewinnpuffer. Nutze dazu direkt unseren <strong>„💶 Gewinn-Rechner“</strong> im Hauptmenü!</p>
    <p><em>Merksatz:</em> „Muss nur mal gereinigt werden“ bedeutet beim Einkauf immer: <strong>als defekt rechnen!</strong></p>`
  },
  {
    title: "09. Verhandeln & auf eBay verkaufen",
    html: `<ul>
      <li><strong>Ruhig bleiben:</strong> Niemals begeistert aussehen, wenn du einen Schatz erkennst!</li>
      <li><strong>Freundlich handeln:</strong> Mängel sachlich ansprechen („Das Glas ist verkratzt und das Werk ungetestet — bei 35 € nehme ich das Risiko gern auf mich“).</li>
      <li><strong>eBay-Verkaufs-Booster:</strong> Tageslichtfotos ohne Blitz + <strong>Foto vom offenen Uhrwerk</strong> (bringt 20–40 % mehr Gebote!) + ehrlicher Hinweis „Servicehistorie unbekannt“.</li>
    </ul>`
  },
  {
    title: "10. „Müll oder Wertvoll?“ — 3 Praxis-Tests",
    html: `<p><strong>Fall 1:</strong> Glänzende 45€-Omega Seamaster, Zeiger springt im 1-Sek.-Takt, Gold blättert am Horn silbern ab.<br /><strong>Lösung:</strong> <span style="color:#EF4444;font-weight:700;">100 % FAKE! Sofort liegen lassen (45 € gespart!).</span></p>
    <p><strong>Fall 2:</strong> Stark verkratzte 40€-Uhr „Glashütte Spezimatic 26 Rubis“, läuft beim Schütteln flüssig an.<br /><strong>Lösung:</strong> <span style="color:#22C55E;font-weight:700;">SOFORT KAUFEN! Glas polieren (2 €) + Band (12 €) → eBay-Wert 180–260 €!</span></p>
    <p><strong>Fall 3:</strong> 95€-Silber-Taschenuhr (800), Haarriss im Blatt, Krone blockiert, innen „Métal — Cylindre 10 Rubis“.<br /><strong>Lösung:</strong> <span style="color:#F59E0B;font-weight:700;">LIEGEN LASSEN (oder max. 25 €)! Wert nur ca. 25–35 €.</span></p>`
  }
];
