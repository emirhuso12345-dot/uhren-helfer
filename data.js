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
    title: "00. Die 5 Goldenen Gesetze & Rechtlicher Hinweis",
    html: `<p><strong>Willkommen bei „Die Schatzjäger“!</strong> Dieses Handbuch ist dein praktisches Werkzeug für den echten Flohmarkt-Tisch. Wenn du dadurch nur eine einzige Fälschung liegen lässt oder einen Geheimtipp erkennst, hat es sich vielfach bezahlt gemacht.</p>
    <ol>
      <li><strong>Die „Zu-gut-um-wahr-zu-sein“-Regel:</strong> Glänzt eine angebliche Rolex, Breitling oder goldene Omega für 30 € auf einem Trödeltisch, ist sie zu 99,9 % eine Fälschung. Echte Schätze liegen fast immer bei unscheinbaren, staubigen Uhren.</li>
      <li><strong>Haushaltsauflöser schlagen Ramschhändler:</strong> Bei Händlern mit 500 sortierten Quarzuhren sind die Rosinen längst rausgepickt. Die besten Funde liegen bei Privatverkäufern, Erben und gemischten Haushaltsauflösungen.</li>
      <li><strong>Niemals unter Zeitdruck kaufen:</strong> Wenn ein Verkäufer drängt („Gleich kommt ein anderer Interessent“), lege die Uhr ruhig hin. Echte Schnäppchen halten eine 60-Sekunden-Prüfung aus.</li>
      <li><strong>Rechne immer nach dem „Verkauft“-Preis:</strong> Was andere auf eBay <em>verlangen</em>, ist irrelevant. Entscheidend ist nur, wofür identische Uhren tatsächlich <em>verkauft</em> wurden.</li>
      <li><strong>Zustand und Werk schlagen den Markennamen:</strong> Eine makellose, laufende <em>Certina DS</em> für 35 € ist ein besserer Kauf als eine halb zerstörte, rostige <em>Omega</em> für 180 €.</li>
    </ol>
    <p style="font-size:0.8rem;color:var(--muted);margin-top:10px;"><strong>Hinweis &amp; Markenrecht:</strong> Alle genannten Markennamen sind Eigentum der jeweiligen Rechteinhaber und dienen ausschließlich der sachlichen Aufklärung in diesem unabhängigen Ratgeber. Alle Marktpreise sind unverbindliche Orientierungswerte (DACH). Nur für den privaten Gebrauch — Weitergabe untersagt.</p>`
  },
  {
    title: "01. Grundausrüstung unter 25 €",
    html: `<p>Auf dem Flohmarkt entscheidet oft ein winziges Detail von 0,5 mm über 15 € oder 450 €. Mit unter 25 € bist du 95 % aller Besucher voraus:</p>
    <table class="mini-tbl">
      <tr><th>Werkzeug</th><th>Preis</th><th>Warum unverzichtbar?</th></tr>
      <tr><td><strong>10x Uhrmacherlupe</strong></td><td>10–20 €</td><td>Für Punzen (585, 800, 20µ), Redials &amp; das Omega-Glas-Logo. Tipp: Klapp-Lupe mit LED!</td></tr>
      <tr><td><strong>Neodym-Magnet</strong></td><td>2–5 €</td><td>Echtes Gold, Silber &amp; Messing sind <strong>niemals magnetisch</strong>! (Nicht ans laufende Werk halten!)</td></tr>
      <tr><td><strong>Smartphone + 2 Apps</strong></td><td>0 €</td><td>eBay-App (Filter „Verkaufte Artikel“) + Google Lens + diese Offline-App.</td></tr>
      <tr><td><strong>Mikrofasertuch</strong></td><td>1–2 €</td><td>Wischt Staub von Gravuren &amp; Punzen und zeigt Respekt vor der Ware.</td></tr>
      <tr><td><strong>Kleines Bargeld</strong></td><td>5/10/20€</td><td>Wer bei einem 25€-Deal mit 100 € zahlt, zerstört seine Verhandlungsposition!</td></tr>
    </table>
    <p><strong>Wichtig:</strong> Versuche <strong>niemals ohne Erlaubnis</strong>, einen Uhrendeckel mit einem Messer aufzuhebeln! Frage höflich: <em>„Darf ich kurz vorsichtig nach dem Werk schauen?“</em></p>`
  },
  {
    title: "02. Mechanik verstehen in 5 Minuten",
    html: `<img class="app-photo" src="./photo_mechanism.jpg" alt="Mechanisches Automatikwerk" />
    <div class="trick-svg-box">
      <svg viewBox="0 0 520 135" xmlns="http://www.w3.org/2000/svg">
        <g font-family="Segoe UI, Arial, sans-serif">
          <rect x="6" y="6" width="246" height="122" rx="8" fill="#103321" stroke="#22C55E" stroke-width="1.5"/>
          <text x="129" y="28" text-anchor="middle" fill="#86EFAC" font-size="13" font-weight="800">MECHANIK (GLEITEND ✓)</text>
          <circle cx="129" cy="72" r="28" fill="#171F2E" stroke="#E7BC60" stroke-width="2"/>
          <line x1="129" y1="72" x2="147" y2="55" stroke="#86EFAC" stroke-width="2.5" stroke-linecap="round"/>
          <line x1="129" y1="72" x2="151" y2="62" stroke="#86EFAC" stroke-width="1.5" stroke-opacity="0.55"/>
          <line x1="129" y1="72" x2="153" y2="69" stroke="#86EFAC" stroke-width="1.5" stroke-opacity="0.3"/>
          <text x="129" y="116" text-anchor="middle" fill="#E2E8F0" font-size="10.5">5–8 Schritte/Sek. • „Tik-tik-tik-tik“</text>

          <rect x="268" y="6" width="246" height="122" rx="8" fill="#3D1418" stroke="#EF4444" stroke-width="1.5"/>
          <text x="391" y="28" text-anchor="middle" fill="#FCA5A5" font-size="13" font-weight="800">QUARZ (SPRINGEND ✗)</text>
          <circle cx="391" cy="72" r="28" fill="#171F2E" stroke="#94A3B8" stroke-width="2"/>
          <line x1="391" y1="72" x2="391" y2="48" stroke="#FCA5A5" stroke-width="2.5" stroke-linecap="round"/>
          <text x="408" y="60" fill="#FCA5A5" font-size="11" font-weight="800">1s!</text>
          <text x="391" y="116" text-anchor="middle" fill="#E2E8F0" font-size="10.5">Harter 1-Sekunden-Sprung (Batterie)</text>
        </g>
      </svg>
      <div class="trick-caption">Der 2-Sekunden-Trick: Gleitet der Zeiger flüssig, hast du eine echte mechanische Uhr in der Hand!</div>
    </div>
    <p><strong>1. Automatik („Sallamalı“ / Rotor-Uhr):</strong> Besitzt im Inneren ein bewegliches Halbkreis-Gewicht (Rotor). Halte die Uhr ans Ohr und schwenke sie sanft — du hörst das weiche Surren. Auf dem Blatt steht oft <em>Automatic / Selfwinding</em>.</p>
    <p><strong>2. Handaufzug:</strong> Wird täglich über die Krone aufgezogen. Drehst du im Uhrzeigersinn, spürst du ein feines Klicken bis zum sanften Anschlag (Vollaufzug). <strong>Niemals mit Gewalt überdrehen!</strong></p>
    <p><strong>3. Sekundenzeiger-Test (2 Sekunden):</strong> Mechanik <strong>gleitet</strong> flüssig (5–8 Schritte/Sek.). Quarz (Batterie) <strong>springt</strong> hart 1x pro Sekunde. <em>Seltene Ausnahmen:</em> Frühe 70er Quarz-Ikonen oder <em>Bulova Accutron</em> (summt statt zu ticken!).</p>
    <table class="mini-tbl">
      <tr><th>Angabe</th><th>Bedeutung</th><th>Bewertung</th></tr>
      <tr><td><strong>0–7 Jewels</strong></td><td>Einfaches Stiftankerwerk (z. B. Ruhla)</td><td>Meist liegen lassen (10–30 €)</td></tr>
      <tr><td><strong>15–17 Jewels</strong></td><td>Hochwertiger Handaufzug (Ankerwerk)</td><td>Solide Qualität, wartbar</td></tr>
      <tr><td><strong>21–30 Jewels</strong></td><td>Klassische Automatik mit Rotorlagern</td><td>Sehr begehrt bei Sammlern!</td></tr>
    </table>`
  },
  {
    title: "03. Der 60-Sekunden-Flohmarkt-Check",
    html: `<img class="app-photo" src="./photo_flohmarkt_check.jpg" alt="10x Lupe Flohmarkt Check" />
    <div class="trick-svg-box">
      <svg viewBox="0 0 520 140" xmlns="http://www.w3.org/2000/svg">
        <g font-family="Segoe UI, Arial, sans-serif">
          <circle cx="88" cy="70" r="54" fill="#1B2333" stroke="#E7BC60" stroke-width="2.5"/>
          <!-- Red Danger Wedge 21:00 to 03:00 (top half) -->
          <path d="M88,70 L34,70 A54,54 0 0,1 142,70 Z" fill="rgba(239,68,68,0.42)"/>
          <text x="88" y="34" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="800">12</text>
          <text x="132" y="74" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="800">3</text>
          <text x="88" y="116" text-anchor="middle" fill="#94A3B8" font-size="11" font-weight="700">6</text>
          <text x="44" y="74" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="800">9</text>
          <text x="88" y="57" text-anchor="middle" fill="#FCA5A5" font-size="10" font-weight="800">SPERRZONE</text>

          <text x="165" y="32" fill="#FCA5A5" font-size="13.5" font-weight="800">⚠️ DATUMS-TRICK (21:00 – 03:00 UHR)</text>
          <text x="165" y="56" fill="#F8FAFC" font-size="11.5">Nutze NIEMALS die Datums-Schnellverstellung,</text>
          <text x="165" y="74" fill="#F8FAFC" font-size="11.5">wenn die Zeiger oben (21 bis 3 Uhr) stehen!</text>
          <text x="165" y="98" fill="#86EFAC" font-size="11.5" font-weight="700">✓ Profi-Lösung: Zeiger erst auf 6:30 Uhr drehen,</text>
          <text x="165" y="116" fill="#86EFAC" font-size="11.5" font-weight="700">dann Datum testen — so bricht kein Zahnrad!</text>
        </g>
      </svg>
    </div>
    <p>Arbeite diese 6 Schritte ruhig am Stand ab (oder nutze direkt den interaktiven <strong>⏱️ 60-Sekunden-Check</strong> im Hauptmenü):</p>
    <ul>
      <li><strong>Schritt 1 (0–10 Sek.) Haptik:</strong> Wertiges Gewicht? Blättert Chrom an den Hörnern ab? <em>Plexiglas-Kratzer sind kein Problem</em> — die polierst du für 5 € mit PolyWatch raus!</li>
      <li><strong>Schritt 2 (10–20 Sek.) Antrieb:</strong> Automatik 5–8x in einer Acht schwenken; Handaufzug 3–4x aufziehen. Klappert der Rotor hart oder dreht die Krone leer durch? → Sofort Preis drücken oder liegen lassen!</li>
      <li><strong>Schritt 3 (20–30 Sek.) Krone &amp; Datum:</strong> Zeiger über 12 Uhr drehen: Schaltet das Datum? Schleifen die Zeiger? <em>Profi-Warnung:</em> Niemals Datums-Schnellverstellung zwischen 21:00 und 03:00 Uhr nutzen!</li>
      <li><strong>Schritt 4 (30–40 Sek.) 10x-Lupe:</strong> Ein kaputtes Zifferblatt (Wasserschaden, Blasen, Rost an Zeigern) ist der Wertkiller Nr. 1!</li>
      <li><strong>Schritt 5 (40–50 Sek.) Punzen &amp; Boden:</strong> Boden, Hörner &amp; Schließe nach 585, 750, 800 oder 20µ absuchen.</li>
      <li><strong>Schritt 6 (50–60 Sek.) Preischeck:</strong> eBay „Verkaufte Artikel“ minus Reparatur = dein Maximalgebot!</li>
    </ul>`
  },
  {
    title: "04. Plaqué vs. Echtgold & Silber (Punzen)",
    html: `<div class="trick-svg-box">
      <svg viewBox="0 0 520 265" xmlns="http://www.w3.org/2000/svg">
        <g font-family="Segoe UI, Arial, sans-serif">
          <!-- Plaqué vs Massivgold Cross Section -->
          <rect x="6" y="6" width="246" height="106" rx="7" fill="#3D1418" stroke="#EF4444" stroke-width="1.3"/>
          <text x="129" y="24" text-anchor="middle" fill="#FCA5A5" font-size="11.5" font-weight="800">PLAQUÉ / 20µ (NUR VERGOLDET)</text>
          <rect x="24" y="34" width="210" height="6" fill="#E7BC60"/>
          <rect x="24" y="40" width="210" height="24" fill="#64748B"/>
          <rect x="24" y="64" width="210" height="6" fill="#E7BC60"/>
          <text x="129" y="56" text-anchor="middle" fill="#FFFFFF" font-size="9.5" font-weight="700">MESSING / STAHL KERN</text>
          <text x="129" y="88" text-anchor="middle" fill="#E2E8F0" font-size="9.5">Kratzer/Kanten schimmern grau/kupfern</text>
          <text x="129" y="102" text-anchor="middle" fill="#FCA5A5" font-size="9.5" font-weight="800">Gold-Materialwert: 0 €!</text>

          <rect x="268" y="6" width="246" height="106" rx="7" fill="#103321" stroke="#22C55E" stroke-width="1.3"/>
          <text x="391" y="24" text-anchor="middle" fill="#86EFAC" font-size="11.5" font-weight="800">MASSIVGOLD (585 / 750 ECHT!)</text>
          <rect x="286" y="34" width="210" height="36" fill="#D9A73E" stroke="#F7D88B" stroke-width="1"/>
          <text x="391" y="56" text-anchor="middle" fill="#111622" font-size="10" font-weight="900">DURCHGEHEND MASSIVGOLD</text>
          <text x="391" y="88" text-anchor="middle" fill="#E2E8F0" font-size="9.5">Auch tiefe Kratzer bleiben goldfarben</text>
          <text x="391" y="102" text-anchor="middle" fill="#86EFAC" font-size="9.5" font-weight="800">Hoher Mindestwert (200–800 €+)</text>

          <!-- 4 Secret Loupe Symbols -->
          <text x="260" y="135" text-anchor="middle" fill="#E7BC60" font-size="11" font-weight="800">GEHEIME LUPEN-SYMBOLE (10x-LUPE!)</text>
          <rect x="6" y="144" width="120" height="112" rx="7" fill="#1B2333" stroke="#E7BC60" stroke-width="1"/>
          <text x="66" y="192" text-anchor="middle" fill="#FFFFFF" font-family="Georgia,serif" font-size="30" font-weight="700">&Omega;</text>
          <text x="66" y="220" text-anchor="middle" fill="#E7BC60" font-size="10" font-weight="800">OMEGA-GLAS</text>
          <text x="66" y="236" text-anchor="middle" fill="#CBD5E1" font-size="8.8">Winzig genau in</text>
          <text x="66" y="248" text-anchor="middle" fill="#CBD5E1" font-size="8.8">Plexiglas-Mitte!</text>

          <rect x="135" y="144" width="120" height="112" rx="7" fill="#1B2333" stroke="#E7BC60" stroke-width="1"/>
          <ellipse cx="195" cy="182" rx="16" ry="11" fill="#E7BC60"/>
          <circle cx="215" cy="182" r="4" fill="#E7BC60"/>
          <text x="195" y="220" text-anchor="middle" fill="#E7BC60" font-size="10" font-weight="800">CERTINA DS</text>
          <text x="195" y="236" text-anchor="middle" fill="#CBD5E1" font-size="8.8">Schildkröte am</text>
          <text x="195" y="248" text-anchor="middle" fill="#CBD5E1" font-size="8.8">Stahlboden!</text>

          <rect x="264" y="144" width="120" height="112" rx="7" fill="#1B2333" stroke="#E7BC60" stroke-width="1"/>
          <path d="M306 182 Q320 168 336 182 Q320 196 306 182 Z" fill="#E7BC60"/>
          <polygon points="335,182 344,174 344,190" fill="#E7BC60"/>
          <text x="324" y="220" text-anchor="middle" fill="#E7BC60" font-size="10" font-weight="800">IWC FISCH</text>
          <text x="324" y="236" text-anchor="middle" fill="#CBD5E1" font-size="8.8">Kleiner Fisch</text>
          <text x="324" y="248" text-anchor="middle" fill="#CBD5E1" font-size="8.8">auf der Krone!</text>

          <rect x="393" y="144" width="121" height="112" rx="7" fill="#1B2333" stroke="#E7BC60" stroke-width="1"/>
          <line x1="453" y1="165" x2="453" y2="196" stroke="#E7BC60" stroke-width="3"/>
          <line x1="444" y1="173" x2="462" y2="173" stroke="#E7BC60" stroke-width="2.5"/>
          <path d="M440 186 Q453 202 466 186" fill="none" stroke="#E7BC60" stroke-width="3"/>
          <text x="453" y="220" text-anchor="middle" fill="#E7BC60" font-size="10" font-weight="800">RADO ANKER</text>
          <text x="453" y="236" text-anchor="middle" fill="#CBD5E1" font-size="8.8">Dreht sich frei</text>
          <text x="453" y="248" text-anchor="middle" fill="#CBD5E1" font-size="8.8">beim Kippen!</text>
        </g>
      </svg>
    </div>
    <p>Zwischen einer 20-Mikron-Vergoldung und Massivgold liegen oft <strong>300 € bis 1.000 € Unterschied</strong>!</p>
    <ul>
      <li><strong>Massivgold (Echt!):</strong> <code>333</code> (8K), <code>585</code> (14K / Schweizer Eichhörnchen), <code>750</code> (18K / Schweizer Helvetia-Kopf). Bleibt auch bei tiefen Kratzern &amp; Kanten immer goldfarben!</li>
      <li><strong>Echtsilber:</strong> <code>800</code>, <code>835</code>, <code>925</code> + deutsches Reichsstempelzeichen <strong>Halbmond &amp; Krone</strong> (ab 1888). Schweiz: Auerhahn (800) / Bär (875).</li>
      <li><strong>Nur vergoldet (0 € Goldwert!):</strong> <code>10µ</code>, <code>20µ</code>, <code>Plaqué</code>, <code>Doublé</code>, <code>G.F. (Gold Filled)</code>, <code>RGP</code>, <code>Edelstahlboden / Stainless Steel Back</code>.</li>
      <li><strong>Der Staubdeckel-Trick:</strong> Bei Taschenuhren steht auf dem inneren Deckel oft <code>Métal</code>, <code>Cuivre</code> oder <code>Alpaca</code> — dieser Deckel ist unedles Messing und zählt niemals beim Goldgewicht mit!</li>
    </ul>
    <p><em>Tipp:</em> Alle 12 Punzen &amp; geheimen Markensymbole (Omega-Ω, Certina-Schildkröte, IWC-Fisch, Rado-Anker) kannst du jederzeit unter <strong>🏅 Punzen-Check</strong> nachschlagen!</p>`
  },
  {
    title: "05. Fakes, Redials, Mumbai Specials & Frankenwatches",
    html: `<ul>
      <li><strong>1. Plumpe Fakes:</strong> „Automatic“ auf dem Blatt, aber springender 1-Sekunden-Quarzzeiger; federleichtes Gehäuse; glatter, billig gelaserter Boden statt tiefem Relief.</li>
      <li><strong>2. „Mumbai Specials“ (Indien-Bastler):</strong> Sehr häufig bei <em>Oris, HMT, Seiko 5, Favre-Leuba, Citizen, Omega</em>. Erkennbar an grell-bunten, hochglänzend übermalten Blättern (knallrot, neongrün, quietschblau) und dicker schiefer Schrift.</li>
      <li><strong>3. Redials (Neu bedrucktes Blatt):</strong> Halbiert den Sammlerwert oft um <strong>50 %+</strong>! Indizien: zu fette moderne Schrift, fehlendes „T Swiss Made T“, unnatürlich grelle Leuchtmasse.</li>
      <li><strong>4. Frankenwatches:</strong> Teile verschiedener Jahrzehnte zusammengeschraubt (z. B. nagelneue Zeiger auf stark gealtertem Blatt).</li>
    </ul>
    <p><strong>Die 5 Sofort-Abbruch-Signale:</strong> (1) Automatic + springender Zeiger &bull; (2) 18K Gold + silberner Abrieb &bull; (3) Grüner Rost / Grünspan an der Zeigerachse &bull; (4) Unbekannter Händler verlangt 150 € für „garantiert echte“ Rolex ohne Öffnung &bull; (5) Grelles „Mumbai Special“.</p>`
  },
  {
    title: "06. Das 35+ Marken-Lexikon (Schnell-Überblick)",
    html: `<img class="app-photo" src="./photo_vintage_collection.jpg" alt="Vier klassische Vintage-Uhrenstile" />
    <p>Alle <strong>35+ Marken</strong> (16 Detail-Dossiers + 20+ A–Z Geheimtipps) findest du komplett durchsuchbar im Startmenü unter <strong>🔍 Marken-Check</strong> sowie direkt im <strong>📷 Kamera-Scanner</strong>!</p>
    <ul>
      <li><strong>Deutsche Top-Funde:</strong> GUB Glashütte Spezimatic (130–350 €+ — nicht mit 15€-Ruhla verwechseln!), Junghans Meister (150–700 €+), Dugena Diver/Chrono (80–900 €), Laco &amp; Stowa, A. Lange &amp; Söhne (vs. „System Glashütte“!), Hanhart, Tutima &amp; Sinn.</li>
      <li><strong>Schweizer Klassiker &amp; Jackpots:</strong> Omega (Plexiglas Ω!), Tissot, Certina DS (Schildkröte!), Longines, Zenith, IWC (Fisch-Krone!), Tudor (unerkannte Rolex-Schwester!), Heuer &amp; Breitling, Rado (drehbarer Anker!), Oris, Enicar, Eterna-Matic, Universal Genève, JLC, Nivada, Doxa.</li>
      <li><strong>Japan &amp; UdSSR:</strong> Seiko 5 / Lord Matic / 6139 Chrono, Citizen Bullhead, Orient King Diver, Poljot 3133 Chrono, Raketa Big Zero, Vostok Amphibia.</li>
    </ul>`
  },
  {
    title: "07. Antike Taschenuhren — Vollständige Wert-Tabelle",
    html: `<img class="app-photo" src="./photo_pocket_watch.jpg" alt="Antike Taschenuhr mit Emaille-Blatt und Ankerwerk" />
    <p><strong>Zylinderhemmung („Cylindre 10 Rubis“):</strong> Günstige Massenware (ca. 1870–1915), starker Verschleiß, kaum reparierbar.<br/>
    <strong>Ankerhemmung („Ancre / 15–17 Rubis / Spiral Breguet“):</strong> Präzise, hochwertig, bei Sammlern deutlich begehrter!</p>
    <table class="mini-tbl">
      <tr><th>Kategorie</th><th>Zustand</th><th>eBay „Verkauft“</th></tr>
      <tr><td><strong>800er Silber (No-Name / Zylinder)</strong></td><td>Defekt / Glas fehlt</td><td><strong>20 – 40 €</strong> (Silberwert)</td></tr>
      <tr><td><strong>800er Silber (Ankerhemmung)</strong></td><td>Läuft, sauberes Blatt</td><td><strong>60 – 140 €</strong> (+Kette bis 180 €)</td></tr>
      <tr><td><strong>585 / 750 Massivgold</strong></td><td>Jeder Zustand</td><td><strong>350 – 800 €+</strong> (Gold) / <strong>1.000–3.500 €+</strong></td></tr>
      <tr><td><strong>IWC / Omega / A. Lange</strong></td><td>Original, laufend</td><td>Silber <strong>250–600 €</strong> | Gold <strong>1.200–6.000 €+</strong></td></tr>
    </table>
    <p><strong>Emaille-Test:</strong> Zifferblatt schräg ins Licht halten — Haarrisse drücken den Wert um 30–50 %. Beim Aufziehen nur 3–4 Umdrehungen sanft testen: Blockiert die Krone hart, ist das Werk verharzt oder die Unruhwelle gebrochen!</p>`
  },
  {
    title: "08. Die Revisions-Falle & 3 Praxis-Rechenbeispiele",
    html: `<table class="mini-tbl">
      <tr><th>Reparatur / Arbeit</th><th>Kosten (DE)</th><th>Urteil</th></tr>
      <tr><td>Plexiglas polieren (PolyWatch)</td><td>5 € (selbst)</td><td>TOP-CHANCE!</td></tr>
      <tr><td>Neues Lederarmband</td><td>10 – 20 €</td><td>Lohnt sich sehr!</td></tr>
      <tr><td>Vollrevision Handaufzug</td><td>150 – 250 €</td><td>Nur ab &gt; 350 € Wert</td></tr>
      <tr><td>Vollrevision Automatik</td><td>200 – 350 €</td><td>Nur bei Top-Marken</td></tr>
      <tr><td>Vollrevision Chronograph</td><td>350 – 600 €+</td><td>Hohes Risiko!</td></tr>
    </table>
    <p><strong>Beispiel A (Jackpot):</strong> Laufende GUB Spezimatic, Glas verkratzt, Band kaputt. Einkauf: <strong>40 €</strong> + Politur/Band 14 € = 54 €. eBay „Verkauft“: <strong>210 €</strong> → <strong>ca. +130 € Reingewinn!</strong></p>
    <p><strong>Beispiel B (Geldverbrennung):</strong> Defekte No-Name-Automatik für <strong>60 €</strong> („Muss nur gereinigt werden!“). Marktwert laufend: 90 €, Revision: 220 €, Defektverkauf: 20 € → <strong>-40 € Verlust!</strong> Merksatz: „Muss nur gereinigt werden“ immer als <strong>DEFEKT</strong> bewerten!</p>
    <p><strong>Beispiel C (Gold-Deal):</strong> Defekte 60er-Damenuhr in Wühlkiste für <strong>35 €</strong> — mit Lupe <strong>585</strong> am Gehäuse (ca. 6g 14K Gold) entdeckt → reiner Goldwert liegt weit über dem Kaufpreis, null Risiko!</p>`
  },
  {
    title: "09. Verhandeln (4 Wort-für-Wort-Sätze) & eBay-Verkauf",
    html: `<p><strong>4 bewährte Flohmarkt-Taktiken:</strong></p>
    <ol>
      <li><strong>Niemals begeistert aussehen:</strong> Ruhig fragen: <em>„Was haben Sie sich für die alte Uhr vorgestellt?“</em></li>
      <li><strong>Mängel respektvoll nennen:</strong> <em>„Sie gefällt mir, aber das Glas ist stark verkratzt und das Werk ungetestet – bei 35 € nehme ich das Risiko gern auf mich.“</em></li>
      <li><strong>Bundle-Trick:</strong> Zweite günstige Uhr dazunehmen: <em>„Machen wir für beide zusammen glatte 45 €?“</em></li>
      <li><strong>30-Sekunden-eBay-Check:</strong> Zwei Schritte weggehen → eBay-App → Filter <strong>„Verkaufte Artikel“</strong> (nur die grünen Preise zählen!).</li>
    </ol>
    <p><strong>Die 5 Pflicht-Fotos für eBay:</strong> (1) Tageslicht-Front ohne Blitz &bull; (2) Seite mit Krone &bull; (3) Makro von Boden &amp; Punzen &bull; (4) <strong>Offenes Uhrwerk</strong> (bringt 20–40 % mehr Gebote!) &bull; (5) Foto mit Lineal (Durchmesser in mm).</p>
    <p><strong>Titel-Formel:</strong> <code>[Marke] [Modell] [Automatik/Handaufzug] [Jahrzehnt] [mm] [läuft]</code><br/>
    <em>Schutz-Satz:</em> „Servicehistorie unbekannt – bei Vintage-Uhren wird eine Reinigung empfohlen.“</p>`
  },
  {
    title: "10. „Müll oder Wertvoll?“ — 3 Interaktive Praxis-Tests",
    html: `<div class="quiz-card">
      <strong>Fall 1: Die glänzende „Omega Seamaster“ für 45 €</strong>
      <p style="margin-top:6px;">Goldfarben, fast neuwertig. Der Sekundenzeiger <strong>springt</strong> im 1-Sekunden-Takt, am Horn blättert Gold silbern ab, kein Ω im Plexiglas.</p>
      <button class="sec-btn" onclick="toggleQuiz('qz1')">👁️ Experten-Lösung anzeigen</button>
      <div class="quiz-solution verdict-red" id="qz1"><strong>SOFORT LIEGEN LASSEN (100 % FAKE)!</strong><br/>Eine Automatik springt niemals im 1-Sekunden-Takt, echtes Gold blättert nie silbern ab, und das Seamaster-Relief/Glas-Logo fehlt. <strong>45 € gespart!</strong></div>
    </div>
    <div class="quiz-card">
      <strong>Fall 2: Die verkratzte DDR-Uhr aus der Kiste für 40 €</strong>
      <p style="margin-top:6px;">Tief zerkratztes Plexiglas, gerissenes Band. Auf dem Blatt steht <em>„Glashütte Spezimatic — 26 Rubis“</em>. Beim Schwenken gleitet der Sekundenzeiger sofort los!</p>
      <button class="sec-btn" onclick="toggleQuiz('qz2')">👁️ Experten-Lösung anzeigen</button>
      <div class="quiz-solution verdict-green" id="qz2"><strong>SOFORT KAUFEN (JACKPOT)!</strong><br/>Plexiglas in 5 Min. für 2 € poliert + neues Band (12 €) = 54 € Einsatz. Realer eBay-„Verkauft“-Wert: <strong>180 € – 260 €!</strong></div>
    </div>
    <div class="quiz-card">
      <strong>Fall 3: „Opas 800er Silber-Taschenuhr“ für 95 €</strong>
      <p style="margin-top:6px;">Halbmond &amp; Krone 800, aber feiner Haarriss im Emaille-Blatt, Krone blockiert hart (läuft nicht), innen steht <em>„Métal — Cylindre 10 Rubis“</em>.</p>
      <button class="sec-btn" onclick="toggleQuiz('qz3')">👁️ Experten-Lösung anzeigen</button>
      <div class="quiz-solution verdict-amber" id="qz3"><strong>LIEGEN LASSEN (oder max. 25 € bieten)!</strong><br/>Defekte No-Name-Zylinderuhr mit Emaille-Haarriss lohnt keine Revision. Realer Silber-/Bastlerwert: <strong>25 € – 35 €</strong>. <strong>65 € Verlust vermieden!</strong></div>
    </div>`
  }
];
