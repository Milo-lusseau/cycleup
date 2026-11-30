const ZONES = {
  toit: { nom: "Le toit à carreaux", icone: "⛱" },
  fanion: { nom: "Le fanion GPS", icone: "⚑" },
  ardoise: { nom: "L'ardoise", icone: "▤" },
  sieges: { nom: "Les sièges", icone: "▢" },
  urne: { nom: "L'urne à jetons", icone: "●" },
  carrosserie: { nom: "La carrosserie", icone: "▬" },
  qr: { nom: "Le QR code", icone: "▦" },
  compteur: { nom: "Le compteur", icone: "⓪" },
  plaque: { nom: "La plaque", icone: "▭" },
  roues: { nom: "Les roues", icone: "◎" },
  structure: { nom: "Les montants et arceaux", icone: "┃" },
  chassis: { nom: "Le châssis", icone: "▭" },
  ailleurs: { nom: "Ailleurs sur la Rosalie", icone: "✚" },
};
const TYPES_IDEE = {
  ameliorer: { nom: "Améliorer", verbe: "améliorer" },
  ajouter: { nom: "Ajouter", verbe: "ajouter" },
  retirer: { nom: "Retirer", verbe: "retirer" },
};
const ETATS_IDEE = { publiee: "À l'étude", retenue: "Retenue", attente: "En relecture", refusee: "Non retenue" };

function zoneDe(vue, x, y) {
  const dans = (x0, y0, x1, y1) => x >= x0 && x <= x1 && y >= y0 && y <= y1;
  const roue = (cx, cy, r) => (x - cx) ** 2 + (y - cy) ** 2 <= r * r;
  if (vue === "fr" || vue === "es") {
    const m = vue === "es" ? 640 - x : x;
    const d = (x0, y0, x1, y1) => m >= x0 && m <= x1 && y >= y0 && y <= y1;
    if (d(555, -40, 620, 8)) return "fanion";
    if (d(200, 28, 592, 56)) return "toit";
    if (d(466, 248, 564, 298)) return "ardoise";
    if (d(506, 296, 538, 326)) return "qr";
    if (d(72, 236, 122, 272)) return "urne";
    if ((m - 190) ** 2 + (y - 304) ** 2 <= 2500 || (m - 497) ** 2 + (y - 336) ** 2 <= 900) return "roues";
    if (d(280, 140, 562, 249)) return "sieges";
    if (d(130, 184, 576, 330)) return "carrosserie";
    if (d(120, 46, 590, 250)) return "structure";
    if (d(40, 270, 140, 334)) return "chassis";
    return "ailleurs";
  }
  if (vue === "arriere") {
    if (dans(420, -36, 456, 4)) return "fanion";
    if (dans(188, 30, 452, 52)) return "toit";
    if (dans(258, 192, 382, 232)) return "compteur";
    if (dans(258, 276, 382, 312)) return "plaque";
    if ([200, 320, 440].some(cx => dans(cx - 12, 256, cx + 12, 354))) return "roues";
    if (dans(250, 140, 390, 330)) return "carrosserie";
    if (dans(196, 46, 444, 330)) return "structure";
    return "ailleurs";
  }
  if (dans(10, 236, 72, 276)) return "fanion";
  if (dans(510, 140, 562, 182)) return "urne";
  if (dans(140, 130, 340, 190) || dans(90, 118, 134, 202)) return "sieges";
  if (dans(99, 55, 474, 265)) return "toit";
  if (dans(408, 40, 476, 280)) return "roues";
  if (dans(474, 60, 600, 260)) return "structure";
  return "ailleurs";
}

function atelierInit() {
  const scene = document.querySelector("[data-scene]"), cadre = scene.querySelector(".scene__rosalie");
  const bouton = document.querySelector("[data-mode-idee]"), panneau = document.querySelector("[data-panneau-idee]");
  const mur = document.querySelector("[data-mur]"), filtres = document.querySelector("[data-mur-filtres]");
  const nomsVues = { fr: "côté français", es: "côté espagnol", arriere: "arrière", dessus: "dessus", "3d": "en 3D" };
  const bloc3d = document.querySelector("[data-scene3d]"), calque3d = document.querySelector("[data-epingles3d]");
  const troisD = () => !!(window.Garage3D && window.Garage3D.actif());
  let actif = false, brouillon = null, ouverte = null, filtre = "toutes", tri = "soutiens";
  const mesSoutiens = () => Perso.lire("soutiens-rosalie", []);
  const visibles = () => Donnees.lire().ameliorations.filter(a => a.etat === "publiee" || a.etat === "retenue");

  function basculer(on) {
    actif = on;
    scene.classList.toggle("mode-idee", on);
    if (bloc3d) bloc3d.classList.toggle("mode-idee", on);
    bouton.setAttribute("aria-pressed", String(on));
    bouton.innerHTML = on ? "✕ Annuler" : `<span aria-hidden="true">💡</span> Proposer une amélioration`;
    document.querySelector("[data-bandeau-idee]").hidden = !on;
    if (on) window.Garage.fermerFiche();
    else { brouillon = null; panneau.hidden = true; }
    epingles();
  }

  function epingles3d() {
    if (!calque3d) return;
    if (!troisD()) { calque3d.innerHTML = ""; return; }
    let html = visibles().map(a => `<button type="button" class="epingle3d ${a.etat === "retenue" ? "epingle3d--retenue" : ""} ${ouverte === a.id ? "epingle3d--ouverte" : ""}" data-amelioration3d="${a.id}" aria-label="Idée pour ${ZONES[a.zone].nom} : ${Outils.echapper(a.texte)}"><span aria-hidden="true">${a.etat === "retenue" ? "✓" : "💡"}</span>${a.soutiens}</button>`).join("");
    if (brouillon && brouillon.p3) html += `<span class="epingle3d epingle3d--brouillon" data-brouillon3d aria-hidden="true">+</span>`;
    calque3d.innerHTML = html;
    placer3d();
  }
  function placer3d() {
    if (!calque3d || !troisD()) return;
    const liste = Donnees.lire().ameliorations;
    calque3d.querySelectorAll("[data-amelioration3d]").forEach(b => {
      const a = liste.find(x => x.id === b.dataset.amelioration3d); if (!a) return;
      const p = window.Garage3D.projeter(window.Garage3D.position(a));
      b.style.transform = `translate(${p.x}px, ${p.y}px)`;
      b.classList.toggle("epingle3d--derriere", !p.devant);
    });
    const br = calque3d.querySelector("[data-brouillon3d]");
    if (br && brouillon && brouillon.p3) { const p = window.Garage3D.projeter(brouillon.p3); br.style.transform = `translate(${p.x}px, ${p.y}px)`; }
  }

  function epingles() {
    epingles3d();
    const svg = cadre.querySelector("svg");
    if (!svg) return;
    svg.querySelectorAll(".epingle").forEach(e => e.remove());
    const vue = window.Garage.vue();
    if (vue === "rendu") return;
    let html = visibles().filter(a => a.vue === vue).map(a => `<g class="epingle ${a.etat === "retenue" ? "epingle--retenue" : ""} ${ouverte === a.id ? "epingle--ouverte" : ""}" data-amelioration="${a.id}" tabindex="0" role="button" aria-label="Idée pour ${ZONES[a.zone].nom} : ${Outils.echapper(a.texte)}">
      <path d="M${a.x} ${a.y} l-9 -16 h-11 a6 6 0 0 1 -6 -6 v-24 a6 6 0 0 1 6 -6 h40 a6 6 0 0 1 6 6 v24 a6 6 0 0 1 -6 6 h-11z" fill="${a.etat === "retenue" ? "#5E8A72" : "#FBF3D6"}" stroke="#17201B" stroke-width="3" stroke-linejoin="round"/>
      <text x="${a.x}" y="${a.y - 28}" text-anchor="middle" font-family="Space Mono, monospace" font-weight="700" font-size="15" fill="${a.etat === "retenue" ? "#fff" : "#17201B"}">${a.etat === "retenue" ? "✓" : "💡"}${a.soutiens}</text></g>`).join("");
    if (brouillon && brouillon.vue === vue) html += `<g class="epingle epingle--brouillon" aria-hidden="true"><circle cx="${brouillon.x}" cy="${brouillon.y}" r="15" fill="#F2B705" stroke="#17201B" stroke-width="3"/><circle cx="${brouillon.x}" cy="${brouillon.y}" r="15" fill="none" stroke="#F2B705" stroke-width="3" class="onde"/><text x="${brouillon.x}" y="${brouillon.y + 6}" text-anchor="middle" font-size="16" font-weight="700" fill="#17201B">+</text></g>`;
    svg.insertAdjacentHTML("beforeend", html);
  }

  function formulaire() {
    const z = ZONES[brouillon.zone];
    panneau.hidden = false;
    panneau.innerHTML = `
      <p class="petit atelier__surtitre">VOTRE IDÉE · ${nomsVues[brouillon.vue].toUpperCase()}</p>
      <h3 class="atelier__titre"><span class="atelier__icone" aria-hidden="true">${z.icone}</span> ${z.nom}</h3>
      <form data-form-idee novalidate>
        <div class="champ">
          <label for="ai-zone">Partie de la Rosalie</label>
          <select id="ai-zone">${Object.entries(ZONES).map(([k, v]) => `<option value="${k}" ${k === brouillon.zone ? "selected" : ""}>${v.nom}</option>`).join("")}</select>
        </div>
        <fieldset class="choix"><legend>Je propose de…</legend>
          ${Object.entries(TYPES_IDEE).map(([k, v], i) => `<label><input type="radio" name="ai-type" value="${k}" ${i === 0 ? "checked" : ""}> ${v.nom}</label>`).join("")}
        </fieldset>
        <div class="champ">
          <label for="ai-texte">Votre idée, en une ou deux phrases</label>
          <textarea id="ai-texte" maxlength="200" rows="3" placeholder="Par exemple : un porte-vélo à l'arrière pour ceux qui viennent à vélo."></textarea>
          <span class="compteur-car" data-ai-compte>0 / 200</span>
          <p class="erreur" data-ai-erreur hidden>Écrivez au moins 10 caractères.</p>
        </div>
        <div class="atelier__actions">
          <button class="bouton" type="submit">Envoyer mon idée</button>
          <button class="lien-bouton" type="button" data-ai-annuler>Annuler</button>
        </div>
        <p class="note">Relue sous 48 h par l'équipe. Les meilleures idées sont ajoutées sur la vraie Rosalie.</p>
      </form>`;
    const f = panneau.querySelector("form"), t = f.querySelector("#ai-texte");
    t.addEventListener("input", () => { panneau.querySelector("[data-ai-compte]").textContent = `${t.value.length} / 200`; });
    f.querySelector("#ai-zone").addEventListener("change", e => { brouillon.zone = e.target.value; panneau.querySelector(".atelier__titre").innerHTML = `<span class="atelier__icone" aria-hidden="true">${ZONES[brouillon.zone].icone}</span> ${ZONES[brouillon.zone].nom}`; });
    f.querySelector("[data-ai-annuler]").addEventListener("click", () => basculer(false));
    f.addEventListener("submit", e => {
      e.preventDefault();
      const err = panneau.querySelector("[data-ai-erreur]");
      if (t.value.trim().length < 10) { err.hidden = false; t.setAttribute("aria-invalid", "true"); t.focus(); return; }
      const type = f.querySelector("[name=ai-type]:checked").value;
      const nouvelId = Donnees.nouvelId("a");
      Perso.noterIdee(nouvelId);
      Donnees.modifier(d => { d.ameliorations.push({ id: nouvelId, vue: brouillon.vue, x: brouillon.x, y: brouillon.y, ...(brouillon.p3 ? { p3: brouillon.p3.map(n => Math.round(n * 100) / 100) } : {}), zone: brouillon.zone, type, texte: t.value.trim(), etat: "attente", soutiens: 0, date: new Date().toISOString().slice(0, 10), reponse: "" }); d.km += 1; });
      const zone = ZONES[brouillon.zone].nom;
      actif = false; brouillon = null;
      scene.classList.remove("mode-idee"); if (bloc3d) bloc3d.classList.remove("mode-idee"); bouton.setAttribute("aria-pressed", "false");
      bouton.innerHTML = `<span aria-hidden="true">💡</span> Proposer une autre idée`;
      document.querySelector("[data-bandeau-idee]").hidden = true;
      panneau.innerHTML = `<div class="atelier__merci"><p class="atelier__tampon" aria-hidden="true">💡</p><h3>Idée déposée !</h3><p>Votre proposition pour <strong>${zone.toLowerCase()}</strong> est entre les mains de l'équipe. Une fois relue, elle s'affichera sur la Rosalie et tout le monde pourra la soutenir.</p><p class="note">+1 km au compteur. Merci !</p></div>`;
      panneau.focus();
      epingles();
    });
    setTimeout(() => t.focus(), 60);
  }

  function ouvrir(id) {
    const a = Donnees.lire().ameliorations.find(x => x.id === id);
    if (!a) return;
    ouverte = id;
    const mien = mesSoutiens().includes(id);
    panneau.hidden = false;
    panneau.innerHTML = `
      <p class="petit atelier__surtitre">${TYPES_IDEE[a.type].nom.toUpperCase()} · ${ZONES[a.zone].nom.toUpperCase()}</p>
      <h3 class="atelier__titre">« ${Outils.echapper(a.texte)} »</h3>
      <p><span class="etat-idee etat-idee--${a.etat}">${ETATS_IDEE[a.etat]}</span> <span class="note">proposée le ${Outils.dateCourte(a.date)}</span></p>
      ${a.reponse ? `<p class="reponse-equipe"><strong>L'équipe :</strong> ${Outils.echapper(a.reponse)}</p>` : ""}
      <div class="atelier__actions">
        <button class="soutenir soutenir--grand" type="button" data-soutenir-idee="${a.id}" aria-pressed="${mien}">${mien ? "✓ Bonne idée !" : "👍 Bonne idée"} · ${a.soutiens}</button>
        <button class="lien-bouton" type="button" data-fermer-idee>Fermer</button>
      </div>`;
    epingles();
    panneau.focus();
  }

  function soutenir(id) {
    const mes = mesSoutiens(), deja = mes.includes(id);
    Donnees.modifier(d => { const a = d.ameliorations.find(x => x.id === id); if (a) a.soutiens += deja ? -1 : 1; });
    Perso.ecrire("soutiens-rosalie", deja ? mes.filter(x => x !== id) : [...mes, id]);
    if (!deja) Outils.annoncer("Merci, votre soutien est compté !");
  }

  function dessinerMur() {
    const toutes = visibles(), mes = mesSoutiens();
    const zonesPresentes = [...new Set(toutes.map(a => a.zone))];
    filtres.innerHTML = `<button class="filtre" type="button" data-zone="toutes" aria-pressed="${filtre === "toutes"}">Toutes · ${toutes.length}</button>` + zonesPresentes.map(z => `<button class="filtre" type="button" data-zone="${z}" aria-pressed="${filtre === z}">${ZONES[z].nom} · ${toutes.filter(a => a.zone === z).length}</button>`).join("");
    const liste = toutes.filter(a => filtre === "toutes" || a.zone === filtre).sort((a, b) => tri === "soutiens" ? b.soutiens - a.soutiens : b.date.localeCompare(a.date));
    mur.innerHTML = liste.map((a, i) => `<li class="postit postit--${a.etat}" style="--penche:${(i % 3 - 1) * 1.2}deg">
      <p class="petit">${ZONES[a.zone].icone} ${ZONES[a.zone].nom} · ${nomsVues[a.vue]}</p>
      <p class="postit__texte">« ${Outils.echapper(a.texte)} »</p>
      ${a.reponse ? `<p class="reponse-equipe"><strong>L'équipe :</strong> ${Outils.echapper(a.reponse)}</p>` : ""}
      <div class="postit__pied">
        <span class="etat-idee etat-idee--${a.etat}">${ETATS_IDEE[a.etat]}</span>
        <button class="soutenir" type="button" data-soutenir-idee="${a.id}" aria-pressed="${mes.includes(a.id)}">${mes.includes(a.id) ? "✓" : "👍"} ${a.soutiens}</button>
        <button class="lien-bouton" type="button" data-voir-idee="${a.id}">Voir sur la Rosalie</button>
      </div></li>`).join("") || `<li class="postit"><p class="postit__texte">Aucune idée ici pour l'instant. Soyez le premier !</p></li>`;
    const attente = Donnees.lire().ameliorations.filter(a => a.etat === "attente").length;
    document.querySelector("[data-mur-attente]").textContent = attente ? `${attente} idée${attente > 1 ? "s" : ""} en cours de relecture.` : "";
  }

  bouton.addEventListener("click", () => basculer(!actif));
  cadre.addEventListener("click", e => {
    const ep = e.target.closest("[data-amelioration]");
    if (actif) {
      e.stopPropagation(); e.preventDefault();
      const svg = cadre.querySelector("svg"); if (!svg) return;
      const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
      const p = pt.matrixTransform(svg.getScreenCTM().inverse());
      const vue = window.Garage.vue();
      brouillon = { vue, x: Math.round(p.x), y: Math.round(p.y), zone: zoneDe(vue, p.x, p.y) };
      epingles(); formulaire();
      return;
    }
    if (ep) { e.stopPropagation(); window.Garage.fermerFiche(); ouvrir(ep.dataset.amelioration); }
  }, true);
  cadre.addEventListener("keydown", e => { const ep = e.target.closest("[data-amelioration]"); if (ep && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); e.stopPropagation(); ouvrir(ep.dataset.amelioration); } }, true);
  panneau.addEventListener("click", e => {
    const s = e.target.closest("[data-soutenir-idee]"); if (s) { soutenir(s.dataset.soutenirIdee); ouvrir(s.dataset.soutenirIdee); }
    if (e.target.closest("[data-fermer-idee]")) { ouverte = null; panneau.hidden = true; epingles(); }
  });
  mur.addEventListener("click", e => {
    const s = e.target.closest("[data-soutenir-idee]"), v = e.target.closest("[data-voir-idee]");
    if (s) soutenir(s.dataset.soutenirIdee);
    if (v) {
      const a = Donnees.lire().ameliorations.find(x => x.id === v.dataset.voirIdee);
      if (actif) basculer(false);
      if (troisD()) {
        bloc3d.scrollIntoView({ behavior: "smooth", block: "center" });
        window.Garage3D.vers(window.Garage3D.position(a), 1100);
        setTimeout(() => ouvrir(a.id), 300);
      } else {
        scene.scrollIntoView({ behavior: "smooth", block: "center" });
        window.Garage.aller(a.vue === "3d" ? "fr" : a.vue, () => ouvrir(a.id));
      }
    }
  });
  filtres.addEventListener("click", e => { const b = e.target.closest("[data-zone]"); if (b) { filtre = b.dataset.zone; dessinerMur(); } });
  document.querySelector("[data-mur-tri]").addEventListener("change", e => { tri = e.target.value; dessinerMur(); });
  document.addEventListener("garage-dessine", e => { if (window.Garage && window.Garage.vue() === "rendu" && actif) basculer(false); epingles(); });
  document.addEventListener("donnees-modifiees", () => { epingles(); dessinerMur(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && actif) basculer(false); });
  document.addEventListener("garage3d-image", placer3d);
  document.addEventListener("garage3d-pret", epingles);
  document.addEventListener("garage-mode", () => { brouillon = null; if (!actif) panneau.hidden = true; epingles(); });
  document.addEventListener("garage3d-clic", e => {
    const h = e.detail;
    if (!actif || !troisD()) return;
    if (!h) { Outils.annoncer("Touchez la Rosalie elle-même (ou quittez la vue éclatée)."); return; }
    brouillon = { vue: "3d", x: 0, y: 0, p3: h.point, zone: window.Garage3D.zone(h) };
    epingles(); formulaire();
  });
  if (calque3d) calque3d.addEventListener("click", e => { const b = e.target.closest("[data-amelioration3d]"); if (b && !actif) { window.Garage3D.vers(window.Garage3D.position(Donnees.lire().ameliorations.find(x => x.id === b.dataset.amelioration3d)), 700); ouvrir(b.dataset.amelioration3d); } });
  epingles(); dessinerMur();
}
document.addEventListener("DOMContentLoaded", () => { if (document.querySelector("[data-mode-idee]")) setTimeout(atelierInit, 0); });
