"use strict";

const site = window.NAC_SITE;
const roadmap = document.querySelector("#roadmap-panel");
const welcome = document.querySelector("#welcome");
const next = document.querySelector("#welcome-next");
const back = document.querySelector("#welcome-back");
const heading = document.querySelector("#welcome-heading");
const copy = document.querySelector("#welcome-copy");
const link = document.querySelector("#welcome-link");
const counter = document.querySelector("#page-count");
const paypal = document.querySelector("[data-paypal]").href;
const official = "https://naruto-official.com/";
const steps = [
  {
    title: "Ein Fanprojekt.",
    text: "Akatsuki Chronicles entsteht aus Begeisterung für Naruto. Unterstütze bitte auch die offiziellen Manga, Anime und Spiele, damit die Menschen hinter dieser Welt weiter neue Geschichten erzählen können.",
    href: official,
    label: "Zur offiziellen Naruto-Seite"
  },
  {
    title: "Danke fürs Testen.",
    text: "Schön, dass du mit uns durch die Shinobi-Welt ziehst. Wenn ein Weg versperrt ist, ein Gespräch hängen bleibt oder eine Figur seltsam läuft, hilft uns dein Bugreport. Ein Bild der Stelle macht das Nachspielen leichter."
  },
  {
    title: "Wenn du etwas geben magst.",
    text: "Wenn dir das Spiel Freude macht, kannst du die Arbeit daran freiwillig mit einer Spende unterstützen. Auch mit einem Bugreport oder einer weiteren Testrunde hilfst du uns.",
    href: paypal,
    label: "Freiwillig über PayPal spenden"
  }
];
let step = 0;

function drawStep() {
  const page = steps[step];
  heading.textContent = page.title;
  copy.textContent = page.text;
  link.hidden = !page.href;
  if (page.href) {
    link.href = page.href;
    link.firstChild.textContent = page.label + " ";
  }
  next.firstChild.textContent = step === steps.length - 1 ? "Zur Website " : "Weiter ";
  back.hidden = step === 0;
  counter.textContent = (step + 1) + " von " + steps.length;
  document.querySelectorAll(".progress i").forEach((bar, index) => bar.classList.toggle("done", index <= step));
}
function openWelcome() {
  step = 0;
  drawStep();
  welcome.showModal();
  next.focus({preventScroll: true});
}
next.addEventListener("click", () => {
  if (step < steps.length - 1) {
    ++step;
    drawStep();
  } else {
    welcome.close();
  }
});
back.addEventListener("click", () => {
  if (step > 0) {
    --step;
    drawStep();
    if (step === 0) next.focus();
  }
});
document.querySelector("#welcome-open").addEventListener("click", openWelcome);
document.querySelectorAll('a[href="#roadmap"]').forEach(anchor => anchor.addEventListener("click", () => { roadmap.open = true; }));
if (location.hash === "#roadmap") roadmap.open = true;

if (site) {
  document.querySelector("#apk").href = site.apkUrl;
  const releaseLink = document.querySelector("#release");
  const versionLabel = document.querySelector("#version");
  const platformSwitch = document.querySelector(".platform-switch");
  if (site.pcUrl) document.querySelector("#pc").href = site.pcUrl;
  function showPlatformVersion(platform) {
    const pc = platform === "pc" && Number.isInteger(site.pcRevision);
    const platformId = pc ? "pc" : "apk";
    const baseRevision = pc ? site.pcRevision : site.revision;
    const update = site.gameplayUpdate;
    const hasUpdate = update && Number.isInteger(update.revision)
      && update.revision > baseRevision && update.baseId === (pc ? site.pcBaseId : site.baseId)
      && Array.isArray(update.platforms) && update.platforms.includes(platformId);
    versionLabel.textContent = hasUpdate
      ? (pc ? "PC" : "Android") + " · Basis R" + baseRevision + " · Spielupdate R" + update.revision
      : pc ? "PC · R" + site.pcRevision
        : site.delivery === "full_content" ? "Android · R" + site.revision : "Spielstand " + site.version;
    const updateNote = document.querySelector("#gameplay-update");
    if (updateNote) {
      updateNote.hidden = !hasUpdate;
      if (hasUpdate) {
        const size = new Intl.NumberFormat("de-DE", {minimumFractionDigits: 2, maximumFractionDigits: 2})
          .format(update.bytes / 1000000);
        document.querySelector("#gameplay-update-title").textContent =
          "Kumulatives Spielupdate R" + update.revision + " · " + size + " MB. ";
        document.querySelector("#gameplay-update-copy").textContent =
          "Im Hauptmenü „Update laden“ wählen. Nach dem Download das Spiel vollständig schließen und neu starten. "
          + "Der Download oben installiert die R" + baseRevision + "-Basis; das Spielupdate wird danach separat geladen. ";
        const updateLink = document.querySelector("#gameplay-update-release");
        updateLink.href = update.releaseUrl;
        updateLink.textContent = "Neuerungen zu R" + update.revision;
      }
    }
    releaseLink.href = pc ? site.pcReleaseUrl : site.releaseUrl;
    const installationLink = pc ? site.pcDelivery === "bundled_content" : site.delivery === "full_content";
    releaseLink.firstChild.textContent = installationLink
      ? "Installation & Neuerungen " : "Versionshinweise ";
  }
  if (platformSwitch) {
    platformSwitch.addEventListener("click", event => {
      const button = event.target.closest("button[data-platform]");
      if (button) showPlatformVersion(button.dataset.platform);
    });
  }
  showPlatformVersion("apk");
  if (new URLSearchParams(location.search).get("platform") === "pc") {
    const pcButton = platformSwitch?.querySelector('button[data-platform="pc"]');
    if (pcButton) pcButton.click();
  }
  const target = document.querySelector("#milestones");
  if (Array.isArray(site.roadmap) && site.roadmap.length) {
    target.replaceChildren();
    for (const state of ["Spielbar", "Im Test", "Geplant"]) {
      const entries = site.roadmap.filter(entry => entry.status === state);
      if (!entries.length) continue;
      const group = document.createElement("details");
      group.className = "milestone-group";
      group.open = state === "Geplant";
      const label = document.createElement("summary");
      label.textContent = state + " (" + entries.length + ")";
      group.append(label);
      for (const entry of entries) {
        const row = document.createElement("article");
        row.className = "mile";
        const title = document.createElement("h3");
        title.textContent = entry.title;
        const body = document.createElement("p");
        body.textContent = entry.text;
        row.append(title, body);
        group.append(row);
      }
      target.append(group);
    }
  }
}
openWelcome();

// Versteckter Website-Counter: ausschließlich zehn Klicks auf den APK-Ansichtsumschalter.
// Der vorhandene APK/PC-Umschalter und sämtliche Downloadlinks bleiben unverändert.
(function setupHiddenSiteCounter() {
  const api = "https://nac-site-counter.smxn-vs-lobby.workers.dev";
  const apkSwitch = document.querySelector('.platform-switch button[data-platform="apk"]');
  if (!apkSwitch) return;

  // Anonyme, dauerhafte Browserkennung für die Besucherzählung; keine IP-Adressen.
  try {
    const key = "nac_counter_visitor_v1";
    let visitorId = localStorage.getItem(key);
    if (!visitorId && crypto.randomUUID) {
      visitorId = crypto.randomUUID();
      localStorage.setItem(key, visitorId);
    }
    if (visitorId) {
      fetch(api + "/api/visit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ visitorId })
      }).catch(() => {});
    }
  } catch (_) {}

  // Count only the actual download links; never intercept navigation.
  for (const platform of ["apk", "pc"]) {
    document.querySelector("a#" + platform)?.addEventListener("click", () => {
      fetch(api + "/api/download-click", {
        method: "POST", body: platform, keepalive: true
      }).catch(() => {});
    });
  }

  const dialog = document.createElement("dialog");
  dialog.id = "nac-hidden-counter";
  const counterStyle = document.createElement("style");
  counterStyle.textContent = `
    #nac-hidden-counter{width:min(560px,calc(100% - 28px));padding:0;border:1px solid #ad8e55;background:#18171c;color:#f4f0e8;box-shadow:0 24px 100px #000b}
    #nac-hidden-counter::backdrop{background:#08070bd9;backdrop-filter:blur(4px)}
    #nac-hidden-counter .nac-counter-box{padding:clamp(20px,4vw,32px)}
    #nac-hidden-counter header{display:flex;align-items:center;justify-content:space-between;gap:12px;border-bottom:1px solid #4c4134;padding-bottom:13px}
    #nac-hidden-counter header small{color:#ddc28e;letter-spacing:.18em;font-size:.68rem}
    #nac-hidden-counter h2{font:400 clamp(1.4rem,4vw,2rem) Georgia,serif;color:#ddc28e;margin-top:5px}
    #nac-hidden-counter button{border:1px solid #655740;background:#242229;color:#f4f0e8;padding:9px 14px;border-radius:3px;cursor:pointer}
    #nac-hidden-counter .nac-counter-close{font-size:1.5rem;width:38px;height:38px;padding:0}
    #nac-hidden-counter .nac-counter-values{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1px;background:#4c4134;border:1px solid #4c4134;margin:18px 0}
    #nac-hidden-counter .nac-counter-values>div{background:#222127;padding:17px 8px;display:grid;gap:5px;text-align:center;min-width:0}
    #nac-hidden-counter strong{font:400 clamp(1.55rem,5vw,2.4rem) Georgia,serif;color:#ddc28e;overflow-wrap:anywhere}
    #nac-hidden-counter .nac-counter-values span,#nac-hidden-counter .nac-counter-status{font-size:.82rem;color:#aaa49a}
    #nac-hidden-counter .nac-counter-status{min-height:1.4em}
    #nac-hidden-counter button:hover{border-color:#ddc28e;color:#ddc28e}
    @media(max-width:420px){#nac-hidden-counter .nac-counter-values>div{padding:13px 4px}#nac-hidden-counter .nac-counter-values span{font-size:.7rem}}
  `;
  document.head.append(counterStyle);
  dialog.innerHTML = `
    <section class="nac-counter-box">
      <header><div><small>AKATSUKI CHRONICLES</small><h2>Website-Statistik</h2></div>
        <button type="button" class="nac-counter-close" aria-label="Schließen">×</button></header>
      <div class="nac-counter-values">
        <div><strong id="nac-stat-visitors">–</strong><span>Besucher</span></div>
        <div><strong id="nac-stat-apk">–</strong><span>APK-Downloads</span></div>
        <div><strong id="nac-stat-pc">–</strong><span>PC-Downloads</span></div>
      </div>
      <p class="nac-counter-status" role="status">Statistik wird geladen …</p>
      <button type="button" class="nac-counter-refresh">Aktualisieren</button>
    </section>`;
  document.body.append(dialog);

  const status = dialog.querySelector(".nac-counter-status");
  const fmt = new Intl.NumberFormat("de-DE");
  async function refresh() {
    status.textContent = "Statistik wird geladen …";
    try {
      const response = await fetch(api + "/api/stats", { cache: "no-store" });
      if (!response.ok) throw new Error("HTTP " + response.status);
      const data = await response.json();
      dialog.querySelector("#nac-stat-visitors").textContent = fmt.format(data.visitors || 0);
      dialog.querySelector("#nac-stat-apk").textContent = fmt.format(data.apkDownloads || 0);
      dialog.querySelector("#nac-stat-pc").textContent = fmt.format(data.pcDownloads || 0);
      status.textContent = "Aktualisiert: " + new Date().toLocaleTimeString("de-DE");
    } catch (_) {
      status.textContent = "Statistik momentan nicht erreichbar.";
    }
  }
  function show() {
    if (!dialog.open) dialog.showModal();
    refresh();
  }
  dialog.querySelector(".nac-counter-close").addEventListener("click", () => dialog.close());
  dialog.querySelector(".nac-counter-refresh").addEventListener("click", refresh);
  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });

  let clicks = 0;
  let lastClick = 0;
  apkSwitch.addEventListener("click", () => {
    const now = Date.now();
    clicks = now - lastClick <= 1800 ? clicks + 1 : 1;
    lastClick = now;
    if (clicks === 10) {
      clicks = 0;
      lastClick = 0;
      show();
    }
  });
})();