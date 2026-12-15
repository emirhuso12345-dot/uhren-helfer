// Die Schatzjäger — Flohmarkt-App v3.0 (Kostenlose App + Freischaltbare E-Book-Pakete)
// Gültige Freischalt-Codes für das Uhren- & Unbegrenzte Pro-Paket (14,99 €):
const UHREN_CODES = [
  "PRO2026", "SCHATZPRO2026", "UHREN2026", "SCHATZ2026", "BETA2026",
  "FM01-2026", "FM02-2026", "FM03-2026", "FM04-2026",
  "YT01-2026", "YT02-2026", "YT03-2026", "YT04-2026", "YT05-2026",
  "YT06-2026", "YT07-2026", "YT08-2026", "YT09-2026", "YT10-2026"
];

// Wenn dein Etsy-Shop live ist, trage hier einfach deinen Etsy-Link ein:
const ETSY_UHREN_LINK = ""; // z. B. "https://dieschatzjaeger.etsy.com/listing/..."

// Kostenlose Vorschau-Grenzen (Free-Nutzer sehen diese Inhalte sofort gratis!):
const FREE_BRAND_NAMES = ["GUB Glashütte", "Ruhla (UMF 24)", "Junghans"];
const FREE_PUNZEN_IDS = ["585", "plaque"];
const FREE_CHAPTER_COUNT = 2; // Kapitel 00 & 01 gratis lesbar!
const FREE_INVENTORY_LIMIT = 5; // Erste 5 Artikel gratis, ab dem 6. Artikel unbegrenzt im 14,99 € Paket!

let currentFontScale = parseFloat(localStorage.getItem("sj_font_scale") || "1");
let currentBrandCat = "all";
let checkAnswers = {};
let selectedRepairCost = 0;

function isUhrenUnlocked() {
  return localStorage.getItem("sj_uhren_unlocked") === "true" || localStorage.getItem("sj_unlocked") === "true";
}

function applyFontScale() {
  document.documentElement.style.setProperty("--font-scale", currentFontScale);
  localStorage.setItem("sj_font_scale", currentFontScale);
}

function changeFont(delta) {
  currentFontScale = Math.min(1.35, Math.max(0.85, +(currentFontScale + delta).toFixed(2)));
  applyFontScale();
}

function toggleTheme() {
  document.body.classList.toggle("light-mode");
  const isLight = document.body.classList.contains("light-mode");
  localStorage.setItem("sj_theme", isLight ? "light" : "dark");
  document.getElementById("themeBtn").textContent = isLight ? "🌙" : "☀️";
}

function trackEvent(path, title) {
  try {
    if (window.goatcounter && typeof window.goatcounter.count === "function") {
      window.goatcounter.count({ path: path, title: title || path, event: true });
    }
  } catch (e) {}
}

function showScreen(id) {
  document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
  window.scrollTo({ top: 0, behavior: "instant" });
  if (id !== "screenHome") trackEvent("/app/" + id, id);
}

/* ==================== FREEMIUM UNLOCK MODAL ==================== */
function openUnlockModal() {
  document.getElementById("lockErr").textContent = "";
  document.getElementById("unlockModal").classList.remove("hidden");
  trackEvent("/action/unlock-modal", "Freischalten geoeffnet");
}

function closeUnlockModal() {
  document.getElementById("unlockModal").classList.add("hidden");
}

function openBuyInfo() {
  trackEvent("/action/buy-click-1499", "Kaufen 14,99 geklickt");
  if (ETSY_UHREN_LINK) {
    window.open(ETSY_UHREN_LINK, "_blank");
  } else {
    const box = document.getElementById("buyInfoText");
    box.style.display = box.style.display === "none" ? "block" : "none";
  }
}

function unlockUhrenPaket() {
  const input = document.getElementById("accessInput").value.trim().toUpperCase();
  if (UHREN_CODES.includes(input)) {
    localStorage.setItem("sj_uhren_unlocked", "true");
    trackEvent("/action/pro-unlocked", "PRO freigeschaltet");
    closeUnlockModal();
    refreshAllUI();
    alert("🎉 Herzlichen Glückwunsch! Das komplette Uhren-Paket (35+ Marken, 10 Kapitel, Check, Punzen & Rechner) ist jetzt dauerhaft offline freigeschaltet!");
  } else {
    document.getElementById("lockErr").textContent = "Ungültiger Code. Prüfe deine Etsy- oder Flohmarkt-Geschenkkarte.";
  }
}

function renderUnlockCTA(title, desc) {
  return `
    <div class="locked-card">
      <h3>🔒 ${title}</h3>
      <p style="font-size:0.88rem;color:var(--muted);margin-bottom:12px;">${desc}</p>
      <button class="primary-btn" style="margin-top:0;" onclick="openUnlockModal()">🔓 Uhren-Paket freischalten (14,99 € / Code)</button>
    </div>`;
}

function updatePaketStatusUI() {
  const unlocked = isUhrenUnlocked();
  const banner = document.getElementById("paketBanner");
  if (unlocked) {
    banner.className = "status-banner unlocked";
    banner.innerHTML = `<span>✅ <strong>Uhren-Vollpaket freigeschaltet!</strong> Alle 35+ Marken &amp; 10 Kapitel aktiv (Offline)</span>`;
    ["badgeBrands", "badgeBook", "badgePunzen", "badgeCheck", "badgeCalc", "badgeInv"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        el.className = "tag-free";
        el.textContent = "AKTIV ✓";
      }
    });
  } else {
    banner.className = "status-banner";
    banner.innerHTML = `<span>🔒 <strong>Kostenlose Vorschau</strong> — Uhren-Vollpaket (14,99 €)</span><button class="unlock-mini-btn" onclick="openUnlockModal()">🔓 Freischalten</button>`;
  }

  // Gate 60-Sekunden-Check & Gewinn-Rechner
  document.getElementById("checkLockedWrap").innerHTML = unlocked
    ? ""
    : renderUnlockCTA("60-Sekunden-Check (Im Uhren-Paket)", "Beantworte 6 einfache Ja/Nein-Fragen am Flohmarkt-Stand und erhalte sofort das Kaufen/Lassen-Urteil.");
  document.getElementById("checkUnlockedWrap").style.display = unlocked ? "block" : "none";

  document.getElementById("calcLockedWrap").innerHTML = unlocked
    ? ""
    : renderUnlockCTA("Gewinn- & Verhandlungs-Rechner (Im Uhren-Paket)", "Berechne in 3 Sekunden deinen echten Netto-Gewinn nach eBay-Gebühren und Reparaturkosten.");
  document.getElementById("calcUnlockedWrap").style.display = unlocked ? "block" : "none";
}

function refreshAllUI() {
  updatePaketStatusUI();
  renderBrands();
  renderCheck();
  renderPunzen();
  renderHandbook();
  calcProfit();
  runOfflineScanMatch();
}

/* ==================== 1. MARKEN-CHECK ==================== */
function renderBrands() {
  const unlocked = isUhrenUnlocked();
  const q = document.getElementById("brandSearch").value.trim().toLowerCase();
  const list = document.getElementById("brandList");
  const filtered = BRANDS_DATA.filter((b) => {
    const catOk = currentBrandCat === "all" || b.cat === currentBrandCat;
    const textOk =
      !q ||
      b.name.toLowerCase().includes(q) ||
      b.models.toLowerCase().includes(q) ||
      b.origin.toLowerCase().includes(q);
    return catOk && textOk;
  });

  if (filtered.length === 0) {
    list.innerHTML = `<div class="card"><strong>Keine Marke gefunden.</strong><br/>Tipp: Suche nur nach den ersten 3 Buchstaben (z. B. „Gla“, „Jun“, „Cer“).</div>`;
    return;
  }

  let html = "";
  let lockedCount = 0;

  filtered.forEach((b) => {
    const isFree = FREE_BRAND_NAMES.includes(b.name);
    if (unlocked || isFree) {
      html += `
      <div class="card">
        <div class="card-head">
          <span class="card-name">${b.name}${!unlocked ? ' <span class="tag-free">GRATIS</span>' : ""}</span>
          <span class="card-origin">${b.origin}</span>
        </div>
        <div style="font-size:0.9rem;"><strong>Modelle:</strong> ${b.models}</div>
        <div class="price-row">
          <div class="pill-green">Kaufziel:<br/>${b.buy}</div>
          <div class="pill-amber">eBay „Verkauft“:<br/>${b.sell}</div>
        </div>
        <div class="pill-red">💡 ${b.tip}</div>
        <a class="map-btn" style="margin-top:10px;padding:10px;font-size:0.84rem;" href="https://www.ebay.de/sch/i.html?_nkw=${encodeURIComponent(b.name + " Vintage Uhr")}&LH_Sold=1&LH_Complete=1" target="_blank" rel="noopener">💶 Live auf eBay.de „Verkauft“ prüfen</a>
      </div>`;
    } else {
      lockedCount++;
      if (lockedCount <= 5) {
        html += `
        <div class="card" style="opacity:0.78;cursor:pointer;" onclick="openUnlockModal()">
          <div class="card-head" style="border-bottom:none;padding-bottom:0;margin-bottom:4px;">
            <span class="card-name">🔒 ${b.name}</span>
            <span class="card-origin">${b.origin}</span>
          </div>
          <div style="font-size:0.84rem;color:var(--muted);">Kaufziel, eBay-Wert &amp; Fälschungs-Tricks im Uhren-Paket freischalten →</div>
        </div>`;
      }
    }
  });

  if (!unlocked && lockedCount > 0) {
    html += renderUnlockCTA(
      `+${lockedCount} weitere Top-Marken gesperrt`,
      "Schalte Omega, IWC, Tudor, Certina DS, Tissot, Longines, Heuer, Rado, Seiko, Poljot & 20+ Geheimtipps sofort frei!"
    );
  }

  list.innerHTML = html;
}

function setBrandCat(cat, btn) {
  currentBrandCat = cat;
  document.querySelectorAll("#brandChips .chip").forEach((c) => c.classList.remove("active"));
  btn.classList.add("active");
  renderBrands();
}

/* ==================== 2. 60-SEKUNDEN-CHECK ==================== */
function renderCheck() {
  const container = document.getElementById("checkList");
  container.innerHTML = CHECK_QUESTIONS.map((q) => {
    const ans = checkAnswers[q.id];
    const yesClass = ans === "yes" ? (q.good === "yes" ? "selected-good" : "selected-bad") : "";
    const noClass = ans === "no" ? (q.good === "no" ? "selected-good" : "selected-bad") : "";
    return `
      <div class="card">
        <div style="color:var(--gold);font-weight:800;font-size:0.85rem;margin-bottom:4px;">${q.step}</div>
        <div style="font-weight:600;">${q.text}</div>
        <div class="yn-row">
          <button class="yn-btn ${yesClass}" onclick="answerCheck('${q.id}','yes')">JA</button>
          <button class="yn-btn ${noClass}" onclick="answerCheck('${q.id}','no')">NEIN</button>
        </div>
      </div>`;
  }).join("");
  updateCheckVerdict();
}

function answerCheck(id, val) {
  checkAnswers[id] = val;
  renderCheck();
}

function resetCheck() {
  checkAnswers = {};
  renderCheck();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function updateCheckVerdict() {
  const box = document.getElementById("checkVerdict");
  const answeredCount = Object.keys(checkAnswers).length;
  if (answeredCount === 0) {
    box.innerHTML = `<div class="verdict-box verdict-amber"><h2>Bereit für den Check</h2>Tippe oben einfach bei jeder Frage auf JA oder NEIN.</div>`;
    return;
  }

  for (const q of CHECK_QUESTIONS) {
    if (q.ko && checkAnswers[q.id] && checkAnswers[q.id] !== q.good) {
      box.innerHTML = `<div class="verdict-box verdict-red"><h2>🔴 SOFORT LIEGEN LASSEN!</h2>K.O.-Kriterium erkannt (Fake- oder Wasserschaden-Falle). Spare dir das Geld!</div>`;
      return;
    }
  }

  let badCount = 0;
  for (const q of CHECK_QUESTIONS) {
    if (checkAnswers[q.id] && checkAnswers[q.id] !== q.good) badCount++;
  }

  if (answeredCount < CHECK_QUESTIONS.length) {
    box.innerHTML = `<div class="verdict-box verdict-amber"><h2>${answeredCount} von ${CHECK_QUESTIONS.length} geprüft</h2>Beantworte die restlichen Fragen für das klare Urteil.</div>`;
    return;
  }

  if (badCount === 0) {
    box.innerHTML = `<div class="verdict-box verdict-green"><h2>🟢 KAUFEN — STARKER FUND!</h2>Alle 6 Sicherheits-Checks bestanden. Freundlich verhandeln und zuschlagen!</div>`;
  } else if (badCount === 1) {
    box.innerHTML = `<div class="verdict-box verdict-amber"><h2>🟡 NUR SEHR GÜNSTIG KAUFEN</h2>1 Mangel erkannt! Preis kräftig herunterhandeln oder im Zweifel liegen lassen.</div>`;
  } else {
    box.innerHTML = `<div class="verdict-box verdict-red"><h2>🔴 LIEGEN LASSEN!</h2>Zu viele Mängel (${badCount}) — hohe Gefahr für Verlust oder teure Revision.</div>`;
  }
}

/* ==================== 3. PUNZEN-CHECK ==================== */
function renderPunzen() {
  const unlocked = isUhrenUnlocked();
  const grid = document.getElementById("punzenGrid");
  grid.innerHTML = PUNZEN_DATA.map((p) => {
    const allowed = unlocked || FREE_PUNZEN_IDS.includes(p.id);
    return `<button class="punze-btn" id="pbtn_${p.id}" onclick="selectPunze('${p.id}')">${allowed ? "" : "🔒 "}${p.label}</button>`;
  }).join("");
  selectPunze("585");
}

function selectPunze(id) {
  const unlocked = isUhrenUnlocked();
  const allowed = unlocked || FREE_PUNZEN_IDS.includes(id);
  document.querySelectorAll(".punze-btn").forEach((b) => b.classList.remove("active"));
  const btn = document.getElementById("pbtn_" + id);
  if (btn) btn.classList.add("active");

  if (!allowed) {
    document.getElementById("punzeResult").innerHTML = renderUnlockCTA(
      "Punze & Geheim-Symbol im Uhren-Paket",
      "Schalte alle 12 Gold-, Silber- & geheimen Marken-Symbole (Omega Ω, Certina Schildkröte, IWC Fisch, Rado Anker) sofort frei!"
    );
    return;
  }

  const p = PUNZEN_DATA.find((x) => x.id === id);
  const cls = p.status === "green" ? "verdict-green" : p.status === "amber" ? "verdict-amber" : "verdict-red";
  document.getElementById("punzeResult").innerHTML = `
    <div class="verdict-box ${cls}" style="text-align:left;">
      <h2>${p.title}</h2>
      <p style="margin:0;font-weight:500;">${p.text}</p>
    </div>`;
}

/* ==================== 4. GEWINN-RECHNER ==================== */
function setRepair(cost, btn) {
  selectedRepairCost = cost;
  document.querySelectorAll("#repairChips .chip").forEach((c) => c.classList.remove("active"));
  btn.classList.add("active");
  calcProfit();
}

function calcProfit() {
  const ask = parseFloat(document.getElementById("calcAsk").value) || 0;
  const ebay = parseFloat(document.getElementById("calcEbay").value) || 0;
  const out = document.getElementById("calcResult");

  if (ebay <= 0) {
    out.innerHTML = `<div class="verdict-box verdict-amber"><h2>Werte eingeben</h2>Gib den Flohmarkt-Preis und den eBay-„Verkauft“-Wert ein.</div>`;
    return;
  }

  const netAfterFees = Math.round(ebay * 0.85);
  const profit = netAfterFees - selectedRepairCost - ask;
  const maxFairBuy = Math.max(0, Math.round(netAfterFees - selectedRepairCost - Math.max(25, ebay * 0.2)));

  let cls = "verdict-green";
  let headline = `🟢 TOP-DEAL! Ca. +${profit} € Gewinn`;
  if (profit < 15) {
    cls = "verdict-red";
    headline = `🔴 NICHT KAUFEN! (${profit >= 0 ? "+" : ""}${profit} €)`;
  } else if (profit < 45) {
    cls = "verdict-amber";
    headline = `🟡 KNAPP — WEITERHANDELN (+${profit} €)`;
  }

  out.innerHTML = `
    <div class="verdict-box ${cls}">
      <h2>${headline}</h2>
      <div style="font-size:0.9rem;font-weight:500;margin-top:6px;">
        eBay nach Gebühren (~85%): <strong>${netAfterFees} €</strong> &bull; Reparatur/Aufwand: <strong>${selectedRepairCost} €</strong><br/>
        <strong>Empfohlenes Maximal-Gebot am Stand: max. ${maxFairBuy} €</strong>
      </div>
    </div>`;
}

/* ==================== 5. HANDBUCH (10 KAPITEL) ==================== */
function renderHandbook() {
  const unlocked = isUhrenUnlocked();
  const wrap = document.getElementById("handbookList");
  let html = HANDBOOK_CHAPTERS.map((ch, idx) => {
    const allowed = unlocked || idx < FREE_CHAPTER_COUNT;
    if (allowed) {
      return `
      <button class="chapter-btn" onclick="toggleChapter(${idx})">
        <span>${ch.title}${!unlocked ? ' <span class="tag-free">GRATIS</span>' : ""}</span>
        <span id="chArrow_${idx}">▼</span>
      </button>
      <div class="chapter-body" id="chBody_${idx}">${ch.html}</div>`;
    } else {
      return `
      <button class="chapter-btn" style="opacity:0.78;" onclick="openUnlockModal()">
        <span>🔒 ${ch.title}</span>
        <span style="color:var(--gold);font-size:0.8rem;">Freischalten</span>
      </button>`;
    }
  }).join("");

  if (!unlocked) {
    html += renderUnlockCTA(
      "Alle 10 Kapitel + Praxis-Tests lesen",
      "Schalte das komplette E-Book direkt hier in der App frei — mit großer Schrift (A+) und 100 % offline lesbar!"
    );
  }
  wrap.innerHTML = html;
}

function toggleChapter(idx) {
  const body = document.getElementById("chBody_" + idx);
  const arrow = document.getElementById("chArrow_" + idx);
  const isOpen = body.classList.toggle("open");
  arrow.textContent = isOpen ? "▲" : "▼";
}

function toggleQuiz(id) {
  const el = document.getElementById(id);
  if (el) el.classList.toggle("open");
}

/* ==================== 0. KAMERA-LUPE & OFFLINE SCANNER ==================== */
let camStream = null;
let camZoom = 1;
let camFrozen = false;

function openCameraScreen() {
  showScreen("screenCamera");
}

function stopCameraStream() {
  if (camStream) {
    camStream.getTracks().forEach((t) => t.stop());
    camStream = null;
  }
}

function closeCameraAndGoHome() {
  stopCameraStream();
  camFrozen = false;
  document.getElementById("camVideo").style.display = "none";
  document.getElementById("camCanvas").style.display = "none";
  document.getElementById("camReticle").style.display = "none";
  document.getElementById("camPlaceholder").style.display = "block";
  document.getElementById("camActionBtn").textContent = "📷 KAMERA STARTEN";
  showScreen("screenHome");
}

function setCamZoom(z, btn) {
  camZoom = z;
  document.querySelectorAll(".cam-zoom-bar .chip").forEach((c) => c.classList.remove("active"));
  btn.classList.add("active");
  document.getElementById("camVideo").style.transform = `scale(${z})`;
  document.getElementById("camCanvas").style.transform = `scale(${z})`;
}

async function handleCamPrimary() {
  const video = document.getElementById("camVideo");
  const canvas = document.getElementById("camCanvas");
  const reticle = document.getElementById("camReticle");
  const placeholder = document.getElementById("camPlaceholder");
  const btn = document.getElementById("camActionBtn");

  if (camStream && !camFrozen) {
    canvas.width = video.videoWidth || 800;
    canvas.height = video.videoHeight || 600;
    canvas.getContext("2d").drawImage(video, 0, 0, canvas.width, canvas.height);
    video.style.display = "none";
    canvas.style.display = "block";
    canvas.style.transform = `scale(${camZoom})`;
    reticle.style.display = "none";
    camFrozen = true;
    stopCameraStream();
    btn.textContent = "🔄 NEU FOTOGRAFIEREN";
    return;
  }

  camFrozen = false;
  canvas.style.display = "none";
  placeholder.textContent = "Kamera wird gestartet...";
  placeholder.style.display = "block";

  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    placeholder.innerHTML = "Kamera-Livebild wird in diesem Browser nicht unterstützt.<br/>Nutze einfach <strong>„📁 Foto aus Galerie“</strong>!";
    return;
  }

  try {
    camStream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: { ideal: "environment" }, width: { ideal: 1280 }, height: { ideal: 960 } },
      audio: false
    });
    video.srcObject = camStream;
    video.style.display = "block";
    video.style.transform = `scale(${camZoom})`;
    reticle.style.display = "block";
    placeholder.style.display = "none";
    btn.textContent = "📸 FOTO EINFRIEREN";
  } catch (err) {
    placeholder.innerHTML = "Kein Kamerazugriff erlaubt.<br/>Tippe auf <strong>„📁 Foto aus Galerie“</strong> oder erlaube die Kamera in Safari/Chrome.";
  }
}

function loadPhotoFromFile(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  stopCameraStream();
  const reader = new FileReader();
  reader.onload = (e) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.getElementById("camCanvas");
      canvas.width = img.width;
      canvas.height = img.height;
      canvas.getContext("2d").drawImage(img, 0, 0);
      document.getElementById("camVideo").style.display = "none";
      document.getElementById("camReticle").style.display = "none";
      document.getElementById("camPlaceholder").style.display = "none";
      canvas.style.display = "block";
      canvas.style.transform = `scale(${camZoom})`;
      camFrozen = true;
      document.getElementById("camActionBtn").textContent = "📷 LIVE-KAMERA";
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

function quickCamMatch(term) {
  document.getElementById("camMatchInput").value = term;
  runOfflineScanMatch();
}

function extractAvgEuro(str) {
  const nums = (str.replace(/\./g, "").match(/\d+/g) || []).map(Number).filter((n) => n >= 10 && n <= 20000);
  if (nums.length === 0) return 0;
  if (nums.length === 1) return nums[0];
  return Math.round((nums[0] + nums[1]) / 2);
}

function runOfflineScanMatch() {
  const unlocked = isUhrenUnlocked();
  const q = document.getElementById("camMatchInput").value.trim().toLowerCase();
  const ask = parseFloat(document.getElementById("camAskPrice").value) || 0;
  const out = document.getElementById("camMatchResult");

  if (!q) {
    out.innerHTML = "";
    return;
  }

  const punzenHits = PUNZEN_DATA.filter(
    (p) => p.label.toLowerCase().includes(q) || p.title.toLowerCase().includes(q) || p.id.toLowerCase().includes(q)
  );
  const brandHits = BRANDS_DATA.filter(
    (b) => b.name.toLowerCase().includes(q) || b.models.toLowerCase().includes(q)
  );

  if (punzenHits.length === 0 && brandHits.length === 0) {
    out.innerHTML = `<div class="card"><strong>Kein direkter Treffer für „${q}“.</strong><br/>Tipp: Probiere 2–3 Buchstaben (z. B. „Gla“, „Jun“, „585“).</div>`;
    return;
  }

  let html = "";

  if (punzenHits.length > 0) {
    html += punzenHits.slice(0, 2).map((p) => {
      if (!unlocked && !FREE_PUNZEN_IDS.includes(p.id)) {
        return renderUnlockCTA(`Treffer gefunden: ${p.label}`, "Schalte das Uhren-Paket frei, um sofort zu sehen, ob dieser Stempel echtes Edelmetall oder eine Falle ist!");
      }
      const cls = p.status === "green" ? "verdict-green" : p.status === "amber" ? "verdict-amber" : "verdict-red";
      return `<div class="verdict-box ${cls}" style="text-align:left;margin-top:0;"><h2>🏅 Punze: ${p.title}</h2><p style="margin:0;font-weight:500;">${p.text}</p></div>`;
    }).join("");
  }

  if (brandHits.length > 0) {
    html += brandHits.slice(0, 3).map((b) => {
      if (!unlocked && !FREE_BRAND_NAMES.includes(b.name)) {
        return renderUnlockCTA(`Marke erkannt: ${b.name} (${b.origin})`, "Schalte das Uhren-Paket frei, um sofort Kaufziel, eBay-„Verkauft“-Wert, Gewinn-Prüfung & Fälschungs-Tricks zu sehen!");
      }
      let profitHtml = "";
      if (ask > 0) {
        const avgSell = extractAvgEuro(b.sell);
        if (avgSell > 0) {
          const estNet = Math.round(avgSell * 0.85) - ask;
          const pCls = estNet >= 45 ? "pill-green" : estNet >= 15 ? "pill-amber" : "pill-red";
          const pLabel = estNet >= 45 ? `🟢 TOP-CHANCE! Geschätzter Gewinn (laufend): ca. +${estNet} €` : estNet >= 15 ? `🟡 KNAPP (ca. +${estNet} €) — weiter verhandeln!` : `🔴 ZU TEUER bei ${ask} € (geschätzt ${estNet} €) — liegen lassen oder massiv handeln!`;
          profitHtml = `<div class="${pCls}" style="margin-top:10px;">${pLabel}</div>`;
        }
      }
      return `<div class="card">
        <div class="card-head">
          <span class="card-name">⌚ ${b.name}</span>
          <span class="card-origin">${b.origin}</span>
        </div>
        <div style="font-size:0.9rem;"><strong>Gesuchte Modelle:</strong> ${b.models}</div>
        <div class="price-row">
          <div class="pill-green">Flohmarkt-Kaufziel:<br/>${b.buy}</div>
          <div class="pill-amber">eBay „Verkauft“:<br/>${b.sell}</div>
        </div>
        ${profitHtml}
        <div class="pill-red">💡 Trick &amp; Warnung: ${b.tip}</div>
        <a class="map-btn" style="margin-top:10px;padding:10px;font-size:0.84rem;" href="https://www.ebay.de/sch/i.html?_nkw=${encodeURIComponent(b.name + " Vintage Uhr")}&LH_Sold=1&LH_Complete=1" target="_blank" rel="noopener">💶 Live auf eBay.de „Verkauft“ prüfen</a>
      </div>`;
    }).join("");
  }

  out.innerHTML = html;
}

/* ==================== PWA INSTALL BUTTON (ANDROID & IPHONE) ==================== */
let deferredInstallPrompt = null;

function isRunningStandalone() {
  return window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
}

window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredInstallPrompt = e;
  const bar = document.getElementById("installBar");
  if (bar && !isRunningStandalone()) bar.style.display = "block";
});

window.addEventListener("appinstalled", () => {
  deferredInstallPrompt = null;
  const bar = document.getElementById("installBar");
  if (bar) bar.style.display = "none";
});

async function triggerAppInstall() {
  trackEvent("/action/install-click", "App installieren geklickt");
  if (deferredInstallPrompt) {
    deferredInstallPrompt.prompt();
    const choice = await deferredInstallPrompt.userChoice;
    if (choice && choice.outcome === "accepted") {
      document.getElementById("installBar").style.display = "none";
    }
    deferredInstallPrompt = null;
  } else {
    const hint = document.getElementById("iosInstallHint");
    hint.style.display = hint.style.display === "none" ? "block" : "none";
  }
}

/* ==================== LIVE FLOHMARKT-WETTER (OPEN-METEO, 0€) ==================== */
function weatherCodeToText(code) {
  if (code === 0) return { icon: "☀️", text: "Sonnig — Top Flohmarkt-Wetter!" };
  if (code <= 3) return { icon: "⛅", text: "Leicht bewölkt — Ideal zum Stöbern" };
  if (code <= 48) return { icon: "🌫️", text: "Nebelig — Jacke einpacken" };
  if (code <= 67) return { icon: "🌧️", text: "Regen möglich — Schirm & Hallen-Märkte!" };
  if (code <= 77) return { icon: "❄️", text: "Schnee / Kalt — warm anziehen!" };
  if (code <= 82) return { icon: "🌦️", text: "Schauer — Regenjacke mitnehmen" };
  return { icon: "⛈️", text: "Unwetter / Gewitter — Vorsicht!" };
}

async function loadWeather(lat, lon, cityName) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,precipitation_probability_max&timezone=Europe%2FBerlin&forecast_days=7`;
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error("net");
    const data = await res.json();
    const payload = { city: cityName, data, updated: new Date().toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" }) };
    localStorage.setItem("sj_weather_cache", JSON.stringify(payload));
    renderWeatherPayload(payload, false);
  } catch (e) {
    const cached = localStorage.getItem("sj_weather_cache");
    if (cached) {
      renderWeatherPayload(JSON.parse(cached), true);
    } else {
      document.getElementById("wTemp").textContent = "Offline";
      document.getElementById("wDesc").textContent = "Wetter aktualisiert sich automatisch, sobald Internet aktiv ist.";
    }
  }
}

function renderWeatherPayload(payload, isOffline) {
  const cur = payload.data.current;
  const info = weatherCodeToText(cur.weather_code);
  document.getElementById("wIcon").textContent = info.icon;
  document.getElementById("wTemp").textContent = `${Math.round(cur.temperature_2m)} °C • ${payload.city}`;
  document.getElementById("wDesc").textContent = `${info.text} (${isOffline ? "Offline-Stand " : "Stand "}${payload.updated})`;

  // Find next Saturday & Sunday in the 7-day forecast
  const d = payload.data.daily;
  if (d && d.time) {
    let cards = "";
    for (let i = 0; i < d.time.length; i++) {
      const dt = new Date(d.time[i] + "T12:00:00");
      const dow = dt.getDay(); // 6 = Sa, 0 = So
      if (dow === 6 || dow === 0) {
        const dayName = dow === 6 ? "Samstag" : "Sonntag";
        const w = weatherCodeToText(d.weather_code[i]);
        const rain = d.precipitation_probability_max ? d.precipitation_probability_max[i] : 0;
        cards += `<div class="weather-day"><strong>${dayName}:</strong> ${w.icon} ${Math.round(d.temperature_2m_max[i])} °C &bull; 💧${rain}%</div>`;
      }
    }
    document.getElementById("wWeekend").innerHTML = cards;
  }
}

function changeWeatherCity(val) {
  if (val === "GPS") {
    if (!navigator.geolocation) {
      alert("Standort wird auf diesem Gerät nicht unterstützt. Wähle einfach deine Stadt.");
      return;
    }
    document.getElementById("wTemp").textContent = "Standort suchen...";
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const saved = `${pos.coords.latitude.toFixed(4)},${pos.coords.longitude.toFixed(4)},Mein Standort`;
        localStorage.setItem("sj_weather_city", saved);
        loadWeather(pos.coords.latitude, pos.coords.longitude, "Mein Standort");
      },
      () => {
        document.getElementById("wTemp").textContent = "Kein GPS";
        document.getElementById("wDesc").textContent = "Bitte wähle oben eine Stadt aus der Liste.";
      }
    );
    return;
  }
  localStorage.setItem("sj_weather_city", val);
  const [lat, lon, city] = val.split(",");
  loadWeather(lat, lon, city);
}

/* ==================== WO IST FLOHMARKT? (MAP & TOP-MÄRKTE) ==================== */
const TOP_MARKETS = [
  { name: "Flohmarkt Olympiapark München", city: "München", when: "Fr & Sa (07:00–16:00)", addr: "Parkharfe Olympiapark, 80809 München" },
  { name: "Flohmarkt München-Riem", city: "München", when: "Jeden Samstag (06:00–16:00)", addr: "Am Messeturm 4, 81829 München" },
  { name: "Flohmarkt Trabrennbahn Daglfing", city: "München", when: "Fr & Sa (06:00–15:00)", addr: "Rennbahnstraße 35, 81929 München" },
  { name: "Flohmarkt im Mauerpark", city: "Berlin", when: "Jeden Sonntag (09:00–18:00)", addr: "Bernauer Str. 63, 13355 Berlin" },
  { name: "Antik- & Flohmarkt Straße des 17. Juni", city: "Berlin", when: "Sa & So (10:00–17:00)", addr: "Straße des 17. Juni, 10623 Berlin" },
  { name: "Flohschanze (Altes Schlachthofgelände)", city: "Hamburg", when: "Jeden Samstag (08:00–16:00)", addr: "Neuer Kamp 30, 20357 Hamburg" },
  { name: "Flohmarkt am Schaumainkai (Mainufer)", city: "Frankfurt", when: "Jeden Samstag (09:00–14:00)", addr: "Schaumainkai, 60596 Frankfurt am Main" },
  { name: "Flohmarkt am Karlsplatz", city: "Stuttgart", when: "Jeden Samstag (08:00–16:00)", addr: "Karlsplatz, 70173 Stuttgart" },
  { name: "Flohmarkt Rheinaue", city: "Bonn / NRW", when: "Jeden 3. Samstag (Apr–Okt)", addr: "Ludwig-Erhard-Allee 20, 53175 Bonn" },
  { name: "Naschmarkt Flohmarkt", city: "Wien (AT)", when: "Jeden Samstag (06:30–14:00)", addr: "Linke Wienzeile, 1060 Wien" }
];

function renderTopMarkets() {
  const el = document.getElementById("topMarketsList");
  if (!el) return;
  el.innerHTML = TOP_MARKETS.map(
    (m) => `
    <div class="card">
      <div class="card-head">
        <span class="card-name">${m.name}</span>
        <span class="card-origin">${m.city}</span>
      </div>
      <div style="font-size:0.86rem;"><strong>🕒 Wann:</strong> ${m.when}<br/><strong>📍 Adresse:</strong> ${m.addr}</div>
      <a class="map-btn" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(m.name + " " + m.addr)}" target="_blank" rel="noopener">
        🗺️ Route in Google Maps starten
      </a>
    </div>`
  ).join("");
}

function openFlohmarktMaps() {
  const q = document.getElementById("flohPlzInput").value.trim();
  const query = q ? `Flohmarkt Trödelmarkt ${q}` : "Flohmarkt Trödelmarkt in meiner Nähe";
  window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`, "_blank");
}

function openWeekendCalendar() {
  const q = document.getElementById("flohPlzInput").value.trim();
  const query = q ? `Flohmarkt Termine dieses Wochenende ${q}` : "Flohmarkt Termine dieses Wochenende in meiner Nähe";
  window.open(`https://www.google.com/search?q=${encodeURIComponent(query)}`, "_blank");
}

/* ==================== FLOHMARKT-WERKZEUGE (EBAY, GOLD/SILBER, KASSENSTURZ) ==================== */
function openEbaySoldQuick() {
  const q = document.getElementById("ebayQuickInput").value.trim();
  if (!q) {
    alert("Bitte gib zuerst einen Suchbegriff ein (z. B. GUB Spezimatic).");
    return;
  }
  window.open(`https://www.ebay.de/sch/i.html?_nkw=${encodeURIComponent(q)}&LH_Sold=1&LH_Complete=1`, "_blank");
}

let currentMetalType = "gold";
let currentMetalPurity = 0.585;
let currentMetalLabel = "585 Gold (14K)";

function selectMetal(type, purity, label, btn) {
  currentMetalType = type;
  currentMetalPurity = purity;
  currentMetalLabel = label;
  document.querySelectorAll("#metalChips .chip").forEach((c) => c.classList.remove("active"));
  btn.classList.add("active");

  const defaultSpot = type === "gold"
    ? (localStorage.getItem("sj_spot_gold") || "85")
    : (localStorage.getItem("sj_spot_silver") || "0.95");
  document.getElementById("metalSpotLabel").textContent = type === "gold"
    ? "Richtkurs Feingold (€/g — anpassbar):"
    : "Richtkurs Feinsilber (€/g — anpassbar):";
  document.getElementById("metalSpotPrice").value = defaultSpot;
  calcMetalValue();
}

function saveMetalSpotAndCalc() {
  const val = document.getElementById("metalSpotPrice").value;
  if (currentMetalType === "gold") localStorage.setItem("sj_spot_gold", val);
  else localStorage.setItem("sj_spot_silver", val);
  calcMetalValue();
}

function calcMetalValue() {
  const grams = parseFloat(document.getElementById("metalGrams").value) || 0;
  const spot = parseFloat(document.getElementById("metalSpotPrice").value) || 0;
  const fineGrams = grams * currentMetalPurity;
  const marketVal = fineGrams * spot;
  const dealerLow = marketVal * 0.85;
  const dealerHigh = marketVal * 0.92;

  const out = document.getElementById("metalResult");
  if (!out) return;
  out.innerHTML = `
    <div class="verdict-box verdict-green" style="margin:8px 0 0 0;text-align:left;">
      <div style="font-size:0.85rem;opacity:0.9;">${grams} g &bull; ${currentMetalLabel} (= ${fineGrams.toFixed(2)} g Reinmetall)</div>
      <h2 style="margin:4px 0;">Börsenwert: ${marketVal.toFixed(2).replace(".", ",")} €</h2>
      <div style="font-size:0.88rem;font-weight:600;">Realistischer Ankauf / Schmelzwert (~85–92%): <strong>${dealerLow.toFixed(0)} € – ${dealerHigh.toFixed(0)} €</strong></div>
    </div>`;
}

/* ==================== FOTO-INVENTAR & VERKAUFS-KASSE (OFFLINE) ==================== */
let pendingInvPhoto = "";
let currentInvFilter = "all";

function getInvItems() {
  try { return JSON.parse(localStorage.getItem("sj_inventory_v1") || "[]"); } catch { return []; }
}

function saveInvItems(items) {
  try {
    localStorage.setItem("sj_inventory_v1", JSON.stringify(items));
  } catch (e) {
    alert("Speicher fast voll — bitte lösche sehr alte verkaufte Artikel.");
  }
  renderInventory();
}

function saveStandFee() {
  localStorage.setItem("sj_stand_fee", document.getElementById("invStandFee").value || "0");
  renderInventory();
}

function handleInvPhoto(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    const img = new Image();
    img.onload = () => {
      // Compress to crisp 240px thumbnail (~12 KB) so 100+ items fit offline in localStorage
      const maxDim = 240;
      const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
      const c = document.createElement("canvas");
      c.width = Math.round(img.width * scale);
      c.height = Math.round(img.height * scale);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      pendingInvPhoto = c.toDataURL("image/jpeg", 0.68);
      const prev = document.getElementById("invPhotoPreview");
      prev.src = pendingInvPhoto;
      prev.style.display = "block";
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

function addInvItem() {
  const items = getInvItems();
  if (!isUhrenUnlocked() && items.length >= FREE_INVENTORY_LIMIT) {
    openUnlockModal();
    return;
  }
  const name = document.getElementById("invName").value.trim();
  const buy = parseFloat(document.getElementById("invBuy").value) || 0;
  if (!name) {
    alert("Bitte gib einen Namen für den Artikel ein (z. B. Junghans Uhr).");
    return;
  }
  items.unshift({
    id: Date.now(),
    name,
    buy,
    sold: false,
    sellPrice: 0,
    photo: pendingInvPhoto || "./logo-round.png"
  });
  pendingInvPhoto = "";
  document.getElementById("invName").value = "";
  document.getElementById("invBuy").value = "";
  document.getElementById("invPhotoInput").value = "";
  const prev = document.getElementById("invPhotoPreview");
  prev.style.display = "none";
  prev.src = "";
  saveInvItems(items);
}

function markInvSold(id) {
  const items = getInvItems();
  const item = items.find((x) => x.id === id);
  if (!item) return;
  const valStr = prompt(`Für wie viel Euro wurde „${item.name}“ verkauft?`, item.sellPrice || "");
  if (valStr === null) return;
  const price = parseFloat(valStr.replace(",", "."));
  if (isNaN(price) || price < 0) {
    alert("Bitte eine gültige Zahl in Euro eingeben.");
    return;
  }
  item.sold = true;
  item.sellPrice = price;
  saveInvItems(items);
}

function unmarkInvSold(id) {
  const items = getInvItems();
  const item = items.find((x) => x.id === id);
  if (!item) return;
  item.sold = false;
  item.sellPrice = 0;
  saveInvItems(items);
}

function deleteInvItem(id) {
  if (!confirm("Diesen Artikel wirklich aus dem Inventar löschen?")) return;
  saveInvItems(getInvItems().filter((x) => x.id !== id));
}

function clearInventory() {
  if (!confirm("Neuen Flohmarkt-Tag starten und das gesamte Inventar leeren?")) return;
  localStorage.setItem("sj_stand_fee", "0");
  document.getElementById("invStandFee").value = "";
  saveInvItems([]);
}

function setInvFilter(f, btn) {
  currentInvFilter = f;
  document.querySelectorAll("#invFilterChips .chip").forEach((c) => c.classList.remove("active"));
  btn.classList.add("active");
  renderInventory();
}

function renderInventory() {
  const items = getInvItems();
  const standFee = parseFloat(localStorage.getItem("sj_stand_fee") || "0") || 0;
  const feeInput = document.getElementById("invStandFee");
  if (feeInput && document.activeElement !== feeInput) {
    feeInput.value = standFee > 0 ? standFee : "";
  }

  const soldItems = items.filter((x) => x.sold);
  const openItems = items.filter((x) => !x.sold);
  const totalRevenue = soldItems.reduce((s, x) => s + x.sellPrice, 0);
  const soldBuyCost = soldItems.reduce((s, x) => s + x.buy, 0);
  const totalAllBuy = items.reduce((s, x) => s + x.buy, 0);
  const netProfit = totalRevenue - soldBuyCost - standFee;

  const sumBox = document.getElementById("invSummaryBox");
  if (sumBox) {
    const unlocked = isUhrenUnlocked();
    const limitBanner = unlocked
      ? ""
      : items.length >= FREE_INVENTORY_LIMIT
        ? renderUnlockCTA(
            "Kostenloses Limit erreicht (5 / 5 Artikel)",
            "Ab dem 6. Artikel kannst du unbegrenzt Fotos & Verkäufe im Vollpaket (14,99 €) speichern!"
          )
        : `<div class="status-banner" style="margin-bottom:10px;">
            <span>📦 Kostenlos: <strong>${items.length} / ${FREE_INVENTORY_LIMIT} Artikel</strong> (ab dem 6. im Pro-Paket unbegrenzt)</span>
            <button class="unlock-mini-btn" onclick="openUnlockModal()">🔓 Pro</button>
          </div>`;

    sumBox.innerHTML = `
      ${limitBanner}
      <div class="verdict-box ${netProfit >= 0 ? "verdict-green" : "verdict-red"}" style="margin:0 0 10px 0;padding:12px;">
        <div style="font-size:0.84rem;">Echter Reingewinn (nach Einkauf &amp; Standgebühr):</div>
        <h2 style="margin:4px 0 0 0;">${netProfit >= 0 ? "+" : ""}${netProfit.toFixed(2).replace(".", ",")} €</h2>
      </div>
      <div class="inv-stats-grid">
        <div class="inv-stat-box">Einnahmen (${soldItems.length} verkauft)<strong>${totalRevenue.toFixed(0)} €</strong></div>
        <div class="inv-stat-box">Einkauf (verkaufte / gesamt)<strong>${soldBuyCost.toFixed(0)} € / ${totalAllBuy.toFixed(0)} €</strong></div>
        <div class="inv-stat-box">Standgebühr / Kosten<strong>-${standFee.toFixed(0)} €</strong></div>
        <div class="inv-stat-box">Noch im Lager (Offen)<strong>${openItems.length} Artikel</strong></div>
      </div>`;
  }

  const listEl = document.getElementById("invList");
  if (!listEl) return;

  const filtered = items.filter((x) =>
    currentInvFilter === "all" ? true : currentInvFilter === "sold" ? x.sold : !x.sold
  );

  if (filtered.length === 0) {
    listEl.innerHTML = `<div class="card" style="text-align:center;color:var(--muted);">Noch keine Artikel in dieser Ansicht. Fotografiere oben dein erstes Stück!</div>`;
    return;
  }

  listEl.innerHTML =
    filtered
      .map((x) => {
        const profit = x.sellPrice - x.buy;
        return `
        <div class="inv-item ${x.sold ? "sold" : ""}">
          <img class="inv-thumb" src="${x.photo}" alt="${x.name}" />
          <div class="inv-info">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:6px;">
              <strong style="font-size:0.98rem;color:var(--text);">${x.name}</strong>
              <button onclick="deleteInvItem(${x.id})" style="background:transparent;border:none;color:#FCA5A5;font-size:1rem;cursor:pointer;padding:2px 6px;">✕</button>
            </div>
            <div style="font-size:0.84rem;color:var(--muted);margin:3px 0 8px 0;">
              Einkauf: <strong>${x.buy} €</strong>
              ${x.sold ? ` &bull; Verkauft: <strong>${x.sellPrice} €</strong> &bull; <strong style="color:${profit >= 0 ? "var(--green-tx)" : "var(--red-tx)"};">Gewinn: ${profit >= 0 ? "+" : ""}${profit} €</strong>` : ` &bull; <em>Noch offen</em>`}
            </div>
            ${
              x.sold
                ? `<button class="sec-btn" style="padding:8px;font-size:0.8rem;" onclick="unmarkInvSold(${x.id})">↩️ Wieder auf „Offen“ setzen</button>`
                : `<button class="primary-btn" style="margin-top:0;padding:10px;font-size:0.86rem;" onclick="markInvSold(${x.id})">✅ ALS VERKAUFT MARKIEREN (€)</button>`
            }
          </div>
        </div>`;
      })
      .join("") +
    `<button class="sec-btn" style="margin-top:6px;padding:11px;font-size:0.84rem;" onclick="clearInventory()">🗑️ Neuen Flohmarkt-Tag starten (Liste leeren)</button>`;
}

/* ==================== INIT ==================== */
window.addEventListener("DOMContentLoaded", () => {
  applyFontScale();
  if (localStorage.getItem("sj_theme") === "light") {
    document.body.classList.add("light-mode");
    document.getElementById("themeBtn").textContent = "🌙";
  }
  if (!isRunningStandalone()) {
    const bar = document.getElementById("installBar");
    if (bar) bar.style.display = "block";
  }
  refreshAllUI();
  renderTopMarkets();
  calcMetalValue();
  renderInventory();

  // Load saved city weather (default München)
  const savedCity = localStorage.getItem("sj_weather_city") || "48.1351,11.5820,München";
  const sel = document.getElementById("wCitySelect");
  if (sel && Array.from(sel.options).some((o) => o.value === savedCity)) sel.value = savedCity;
  const [lat, lon, city] = savedCity.split(",");
  loadWeather(lat, lon, city);

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }
});
