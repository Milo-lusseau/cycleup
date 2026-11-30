const ZONE_PAR_CATEGORIE = { toit: "toit", roue: "roues", siege: "sieges", panneau: "carrosserie", montant: "structure", chassis: "chassis", pneu: "roues" };
const CATEGORIE_PAR_ZONE = { toit: "toit", roues: "roue", sieges: "siege", carrosserie: "panneau", structure: "montant", chassis: "chassis", fanion: "montant", ardoise: "panneau", qr: "panneau", urne: "chassis", compteur: "panneau", plaque: "chassis", ailleurs: "chassis" };

function garage3dInit() {
  const bloc = document.querySelector("[data-scene3d]");
  if (!bloc) return;
  const bascule = document.querySelector("[data-bascule-scene]"), sceneDessin = document.querySelector("[data-scene]");
  const aideDessin = document.querySelector("[data-aide-dessin]"), aide3d = document.querySelector("[data-aide-3d]");
  const possible = window.Rosalie3D && Rosalie3D.possible() && !document.documentElement.classList.contains("simplifie");
  let actif = false, vue = null, ancres = {};

  function choisir(mode) {
    actif = mode === "3d" && possible;
    bloc.hidden = !actif; sceneDessin.hidden = actif;
    aide3d.hidden = !actif; aideDessin.hidden = actif;
    bascule.querySelectorAll("[data-scene-mode]").forEach(b => b.setAttribute("aria-selected", String(b.dataset.sceneMode === (actif ? "3d" : "dessin"))));
    Perso.ecrire("scene-mode", actif ? "3d" : "dessin");
    if (actif && !vue) monter();
    if (vue) { vue.actif = actif; if (actif) { vue.redimensionner(); vue.boucle(); } }
    if (window.Garage) window.Garage.fermerFiche();
    document.dispatchEvent(new CustomEvent("garage-mode", { detail: { troisD: actif } }));
  }

  function calculerAncres() {
    const boites = {};
    vue.maillages.forEach(m => {
      m.geometry.computeBoundingBox();
      const c = m.userData.categorie;
      boites[c] = boites[c] ? boites[c].union(m.geometry.boundingBox) : m.geometry.boundingBox.clone();
    });
    Object.entries(boites).forEach(([c, b]) => {
      const mi = [(b.min.x + b.max.x) / 2, (b.min.y + b.max.y) / 2, (b.min.z + b.max.z) / 2];
      ancres[c] = c === "toit" ? [mi[0], mi[1], b.max.z + .2]
        : c === "roue" ? [b.max.x - .2, b.min.y + (b.max.y - b.min.y) * .18, b.min.z + (b.max.z - b.min.z) * .5]
        : c === "panneau" ? [b.max.x, mi[1], mi[2]]
        : c === "montant" ? [b.max.x, b.min.y, b.max.z - 2]
        : c === "siege" ? [mi[0], mi[1], b.max.z + .4]
        : [b.max.x, mi[1], b.min.z + (b.max.z - b.min.z) * .35];
    });
  }

  function monter() {
    vue = new Rosalie3D.Vue(bloc.querySelector("[data-r3d]"), { fond: "studio", tourne: true, zoom: true });
    vue.demarrer().then(() => {
      calculerAncres();
      vue.on("clic", h => document.dispatchEvent(new CustomEvent("garage3d-clic", { detail: h })));
      vue.on("image", () => document.dispatchEvent(new CustomEvent("garage3d-image")));
      const bulle = bloc.querySelector("[data-survol3d]");
      vue.on("survol", h => {
        if (!h) { bulle.hidden = true; return; }
        const z = typeof ZONES !== "undefined" ? ZONES[zone(h)] : null;
        bulle.hidden = false;
        bulle.textContent = bloc.classList.contains("mode-idee") ? `${z ? z.nom : "Ici"} · cliquez pour proposer` : (z ? z.nom : "");
        bulle.style.transform = `translate(${h.x + 14}px, ${h.y + 14}px)`;
      });
      bloc.querySelector("[data-r3d]").addEventListener("pointerleave", () => { bulle.hidden = true; });
      document.dispatchEvent(new CustomEvent("garage3d-pret"));
    }).catch(() => { choisir("dessin"); bascule.hidden = true; });
  }

  function zone(h) {
    if (!h) return "ailleurs";
    if (h.categorie === "chassis" && vue && h.point[2] > (vue.bornes.mn[2] + (vue.bornes.mx[2] - vue.bornes.mn[2]) * .42)) return "structure";
    return ZONE_PAR_CATEGORIE[h.categorie] || "ailleurs";
  }
  function graine(id) { let h = 0; for (const c of String(id)) h = (h * 31 + c.charCodeAt(0)) | 0; return (h % 1000) / 1000; }

  window.Garage3D = {
    actif: () => actif && !!vue && vue.pret,
    zone,
    position(a) {
      if (a.p3) return a.p3;
      const base = ancres[CATEGORIE_PAR_ZONE[a.zone] || "chassis"] || [0, 0, 0], g = graine(a.id);
      return [base[0], base[1] + (g - .5) * 6, base[2] + (g - .5) * 1.5];
    },
    projeter: p => vue.projeter(p),
    vers: (p, duree) => vue.vers(p, duree),
    vue: () => vue,
  };

  if (!possible) return;
  bascule.hidden = false;
  bascule.addEventListener("click", e => { const b = e.target.closest("[data-scene-mode]"); if (b) choisir(b.dataset.sceneMode); });
  bloc.querySelectorAll("[data-rendu3d]").forEach(b => b.addEventListener("click", () => {
    if (!vue || !vue.pret) return;
    vue.mode(b.dataset.rendu3d);
    bloc.querySelectorAll("[data-rendu3d]").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
    bloc.classList.toggle("scene3d--plan", b.dataset.rendu3d === "plan");
  }));
  bloc.querySelector("[data-eclater]").addEventListener("click", e => {
    if (!vue || !vue.pret) return;
    const on = e.currentTarget.getAttribute("aria-pressed") !== "true";
    e.currentTarget.setAttribute("aria-pressed", String(on));
    vue.eclater(on ? 1 : 0); vue.interagi();
    bloc.classList.toggle("scene3d--eclatee", on);
    Outils.annoncer(on ? "Vue éclatée : 1 473 pièces séparées." : "Rosalie remontée.");
  });
  bloc.querySelector("[data-recentrer]").addEventListener("click", () => { if (!vue) return; vue.dist = 1; vue.pitch = .2; vue.vers([1, 0, 0]); });
  bloc.querySelector("[data-photo3d]").addEventListener("click", () => {
    if (!vue || !vue.pret) return;
    const url = vue.image(1600, 1100);
    const img = new Image();
    img.onload = () => {
      const c = document.createElement("canvas"); c.width = 1600; c.height = 1280;
      const x = c.getContext("2d");
      x.fillStyle = bloc.classList.contains("scene3d--plan") ? "#14273A" : "#F3EDE0"; x.fillRect(0, 0, 1600, 1280);
      x.drawImage(img, 0, 0);
      x.fillStyle = "#1F4D3A"; x.fillRect(0, 1100, 1600, 180);
      x.fillStyle = "#F2B705"; x.font = "64px Anton, Arial Narrow, sans-serif"; x.fillText("LA ROSALIE DE CYCLE'UP", 60, 1190);
      x.fillStyle = "#F3EDE0"; x.font = "bold 28px Atkinson Hyperlegible, Arial"; x.fillText("Chaque avis fait avancer la Rosalie · cycleup.fr", 60, 1240);
      c.toBlob(b => Outils.telecharger("rosalie-3d.png", b));
      Outils.annoncer("Photo de la Rosalie téléchargée.");
    };
    img.src = url;
  });
  choisir(Perso.lire("scene-mode", "3d"));
}
document.addEventListener("DOMContentLoaded", () => setTimeout(garage3dInit, 0));
