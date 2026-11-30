function pitchDirectInit() {
  const zone = document.querySelector("[data-pitch]");
  const params = new URLSearchParams(location.search);
  const sansAnim = document.documentElement.classList.contains("sans-animation") || matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (params.has("imprimer")) {
    document.body.classList.add("pitch-impression");
    const d = Donnees.lire();
    zone.innerHTML = DIAPOS.map((x, n) => x.imprimer === false ? "" : `<div class="pitch-page"><div class="pitch-scene pitch-scene--imp">${Pitch.rendre(n, d, { statique: true })}</div></div>`).join("");
    document.body.dataset.pret = "1";
    if (params.get("imprimer") === "auto") setTimeout(() => print(), 600);
    return;
  }

  let n = -1, scene = null, ajuster = null, vue = null, chargement = null, avantVotes = null;

  function charger3d() {
    if (window.Rosalie3D) return Promise.resolve();
    if (chargement) return chargement;
    const un = src => new Promise((ok, ko) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = ko; document.head.appendChild(s); });
    chargement = un("js/lib/three.min.js").then(() => un("js/lib/gltf.min.js")).then(() => un("js/rosalie3d-modele.js")).then(() => un("js/rosalie3d.js"));
    return chargement;
  }
  function monter3d() {
    const cible = scene && scene.querySelector("[data-pitch-3d]");
    if (!cible) return;
    charger3d().then(() => {
      if (!scene || !scene.contains(cible) || !(window.Rosalie3D && Rosalie3D.possible())) { if (cible.isConnected) cible.innerHTML = `<img class="devoile__img" src="img/pitch/rosalie-3d.png" alt="La Rosalie">`; return; }
      cible.innerHTML = `<div class="r3d" style="width:100%;height:100%"></div>`;
      vue = new Rosalie3D.Vue(cible.firstChild, { fond: "nuit", zoom: false, tourne: true, sol: true, cadrage: 2.6, hauteur: .06 });
      vue.demarrer().catch(() => { cible.innerHTML = `<img class="devoile__img" src="img/pitch/rosalie-3d.png" alt="La Rosalie">`; });
    }).catch(() => { cible.innerHTML = `<img class="devoile__img" src="img/pitch/rosalie-3d.png" alt="La Rosalie">`; });
  }
  function monterDemo() {
    if (document.querySelector(".demo-live")) return;
    const w = document.createElement("div");
    w.className = "demo-live";
    w.innerHTML = `<iframe src="index.html" title="Le site Cycle'Up en direct"></iframe><div class="demo-live__barre"><button type="button" data-demo="-1">← Diapo précédente</button><p><strong>Démonstration en direct</strong> · le vrai site, comme le verront les habitants</p><button type="button" data-demo="1">Diapo suivante →</button></div>`;
    w.querySelectorAll("[data-demo]").forEach(b => b.addEventListener("click", () => allerDiapo((Donnees.lire().soutenance.diapo || 0) + Number(b.dataset.demo))));
    const f = w.querySelector("iframe");
    f.addEventListener("load", () => {
      try {
        f.contentDocument.addEventListener("keydown", e => {
          if (e.key === "PageDown" || e.key === "PageUp") { e.preventDefault(); allerDiapo((Donnees.lire().soutenance.diapo || 0) + (e.key === "PageDown" ? 1 : -1)); }
        });
      } catch (e) {}
    });
    document.body.appendChild(w);
    document.body.classList.add("pitch-demo");
    setTimeout(() => { try { f.focus(); } catch (e) {} }, 300);
  }
  function libererDemo() {
    const w = document.querySelector(".demo-live");
    if (w) w.remove();
    document.body.classList.remove("pitch-demo");
  }
  function liberer3d() { if (vue) { try { vue.liberer(); } catch (e) {} vue = null; } }

  function pluie(nb) {
    const z = scene.querySelector("[data-pluie]"); if (!z || sansAnim) return;
    const couleurs = ["#5E8A72", "#F2B705", "#C8462B", "#F3EDE0", "#47D995", "#586CDC"];
    z.innerHTML = Array.from({ length: nb }, (_, i) => { const t = 24 + Math.random() * 30; return `<span style="left:${Math.random() * 100}%;width:${t}px;height:${t}px;background:${couleurs[i % couleurs.length]};animation-delay:${(Math.random() * 1.8).toFixed(2)}s;animation-duration:${(2.6 + Math.random() * 2).toFixed(2)}s;--derive:${Math.round((Math.random() - .5) * 260)}px;--tour:${Math.round((Math.random() - .5) * 900)}deg"></span>`; }).join("");
  }
  function compter() {
    scene.querySelectorAll("[data-compte]").forEach(el => {
      const fin = Number(el.dataset.compte), suf = /%/.test(el.textContent) ? " %" : "";
      if (sansAnim) return;
      const t0 = performance.now();
      const pas = t => { const k = Math.min(1, (t - t0) / 1800); el.textContent = Outils.nombre(Math.round(fin * (1 - Math.pow(1 - k, 3)))) + suf; if (k < 1) requestAnimationFrame(pas); };
      requestAnimationFrame(pas);
    });
  }
  function urnes(d) {
    const z = scene && scene.querySelector("[data-urnes-p]"); if (!z) return;
    const q = d.questions.find(x => x.id === QUESTION_SOUTENANCE.id);
    const v = q ? q.votes : { accord: 0, hesite: 0, contre: 0 }, t = Outils.total(v), max = Math.max(1, v.accord, v.hesite, v.contre);
    ["accord", "hesite", "contre"].forEach(k => {
      const u = z.querySelector(`[data-u="${k}"]`);
      u.querySelector(".urne-p__niveau").style.height = (v[k] / max * 88) + "%";
      u.querySelector(".urne-p__pc").textContent = (t ? Math.round(v[k] / t * 100) : 0) + " %";
      u.querySelector("b").textContent = Outils.nombre(v[k]);
      if (avantVotes && v[k] > avantVotes[k] && !sansAnim) { const j = document.createElement("span"); j.className = "urne-p__jeton"; u.querySelector(".urne-p__verre").appendChild(j); setTimeout(() => j.remove(), 900); }
    });
    avantVotes = { ...v };
    scene.querySelector("[data-vt]").textContent = Outils.nombre(t);
  }

  async function qr() {
    const zq = scene && scene.querySelector("[data-pitch-qr]"); if (!zq) return;
    if (!Donnees.serveur) { zq.innerHTML = `<p><strong>Démo hors ligne.</strong> Version de démonstration en ligne : le vote de la salle par QR code n'est pas disponible ici.</p>`; return; }
    try {
      const i = await (await fetch("/api/info", { cache: "no-store" })).json();
      const local = ["localhost", "127.0.0.1"].includes(location.hostname);
      const url = (local ? (i.adresses[0] || location.origin) : location.origin) + "/avis.html";
      const code = qrcode(0, "M"); code.addData(url); code.make();
      zq.innerHTML = code.createSvgTag({ cellSize: 8, margin: 2, scalable: true });
      scene.querySelector("[data-pitch-adresse]").textContent = url.replace(/^https?:\/\//, "");
    } catch (e) { zq.innerHTML = `<p>Serveur injoignable</p>`; }
  }

  function afficher(force) {
    const d = Donnees.lire(), m = Math.max(0, Math.min(DIAPOS.length - 1, (d.soutenance && d.soutenance.diapo) || 0));
    if (m === n && !force) {
      if (DIAPOS[n].id === "vote") urnes(d);
      if (DIAPOS[n].id === "tests" || DIAPOS[n].id === "corrections" || DIAPOS[n].id === "bilan") {
        const neuf = Pitch.rendre(n, d, {});
        if (neuf !== scene.dataset.html) { scene.innerHTML = neuf; scene.dataset.html = neuf; scene.classList.remove("pitch-scene--entre"); }
      }
      return;
    }
    const ancien = scene, sens = m >= n ? 1 : -1;
    if (DIAPOS[n] && DIAPOS[n].id === "devoilement") liberer3d();
    if (DIAPOS[n] && DIAPOS[n].id === "demo") libererDemo();
    n = m;
    const r = Pitch.monter(document.createElement("div"), n, d, {});
    const sc = r.scene;
    sc.dataset.html = Pitch.rendre(n, d, {});
    sc.querySelectorAll("[data-a]").forEach((el, i) => el.style.setProperty("--i", i));
    if (!document.hidden) sc.classList.add("pitch-scene--entre");
    if (!sansAnim) sc.style.setProperty("--sens", sens);
    zone.appendChild(sc);
    scene = sc;
    ajuster = () => { const k = Math.min(innerWidth / 1920, innerHeight / 1080); sc.style.transform = `translate(-50%,-50%) scale(${k})`; if (ancien && ancien.isConnected) ancien.style.transform = sc.style.transform; };
    ajuster();
    if (ancien) { ancien.classList.add("pitch-scene--sort"); setTimeout(() => ancien.remove(), sansAnim ? 0 : 650); }
    document.title = `${String(n).padStart(2, "0")} · ${DIAPOS[n].titre} · Pitch Cycle'Up`;
    avantVotes = null;
    const id = DIAPOS[n].id;
    if (id === "demo") monterDemo();
    if (id === "vote") { urnes(d); qr(); }
    if (id === "verdict") { compter(); pluie(70); }
    if (id === "merci") { compter(); pluie(46); }
  }

  addEventListener("resize", () => ajuster && ajuster());
  document.addEventListener("donnees-modifiees", () => afficher(false));
  document.addEventListener("keydown", e => {
    const actuel = Donnees.lire().soutenance.diapo || 0;
    if (["ArrowRight", "PageDown", " ", "Enter"].includes(e.key)) { e.preventDefault(); allerDiapo(actuel + 1); }
    else if (["ArrowLeft", "PageUp", "Backspace"].includes(e.key)) { e.preventDefault(); allerDiapo(actuel - 1); }
    else if (e.key === "Home") allerDiapo(0);
    else if (e.key === "End") allerDiapo(DIAPOS.length - 1);
    else if (e.key.toLowerCase() === "f") { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen?.(); }
    else if (e.key.toLowerCase() === "b") document.body.classList.toggle("pitch-noir");
  });
  let minuterie = null;
  addEventListener("mousemove", () => { document.body.classList.remove("pitch-cache-souris"); clearTimeout(minuterie); minuterie = setTimeout(() => document.body.classList.add("pitch-cache-souris"), 2500); });
  zone.addEventListener("click", e => { if (e.target.closest("a, button")) return; const actuel = Donnees.lire().soutenance.diapo || 0; allerDiapo(actuel + (e.clientX < innerWidth / 4 ? -1 : 1)); });
  afficher(true);
}
document.addEventListener("DOMContentLoaded", pitchDirectInit);
