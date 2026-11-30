const ADMIN_PAGES = [
  { id: "tableau", titre: "Tableau de bord", lien: "tableau-de-bord.html", icone: "◧" },
  { id: "moderation", titre: "Modération", lien: "moderation.html", icone: "✎" },
  { id: "debats", titre: "Débats", lien: "debats.html", icone: "?" },
  { id: "carnet", titre: "Carnet de bord", lien: "carnet-de-bord.html", icone: "▤" },
  { id: "tournee", titre: "Tournée", lien: "tournee.html", icone: "⌖" },
  { id: "bord", titre: "À bord", lien: "a-bord.html", icone: "●" },
  { id: "stats", titre: "Statistiques", lien: "statistiques.html", icone: "▥" },
  { id: "parametres", titre: "Paramètres", lien: "parametres.html", icone: "⚙" },
  { id: "soutenance", titre: "Mode soutenance", lien: "soutenance.html", icone: "★" },
];
function pageSoutenance() {
  Pitch.base = "../";
  const liste = document.querySelector("[data-liste-diapos]"), apercu = document.querySelector("[data-apercu]"), apercuSuivant = document.querySelector("[data-apercu-suivant]");
  const mm = sec => `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, "0")}`;
  let vu = -1, montes = [];
  function dessiner() {
    const d = Donnees.lire(), s = d.soutenance, n = s.diapo || 0, x = DIAPOS[n], p = PITCH_PARTIES[x.partie], r = pitchReglages(d);
    const qs = d.questions.find(q => q.id === QUESTION_SOUTENANCE.id);
    let partieAvant = -1;
    liste.innerHTML = DIAPOS.map((y, i) => {
      const tete = y.partie !== partieAvant ? `<li class="regie2__partie">${y.partie ? `${PITCH_PARTIES[y.partie].num}. ${PITCH_PARTIES[y.partie].titre} · ${PITCH_PARTIES[y.partie].qui}${PITCH_PARTIES[y.partie].annexe ? "" : ` · ${mm(pitchBudget(y.partie, r.duree))}`}` : "Avant de commencer"}</li>` : "";
      partieAvant = y.partie;
      return `${tete}<li class="regie__etape ${i === n ? "regie__etape--active" : i < n ? "regie__etape--faite" : ""}"><button type="button" data-aller="${i}" ${i === n ? 'aria-current="step"' : ""}><span class="regie__num">${String(i).padStart(2, "0")}</span><span><strong>${E(y.titre)}</strong>${y.etape !== (DIAPOS[i - 1] || {}).etape && i > 0 ? `<span class="regie__ecran">${["", "Rideau fermé, drap remis partout", "Rideau ouvert, drap envolé", "Le vote s'ouvre sur tous les téléphones", "Le vote se ferme", "Fin du spectacle"][y.etape]}</span>` : ""}</span></button></li>`;
    }).join("");
    if (n !== vu || !montes.length) {
      vu = n;
      montes = [Pitch.monter(apercu, n, d, { statique: true }), DIAPOS[n + 1] ? Pitch.monter(apercuSuivant, n + 1, d, { statique: true }) : null];
      if (!DIAPOS[n + 1]) apercuSuivant.innerHTML = `<p class="regie2__fin">Fin du pitch</p>`;
      const actif = liste.querySelector(".regie__etape--active"); if (actif) actif.scrollIntoView({ block: "nearest" });
    }
    document.querySelector("[data-partie-label]").textContent = x.partie ? `PARTIE ${p.num} · ${p.titre.toUpperCase()}` : "AVANT DE COMMENCER";
    document.querySelector("[data-orateur]").textContent = x.partie ? p.qui : "En coulisses";
    document.querySelector("[data-budget]").textContent = mm(pitchBudget(x.partie, r.duree));
    document.querySelector("[data-notes]").textContent = x.notes;
    document.querySelector("[data-total-budget]").textContent = `sur ${r.duree}:00`;
    const suivante = DIAPOS[n + 1];
    document.querySelector("[data-suivant-soutenance]").innerHTML = suivante ? `Suivant : ${E(suivante.titre)} <kbd>→</kbd>` : `Revenir au début <kbd>→</kbd>`;
    document.querySelector("[data-precedent-soutenance]").disabled = n === 0;
    document.querySelectorAll("[data-duree]").forEach(b => b.setAttribute("aria-pressed", String(Number(b.dataset.duree) === Number(r.duree))));
    const v = qs ? qs.votes : { accord: 0, hesite: 0, contre: 0 }, t = Outils.total(v);
    document.querySelector("[data-votes-salle]").textContent = Outils.nombre(t);
    document.querySelector("[data-votes-detail]").textContent = t ? `${Math.round(v.accord / t * 100)} % oui · ${Math.round(v.hesite / t * 100)} % hésitent · ${Math.round(v.contre / t * 100)} % non` : "aucun vote pour l'instant";
    document.querySelector("[data-drap-etat]").textContent = d.parametres.devoile ? "dévoilée" : "sous le drap";
  }
  function chrono() {
    const d = Donnees.lire(), s = d.soutenance, r = pitchReglages(d), x = DIAPOS[s.diapo || 0];
    const el = document.querySelector("[data-chrono]"), ep = document.querySelector("[data-chrono-partie]"), j = document.querySelector("[data-jauge-partie]");
    const total = s.debut ? (Date.now() - new Date(s.debut)) / 1000 : 0, part = s.debutPartie && x.partie ? (Date.now() - s.debutPartie) / 1000 : 0, budget = pitchBudget(x.partie, r.duree);
    el.textContent = mm(total); el.classList.toggle("regie__chrono--alerte", total > r.duree * 60);
    ep.textContent = mm(part); ep.classList.toggle("regie__chrono--alerte", budget && part > budget);
    j.style.width = budget ? Math.min(100, part / budget * 100) + "%" : "0"; j.classList.toggle("depasse", budget && part > budget);
    montes.forEach(m => m && m.ajuster());
  }
  const avancer = () => { const n = Donnees.lire().soutenance.diapo || 0; allerDiapo(n + 1 >= DIAPOS.length ? 0 : n + 1); };
  const reculer = () => allerDiapo((Donnees.lire().soutenance.diapo || 0) - 1);
  document.querySelector("[data-suivant-soutenance]").addEventListener("click", avancer);
  document.querySelector("[data-precedent-soutenance]").addEventListener("click", reculer);
  liste.addEventListener("click", e => { const b = e.target.closest("[data-aller]"); if (b) allerDiapo(Number(b.dataset.aller)); });
  document.addEventListener("keydown", e => {
    if (e.target.matches("input, textarea, select, button")) { if (!(e.target.matches("button") && ["ArrowRight", "ArrowLeft", "PageDown", "PageUp"].includes(e.key))) return; }
    if (["ArrowRight", "PageDown", " "].includes(e.key)) { e.preventDefault(); avancer(); }
    if (["ArrowLeft", "PageUp"].includes(e.key)) { e.preventDefault(); reculer(); }
  });
  document.querySelector("[data-ouvrir-projection]").addEventListener("click", () => window.open("../pitch.html", "cycleup-projection", "popup,width=1280,height=720"));
  document.querySelector("[data-exporter-pdf]").addEventListener("click", () => window.open("../pitch.html?imprimer=auto", "_blank"));
  document.querySelectorAll("[data-duree]").forEach(b => b.addEventListener("click", () => Donnees.modifier(d => { d.pitch.duree = Number(b.dataset.duree); })));
  document.querySelector("[data-raz-vote]").addEventListener("click", e => {
    if (e.currentTarget.dataset.ok !== "1") { e.currentTarget.dataset.ok = "1"; e.currentTarget.textContent = "Sûr ? Cliquez encore"; return; }
    Donnees.modifier(d => { const q = d.questions.find(x => x.id === QUESTION_SOUTENANCE.id); if (q) { q.votes = { accord: 0, hesite: 0, contre: 0 }; q.bord = 0; q.canaux = { site: { accord: 0, hesite: 0, contre: 0 }, bord: { accord: 0, hesite: 0, contre: 0 }, telephone: { accord: 0, hesite: 0, contre: 0 } }; } d.soutenance.debut = null; d.soutenance.kmVote = null; });
    e.currentTarget.dataset.ok = ""; e.currentTarget.textContent = "Remettre le vote à zéro (répétition)";
    Outils.annoncer("Vote de la soutenance remis à zéro.");
  });

  const form = document.querySelector("[data-form-pitch]"), corps = form.querySelector("[data-problemes]");
  const GRAV = ["bloquant", "gênant", "mineur"];
  function remplir() {
    const r = pitchReglages(Donnees.lire());
    form.sessions.value = r.sessions ?? ""; form.sus.value = r.sus ?? ""; form.reussite.value = r.reussite ?? ""; form.citation.value = r.citation || "";
    const lignes = [...r.problemes]; while (lignes.length < 5) lignes.push({ probleme: "", testeurs: "", gravite: "gênant", correction: "", fait: false });
    corps.innerHTML = lignes.slice(0, 5).map((p, i) => `<tr><td><input aria-label="Problème ${i + 1}" data-c="probleme" value="${E(p.probleme)}"></td><td><input aria-label="Nombre de testeurs, problème ${i + 1}" data-c="testeurs" type="number" min="0" max="20" value="${E(p.testeurs)}"></td><td><select aria-label="Gravité, problème ${i + 1}" data-c="gravite">${GRAV.map(g => `<option${g === p.gravite ? " selected" : ""}>${g}</option>`).join("")}</select></td><td><input aria-label="Correction, problème ${i + 1}" data-c="correction" value="${E(p.correction)}"></td><td><input type="checkbox" aria-label="Corrigé, problème ${i + 1}" data-c="fait"${p.fait ? " checked" : ""}></td></tr>`).join("");
    form.marche.value = r.marche.join("\n"); form.autrement.value = r.autrement.join("\n"); form.suite.value = r.suite;
  }
  form.addEventListener("submit", e => {
    e.preventDefault();
    const nb = v => v === "" ? null : Number(v);
    const problemes = [...corps.querySelectorAll("tr")].map(tr => { const o = {}; tr.querySelectorAll("[data-c]").forEach(c => { o[c.dataset.c] = c.type === "checkbox" ? c.checked : c.value.trim(); }); return o; }).filter(o => o.probleme);
    const lignes = t => t.split("\n").map(x => x.trim()).filter(Boolean).slice(0, 5);
    Donnees.modifier(d => { Object.assign(d.pitch, { version: PITCH_DEFAUT.version, sessions: nb(form.sessions.value), sus: nb(form.sus.value), reussite: nb(form.reussite.value), citation: form.citation.value.trim(), problemes, marche: lignes(form.marche.value), autrement: lignes(form.autrement.value), suite: form.suite.value.trim() }); });
    journal("Soutenance : réponses du pitch mises à jour");
    form.querySelector("[data-pitch-ok]").textContent = "Enregistré : les diapositives sont à jour.";
    vu = -1; dessiner();
  });
  form.querySelector("[data-pitch-defaut]").addEventListener("click", () => { Donnees.modifier(d => { d.pitch = { duree: d.pitch.duree }; }); remplir(); vu = -1; dessiner(); form.querySelector("[data-pitch-ok]").textContent = "Textes proposés rétablis."; });

  addEventListener("resize", () => montes.forEach(m => m && m.ajuster()));
  document.addEventListener("donnees-modifiees", () => { const n = Donnees.lire().soutenance.diapo || 0; if (n === vu) { if (["tests", "corrections", "bilan", "verdict", "vote"].includes(DIAPOS[n].id)) vu = -1; } dessiner(); });
  setInterval(chrono, 1000);
  remplir(); dessiner(); chrono();
}
const ACCES = { equipe: "rosalie" };
const E = Outils.echapper;
const REGLES = ["1 · nom de personne", "2 · irrespect", "3 · hors sujet", "4 · publicité", "5 · donnée personnelle"];

const Session = {
  qui() { try { return sessionStorage.getItem("cycleup-admin"); } catch (e) { return null; } },
  ouvrir(nom) { try { sessionStorage.setItem("cycleup-admin", nom); } catch (e) {} },
  fermer() { try { sessionStorage.removeItem("cycleup-admin"); } catch (e) {} },
};

function journal(action) {
  Donnees.modifier(d => { d.journal.unshift({ date: new Date().toISOString(), qui: Session.qui() || "équipe", action }); d.journal = d.journal.slice(0, 80); });
}
function nbAttente(d) {
  return d.idees.filter(i => i.etat === "attente").length + d.temoignages.filter(t => t.etat === "attente").length + d.messages.filter(m => !m.lu).length + (d.ameliorations || []).filter(a => a.etat === "attente").length;
}
function anonymiser(t) {
  return t.replace(/\b(M\.|Mme|Monsieur|Madame|Mr)\s+[A-ZÉÈ][\wéèêëàâîïôûç-]+/g, "[nom retiré]").replace(/\b0[1-9](?:[ .]?\d{2}){4}\b/g, "[téléphone retiré]").replace(/[^\s@]+@[^\s@]+\.[a-z]{2,}/gi, "[e-mail retiré]");
}
function occupe(zone) { const a = document.activeElement; return !!a && zone.contains(a) && a.matches("input, textarea, select"); }
function suspect(t) { return anonymiser(t) !== t || /\b(con|nul|idiot|débile)\b/i.test(t); }

function themeAdmin() {
  let t = null;
  try { t = localStorage.getItem("cycleup-theme"); } catch (e) {}
  document.documentElement.dataset.theme = t || (matchMedia("(prefers-color-scheme: dark)").matches ? "sombre" : "clair");
}
themeAdmin();

function cadre(page) {
  const d = Donnees.lire(), n = nbAttente(d);
  const main = document.querySelector("main");
  const wrap = document.createElement("div");
  wrap.className = "adm";
  wrap.innerHTML = `<a class="evitement" href="#contenu">Aller au contenu</a>
    <aside class="adm-side">
      <a href="tableau-de-bord.html"><img src="../img/logo-cycleup-clair.svg" alt="Cycle'Up, tableau de bord"></a>
      <p class="role" style="margin:0">Espace équipe · ${E(Session.qui())}</p>
      <nav aria-label="Administration"><ul>${ADMIN_PAGES.map(p => `<li><a href="${p.lien}"${p.id === page ? ' aria-current="page"' : ""}><span><span aria-hidden="true">${p.icone}</span> ${p.titre}</span>${p.id === "moderation" && n ? `<span class="badge" data-badge-attente>${n}<span class="visuellement-cache"> en attente</span></span>` : ""}</a></li>`).join("")}</ul></nav>
      <div class="bas">
        <a href="../index.html" target="_blank" rel="noopener">Voir le site public ↗</a>
        <a href="../direct.html" target="_blank" rel="noopener">Écran de projection ↗</a>
        <button type="button" data-theme-admin>Thème ${document.documentElement.dataset.theme === "sombre" ? "clair" : "sombre"}</button>
        <button type="button" data-deconnexion>Se déconnecter</button>
      </div>
    </aside>`;
  main.parentNode.insertBefore(wrap, main);
  main.classList.add("adm-main");
  main.id = "contenu";
  wrap.appendChild(main);
  wrap.querySelector("[data-deconnexion]").addEventListener("click", () => { journal("Déconnexion"); Session.fermer(); location.href = "index.html"; });
  wrap.querySelector("[data-theme-admin]").addEventListener("click", e => {
    const s = document.documentElement.dataset.theme === "sombre" ? "clair" : "sombre";
    try { localStorage.setItem("cycleup-theme", s); } catch (er) {}
    document.documentElement.dataset.theme = s;
    e.target.textContent = "Thème " + (s === "sombre" ? "clair" : "sombre");
  });
  document.addEventListener("donnees-modifiees", () => {
    const b = wrap.querySelector("[data-badge-attente]"), k = nbAttente(Donnees.lire());
    if (b) b.firstChild.textContent = k;
  });
}

function pageLogin() {
  if (Session.qui()) { location.href = "tableau-de-bord.html"; return; }
  const f = document.querySelector("[data-login]"), err = document.querySelector("[data-err]");
  f.addEventListener("submit", e => {
    e.preventDefault();
    const id = f.querySelector("#l-id").value.trim().toLowerCase(), mdp = f.querySelector("#l-mdp").value;
    if (ACCES[id] && ACCES[id] === mdp) {
      const nom = f.querySelector("#l-nom").value;
      Session.ouvrir(nom);
      journal("Connexion");
      location.href = "tableau-de-bord.html";
    } else {
      err.hidden = false; err.focus();
    }
  });
  const sel = f.querySelector("#l-nom");
  sel.innerHTML = Donnees.lire().equipe.map(m => `<option>${E(m.nom)}</option>`).join("");
}

function pageTableau() {
  function dessiner() {
    const d = Donnees.lire(), q = Donnees.questionActive(), p = d.etapes.find(e => e.etat === "prochaine");
    const attente = d.idees.filter(i => i.etat === "attente"), temo = d.temoignages.filter(t => t.etat === "attente"), msg = d.messages.filter(m => !m.lu);
    const h = new Date().getHours();
    document.querySelector("[data-bonjour]").textContent = `${h < 18 ? "Bonjour" : "Bonsoir"} ${Session.qui()} !`;
    document.querySelector("[data-tuiles]").innerHTML = `
      <div class="tuile"><p class="libelle-t">Compteur</p><p class="valeur">${Outils.km(d.km)}</p><p class="petit" style="margin:0">km parcourus · 1 avis = 1 km</p></div>
      <div class="tuile"><p class="libelle-t">Débat en cours</p><p class="valeur">${q ? Outils.nombre(Outils.total(q.votes)) : "—"}</p><p class="petit" style="margin:0">${q ? "avis dont " + q.bord + " à bord" : "aucune question en ligne"}</p></div>
      <div class="tuile ${attente.length + temo.length + msg.length ? "tuile--alerte" : ""}"><p class="libelle-t">À modérer</p><p class="valeur">${attente.length + temo.length + msg.length}</p><p class="petit" style="margin:0">${attente.length} idées · ${temo.length} témoignages · ${msg.length} messages</p></div>
      <div class="tuile"><p class="libelle-t">Prochain arrêt</p><p class="valeur" style="font-size:1.5rem">${p ? E(p.commune) : "—"}</p><p class="petit" style="margin:0">${p ? Outils.dateCourte(p.date) + " · " + p.venants + " habitants viennent" : ""}</p></div>`;
    const taches = [];
    if (attente.length) taches.push(`<li class="fiche"><h3>${attente.length} idée${attente.length > 1 ? "s" : ""} à relire</h3><p class="meta">la plus ancienne : ${Outils.dateCourte(attente[0].date)} · délai promis 48 h</p><div class="actions-f"><a class="btn btn--jaune" href="moderation.html">Modérer</a></div></li>`);
    if (temo.length) taches.push(`<li class="fiche"><h3>${temo.length} témoignage${temo.length > 1 ? "s" : ""} à relire</h3><div class="actions-f"><a class="btn" href="moderation.html#temoignages">Ouvrir</a></div></li>`);
    if (msg.length) taches.push(`<li class="fiche"><h3>${msg.length} message${msg.length > 1 ? "s" : ""} non lu${msg.length > 1 ? "s" : ""}</h3><div class="actions-f"><a class="btn" href="moderation.html#messages">Lire</a></div></li>`);
    if (q && new Date(q.fin) < new Date(Date.now() + 2 * 86400000)) taches.push(`<li class="fiche"><h3>Le débat se termine bientôt</h3><p class="meta">fin le ${Outils.dateCourte(q.fin)}</p><div class="actions-f"><a class="btn" href="debats.html">Préparer la suivante</a></div></li>`);
    if (p) taches.push(`<li class="fiche"><h3>Préparer l'étape de ${E(p.commune)}</h3><p class="meta">${Outils.dateLongue(p.date)} · imprimer l'ardoise, charger la tablette</p><div class="actions-f"><a class="btn" href="debats.html">Imprimer l'ardoise</a><a class="btn" href="a-bord.html">Mode tablette</a></div></li>`);
    document.querySelector("[data-taches]").innerHTML = taches.join("") || `<li class="fiche"><h3>Rien d'urgent. Bravo !</h3></li>`;
    document.querySelector("[data-journal]").innerHTML = d.journal.slice(0, 15).map(j => `<li><time datetime="${j.date}">${new Date(j.date).toLocaleString("fr-FR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" })}</time><span><strong>${E(j.qui || "")}</strong> ${E(j.action)}</span></li>`).join("") || "<li>Aucune activité pour l'instant.</li>";
    if (q) {
      const t = Outils.total(q.votes) || 1;
      document.querySelector("[data-question]").innerHTML = `<h3 style="font:700 1.15rem var(--f-texte);text-transform:none">${E(q.texte)}</h3>
        <div class="resultats__barre"><span class="accord" style="width:${q.votes.accord / t * 100}%"></span><span class="hesite" style="width:${q.votes.hesite / t * 100}%"></span><span class="contre" style="width:${q.votes.contre / t * 100}%"></span></div>
        <p class="resultats__detail">${Math.round(q.votes.accord / t * 100)} % d'accord · ${Math.round(q.votes.hesite / t * 100)} % hésitent · ${Math.round(q.votes.contre / t * 100)} % pas d'accord</p>`;
    }
  }
  const reseau = document.querySelector("[data-reseau]");
  if (!Donnees.serveur) reseau.textContent = "Version de démonstration : les données sont fictives et restent dans ce navigateur. Le vote de la salle depuis les téléphones n'est pas disponible en ligne.";
  else fetch("/api/info", { cache: "no-store" }).then(r => r.json()).then(i => { reseau.innerHTML = i.adresses.length ? `Le site est en ligne sur le Wi-Fi : <strong>${E(i.adresses[0].replace("http://", ""))}</strong>. Projetez l'écran « En direct » : la salle scanne le QR code et les jetons tombent en direct.` : "Le serveur tourne sur cet ordinateur, mais aucun réseau Wi-Fi n'est détecté : connectez l'ordinateur au même Wi-Fi que les téléphones."; }).catch(() => { reseau.textContent = "Serveur injoignable."; });
  document.addEventListener("donnees-modifiees", dessiner);
  dessiner();
}

function pageModeration() {
  let onglet = (location.hash || "#idees").slice(1), vue = "attente";
  const zone = document.querySelector("[data-file]");
  function compte(d) { return { idees: d.idees.filter(i => i.etat === "attente").length, temoignages: d.temoignages.filter(t => t.etat === "attente").length, messages: d.messages.filter(m => !m.lu).length, rosalie: d.ameliorations.filter(a => a.etat === "attente").length }; }
  function dessiner() {
    const d = Donnees.lire(), c = compte(d);
    document.querySelectorAll("[data-onglet]").forEach(b => { b.setAttribute("aria-selected", String(b.dataset.onglet === onglet)); b.querySelector("span").textContent = c[b.dataset.onglet]; });
    document.querySelectorAll("[data-vue]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.vue === vue)));
    document.querySelector("[data-filtre-vue]").hidden = onglet === "messages";
    let html = "";
    if (onglet === "idees") {
      const l = d.idees.filter(i => vue === "tout" || i.etat === vue).sort((a, b) => a.date.localeCompare(b.date));
      html = l.map(i => `<li class="fiche" data-id="${i.id}" tabindex="0">
        <p class="meta"><span class="etat etat--${i.etat}">${i.etat}</span> · ${i.type} · ${E(i.commune)} · ${Outils.dateCourte(i.date)} · via ${i.origine}${i.email ? " · e-mail laissé" : ""}</p>
        <h3>${E(i.titre)}</h3><p>${E(i.description)}</p>
        ${suspect(i.titre + " " + i.description) ? `<p class="alerte-charte">⚠ Contient peut-être un nom ou une donnée personnelle (règle 1 ou 5). Pensez à « Anonymiser ».</p>` : ""}
        ${i.etat === "refusee" ? `<p class="meta">Refusée · règle ${E(i.regle || "")}</p>` : ""}
        <label class="meta" for="rep-${i.id}">Réponse publique de l'équipe</label>
        <textarea id="rep-${i.id}" rows="2" data-reponse>${E(i.reponse || "")}</textarea>
        <div class="actions-f">
          ${i.etat !== "publiee" ? `<button class="btn btn--ok" type="button" data-action="publier">Publier <kbd>P</kbd></button>` : ""}
          <button class="btn" type="button" data-action="anonymiser">Anonymiser</button>
          <button class="btn" type="button" data-action="repondre">Enregistrer la réponse</button>
          ${i.retenue ? `<span class="etat etat--publiee">✓ retenue</span>` : `<button class="btn btn--jaune" type="button" data-action="retenir">✓ Retenir</button>`}
          ${i.etat !== "refusee" ? `<select aria-label="Règle de la charte" data-regle>${REGLES.map(r => `<option>${r}</option>`).join("")}</select><button class="btn btn--non" type="button" data-action="refuser">Refuser <kbd>R</kbd></button>` : ""}
        </div></li>`).join("");
    } else if (onglet === "temoignages") {
      const l = d.temoignages.filter(t => vue === "tout" || (vue === "attente" ? t.etat === "attente" : vue === "publiee" ? t.etat === "publie" : t.etat === "refuse"));
      html = l.map(t => `<li class="fiche" data-id="${t.id}" tabindex="0">
        <p class="meta"><span class="etat etat--${t.etat}">${t.etat}</span> · ${E(t.qui)} · ${E(t.lieu)} · ${Outils.dateCourte(t.date)}</p>
        <p style="font-size:1.1rem">« ${E(t.texte)} »</p>
        ${suspect(t.texte) ? `<p class="alerte-charte">⚠ À vérifier avant publication.</p>` : ""}
        <div class="actions-f">${t.etat !== "publie" ? `<button class="btn btn--ok" type="button" data-action="publier">Publier <kbd>P</kbd></button>` : ""}<button class="btn" type="button" data-action="anonymiser">Anonymiser</button>${t.etat !== "refuse" ? `<button class="btn btn--non" type="button" data-action="refuser">Refuser <kbd>R</kbd></button>` : ""}</div></li>`).join("");
    } else if (onglet === "rosalie") {
      const zonesNoms = { toit: "toit", fanion: "fanion", ardoise: "ardoise", sieges: "sièges", urne: "urne", carrosserie: "carrosserie", qr: "QR code", compteur: "compteur", plaque: "plaque", roues: "roues", ailleurs: "ailleurs" };
      const l = d.ameliorations.filter(a => vue === "tout" || a.etat === vue || (vue === "publiee" && a.etat === "retenue")).sort((a, b) => b.soutiens - a.soutiens || a.date.localeCompare(b.date));
      html = l.map(a => `<li class="fiche" data-id="${a.id}" tabindex="0">
        <p class="meta"><span class="etat etat--${a.etat === "retenue" ? "publiee" : a.etat}">${a.etat}</span> · ${a.type} · ${zonesNoms[a.zone] || a.zone} (vue ${a.vue}) · ${Outils.dateCourte(a.date)} · ${a.soutiens} soutiens</p>
        <p style="font-size:1.1rem">« ${E(a.texte)} »</p>
        ${suspect(a.texte) ? `<p class="alerte-charte">⚠ À vérifier avant publication.</p>` : ""}
        <label class="meta" for="rep-${a.id}">Réponse publique de l'équipe</label>
        <textarea id="rep-${a.id}" rows="2" data-reponse>${E(a.reponse || "")}</textarea>
        <div class="actions-f">
          ${a.etat === "attente" || a.etat === "refusee" ? `<button class="btn btn--ok" type="button" data-action="publier">Publier <kbd>P</kbd></button>` : ""}
          ${a.etat !== "retenue" ? `<button class="btn btn--jaune" type="button" data-action="retenir">✓ Retenir pour la Rosalie</button>` : ""}
          <button class="btn" type="button" data-action="repondre">Enregistrer la réponse</button>
          ${a.etat !== "refusee" ? `<button class="btn btn--non" type="button" data-action="refuser">Refuser <kbd>R</kbd></button>` : ""}
        </div></li>`).join("");
    } else {
      html = d.messages.map(m => `<li class="fiche" data-id="${m.id}" tabindex="0" ${m.lu ? 'style="opacity:.7"' : ""}>
        <p class="meta">${m.lu ? "lu" : "<strong>non lu</strong>"} · ${Outils.dateCourte(m.date)} · ${E(m.sujet || "Message")}${m.email ? " · " + E(m.email) : " · sans e-mail"}</p>
        <p>${E(m.texte)}</p>
        <div class="actions-f">${m.lu ? "" : `<button class="btn btn--ok" type="button" data-action="lu">Marquer comme lu</button>`}${m.email ? `<a class="btn" href="mailto:${E(m.email)}?subject=${encodeURIComponent("Cycle'Up · réponse à votre message")}">Répondre par e-mail</a>` : ""}<button class="btn btn--non" type="button" data-action="supprimer">Supprimer</button></div></li>`).join("");
    }
    zone.innerHTML = html || `<li class="fiche"><h3>Tout est à jour 🎉</h3><p>Aucun élément dans cette liste.</p></li>`;
  }
  function agir(li, action) {
    const id = li.dataset.id;
    Donnees.modifier(d => {
      if (onglet === "idees") {
        const i = d.idees.find(x => x.id === id);
        if (action === "publier") { i.etat = "publiee"; i.email = ""; }
        if (action === "refuser") { i.etat = "refusee"; i.regle = li.querySelector("[data-regle]").value; }
        if (action === "anonymiser") { i.titre = anonymiser(i.titre); i.description = anonymiser(i.description) + (i.description.includes("modifiée par l'équipe") ? "" : " (modifiée par l'équipe)"); }
        if (action === "repondre") i.reponse = li.querySelector("[data-reponse]").value.trim();
        if (action === "retenir") { i.retenue = true; i.etat = "publiee"; i.reponse = li.querySelector("[data-reponse]").value.trim() || "Retenue par l'équipe : elle sera présentée aux élus."; }
      } else if (onglet === "temoignages") {
        const t = d.temoignages.find(x => x.id === id);
        if (action === "publier") t.etat = "publie";
        if (action === "refuser") t.etat = "refuse";
        if (action === "anonymiser") t.texte = anonymiser(t.texte);
      } else if (onglet === "rosalie") {
        const a = d.ameliorations.find(x => x.id === id);
        if (action === "publier") a.etat = "publiee";
        if (action === "retenir") { a.etat = "retenue"; const r = li.querySelector("[data-reponse]").value.trim(); a.reponse = r || "Retenue ! Elle sera ajoutée sur la Rosalie avant la prochaine tournée."; }
        if (action === "refuser") a.etat = "refusee";
        if (action === "repondre") a.reponse = li.querySelector("[data-reponse]").value.trim();
      } else {
        if (action === "lu") d.messages.find(x => x.id === id).lu = true;
        if (action === "supprimer") d.messages = d.messages.filter(x => x.id !== id);
      }
    });
    const libelles = { retenir: "a retenu", publier: "a publié", refuser: "a refusé", anonymiser: "a anonymisé", repondre: "a répondu à", lu: "a lu", supprimer: "a supprimé" };
    journal(`${libelles[action]} ${onglet === "idees" ? "une idée" : onglet === "temoignages" ? "un témoignage" : onglet === "rosalie" ? "une idée pour la Rosalie" : "un message"}`);
    Outils.annoncer("C'est fait.");
    const suivant = zone.querySelector(".fiche[data-id]");
    if (suivant) suivant.focus();
  }
  zone.addEventListener("click", e => { const b = e.target.closest("[data-action]"); if (b) agir(b.closest("[data-id]"), b.dataset.action); });
  zone.addEventListener("keydown", e => {
    if (e.target.matches("textarea, select, input")) return;
    const li = e.target.closest("[data-id]");
    if (!li) return;
    if (e.key.toLowerCase() === "p" && li.querySelector('[data-action="publier"]')) agir(li, "publier");
    if (e.key.toLowerCase() === "r" && li.querySelector('[data-action="refuser"]')) agir(li, "refuser");
    if (e.key === "ArrowDown" || e.key === "j") { li.nextElementSibling?.focus(); e.preventDefault(); }
    if (e.key === "ArrowUp" || e.key === "k") { li.previousElementSibling?.focus(); e.preventDefault(); }
  });
  document.querySelectorAll("[data-onglet]").forEach(b => b.addEventListener("click", () => { onglet = b.dataset.onglet; history.replaceState(null, "", "#" + onglet); dessiner(); }));
  document.querySelectorAll("[data-vue]").forEach(b => b.addEventListener("click", () => { vue = b.dataset.vue; dessiner(); }));
  document.addEventListener("donnees-modifiees", () => { if (!occupe(zone)) dessiner(); });
  dessiner();
}

function pageDebats() {
  const zone = document.querySelector("[data-questions]"), f = document.querySelector("[data-nouvelle]");
  const ordre = { "en-ligne": 0, prete: 1, brouillon: 2, close: 3 };
  function dessiner() {
    const d = Donnees.lire();
    zone.innerHTML = [...d.questions].sort((a, b) => ordre[a.etat] - ordre[b.etat]).map(q => {
      const t = Outils.total(q.votes);
      return `<tr data-id="${q.id}">
        <td><span class="etat etat--${q.etat}">${q.etat}</span></td>
        <td><input aria-label="Texte de la question" value="${E(q.texte)}" data-texte style="width:100%" ${q.etat === "close" ? "disabled" : ""}></td>
        <td><input type="date" aria-label="Date de fin" value="${q.fin}" data-fin ${q.etat === "close" ? "disabled" : ""}></td>
        <td style="font-family:var(--f-chiffre)">${Outils.nombre(t)}${t ? ` <span class="petit">(${Math.round(q.votes.accord / t * 100)} % oui)</span>` : ""}</td>
        <td><div class="actions-f" style="display:flex;gap:6px;flex-wrap:wrap">
          ${q.etat !== "close" ? `<button class="btn" type="button" data-a="enregistrer">Enregistrer</button>` : ""}
          ${q.etat === "brouillon" ? `<button class="btn" type="button" data-a="prete">Prête</button>` : ""}
          ${q.etat === "prete" || q.etat === "brouillon" ? `<button class="btn btn--ok" type="button" data-a="en-ligne">Mettre en ligne</button>` : ""}
          ${q.etat === "en-ligne" ? `<button class="btn btn--non" type="button" data-a="clore">Clore</button>` : ""}
          ${q.etat !== "close" ? `<button class="btn btn--jaune" type="button" data-a="ardoise">Ardoise</button>` : ""}
          ${q.etat === "brouillon" ? `<button class="btn" type="button" data-a="supprimer" aria-label="Supprimer le brouillon">✕</button>` : ""}
        </div></td></tr>`;
    }).join("");
  }
  zone.addEventListener("click", e => {
    const b = e.target.closest("[data-a]"); if (!b) return;
    const tr = b.closest("tr"), id = tr.dataset.id, a = b.dataset.a;
    if (a === "ardoise") {
      const q = Donnees.lire().questions.find(x => x.id === id);
      document.querySelector("[data-ardoise-texte]").textContent = q.texte;
      document.body.classList.add("impression-ardoise");
      window.print();
      setTimeout(() => document.body.classList.remove("impression-ardoise"), 500);
      return;
    }
    if (a === "en-ligne" && Donnees.questionActive() && !confirmerEnLigne()) return;
    Donnees.modifier(d => {
      const q = d.questions.find(x => x.id === id);
      if (a === "enregistrer") { q.texte = tr.querySelector("[data-texte]").value.trim() || q.texte; q.fin = tr.querySelector("[data-fin]").value || q.fin; }
      if (a === "prete") q.etat = "prete";
      if (a === "en-ligne") { d.questions.forEach(x => { if (x.etat === "en-ligne") x.etat = "close"; }); q.etat = "en-ligne"; }
      if (a === "clore") q.etat = "close";
      if (a === "supprimer") d.questions = d.questions.filter(x => x.id !== id);
    });
    journal({ enregistrer: "a modifié", prete: "a marqué prête", "en-ligne": "a mis en ligne", clore: "a clos", supprimer: "a supprimé" }[a] + " une question");
    Outils.annoncer(a === "en-ligne" ? "La question est en ligne sur le site." : "Enregistré.");
  });
  function confirmerEnLigne() {
    const p = document.querySelector("[data-confirm]");
    if (p.dataset.ok === "1") { p.dataset.ok = ""; p.hidden = true; return true; }
    p.hidden = false; p.dataset.ok = "1";
    p.textContent = "La question actuelle sera close. Cliquez encore sur « Mettre en ligne » pour confirmer.";
    return false;
  }
  f.addEventListener("submit", e => {
    e.preventDefault();
    const t = f.querySelector("#n-texte");
    if (t.value.trim().length < 8) { t.focus(); Outils.annoncer("La question doit faire au moins 8 caractères."); return; }
    if (!t.value.trim().endsWith("?")) t.value = t.value.trim() + " ?";
    Donnees.modifier(d => d.questions.push({ id: Donnees.nouvelId("q"), texte: t.value.trim(), etat: "brouillon", fin: f.querySelector("#n-fin").value || new Date(Date.now() + 14 * 86400000).toISOString().slice(0, 10), votes: { accord: 0, hesite: 0, contre: 0 }, bord: 0 }));
    journal("a créé une question");
    f.reset(); maj();
  });
  const t = f.querySelector("#n-texte"), apercu = document.querySelector("[data-apercu]");
  const maj = () => { apercu.textContent = (t.value.trim() || "Votre question apparaîtra ici").toUpperCase(); document.querySelector("[data-nb-car]").textContent = `${t.value.length} / 70 · idéal sur l'ardoise : moins de 45 caractères`; };
  t.addEventListener("input", maj); maj();
  document.addEventListener("donnees-modifiees", () => { if (!occupe(zone)) dessiner(); });
  dessiner();
}

function pageCarnet() {
  const cols = { promis: "Promis", test: "En test", fait: "Fait", discuter: "À discuter" };
  const zone = document.querySelector("[data-kanban]");
  let glisse = null;
  function dessiner() {
    const d = Donnees.lire();
    zone.innerHTML = Object.entries(cols).map(([k, n]) => `<section class="adm-col" data-col="${k}" aria-labelledby="c-${k}"><h2 id="c-${k}">${n} <span style="font:700 1rem var(--f-chiffre)">${d.decisions.filter(x => x.statut === k).length}</span></h2>
      ${d.decisions.filter(x => x.statut === k).map(x => `<article class="adm-carte" draggable="true" data-id="${x.id}"><h3>${E(x.titre)}</h3><p>${E(x.detail)}</p><p class="meta" style="font:.7rem var(--f-chiffre)">${E(x.echeance || "sans échéance")} · ${E(x.source)}</p>
        <div style="display:flex;gap:6px"><select aria-label="Déplacer « ${E(x.titre)} »" data-deplacer>${Object.entries(cols).map(([c, l]) => `<option value="${c}" ${c === k ? "selected" : ""}>${l}</option>`).join("")}</select><button class="btn" style="min-height:30px;padding:2px 8px" type="button" data-suppr aria-label="Supprimer « ${E(x.titre)} »">✕</button></div></article>`).join("")}
    </section>`).join("");
  }
  function deplacer(id, col) {
    const x = Donnees.lire().decisions.find(y => y.id === id);
    if (!x || x.statut === col) return;
    Donnees.modifier(d => { d.decisions.find(y => y.id === id).statut = col; });
    journal(`a passé « ${x.titre} » en ${cols[col]}`);
    Outils.annoncer(`« ${x.titre} » déplacé dans ${cols[col]}. Le site public est à jour.`);
  }
  zone.addEventListener("dragstart", e => { const c = e.target.closest(".adm-carte"); if (!c) return; glisse = c.dataset.id; c.classList.add("glisse"); e.dataTransfer.setData("text/plain", glisse); });
  zone.addEventListener("dragend", e => { e.target.classList?.remove("glisse"); zone.querySelectorAll(".survol").forEach(x => x.classList.remove("survol")); });
  zone.addEventListener("dragover", e => { const c = e.target.closest(".adm-col"); if (c) { e.preventDefault(); zone.querySelectorAll(".survol").forEach(x => x !== c && x.classList.remove("survol")); c.classList.add("survol"); } });
  zone.addEventListener("drop", e => { const c = e.target.closest(".adm-col"); if (c && glisse) { e.preventDefault(); deplacer(glisse, c.dataset.col); glisse = null; } });
  zone.addEventListener("change", e => { const s = e.target.closest("[data-deplacer]"); if (s) deplacer(s.closest("[data-id]").dataset.id, s.value); });
  zone.addEventListener("click", e => {
    const b = e.target.closest("[data-suppr]"); if (!b) return;
    const id = b.closest("[data-id]").dataset.id;
    if (b.dataset.ok !== "1") { b.dataset.ok = "1"; b.textContent = "Sûr ?"; return; }
    Donnees.modifier(d => { d.decisions = d.decisions.filter(x => x.id !== id); });
    journal("a supprimé une décision");
  });
  const f = document.querySelector("[data-ajout]");
  f.addEventListener("submit", e => {
    e.preventDefault();
    const t = f.querySelector("#d-titre");
    if (!t.value.trim()) { t.focus(); return; }
    Donnees.modifier(d => d.decisions.push({ id: Donnees.nouvelId("d"), titre: t.value.trim(), detail: f.querySelector("#d-detail").value.trim(), statut: f.querySelector("#d-statut").value, echeance: f.querySelector("#d-echeance").value.trim(), source: f.querySelector("#d-source").value.trim() || "équipe" }));
    journal("a ajouté une décision au carnet de bord");
    f.reset(); t.focus();
  });
  document.addEventListener("donnees-modifiees", () => { if (!occupe(zone)) dessiner(); });
  dessiner();
}

function pageTournee() {
  const zone = document.querySelector("[data-territoire]");
  zone.innerHTML = Territoire.svg("", "Position de la Rosalie");
  const svg = zone.querySelector("svg"), calque = svg.querySelector("[data-calque]");
  const curseur = document.getElementById("t-gps"), lecture = document.querySelector("[data-gps-texte]");
  let roule = null;
  function carte() {
    const d = Donnees.lire(), p = Territoire.point(svg, d.tournee.progression);
    calque.innerHTML = d.etapes.map(e => { const c = COMMUNES[e.commune]; return `<circle cx="${c.x}" cy="${c.y}" r="16" fill="${e.etat === "faite" ? "#5E8A72" : e.etat === "prochaine" ? "#F2B705" : "#fff"}" stroke="#17201B" stroke-width="3"/>`; }).join("") + Territoire.rosalie(p.x, p.y - 26, 1.4);
    curseur.value = Math.round(d.tournee.progression * 1000);
    lecture.textContent = `${Math.round(d.tournee.progression * 22 * 10) / 10} km depuis Tarbes`;
    const b = document.querySelector("[data-direct]");
    b.textContent = d.tournee.enDirect ? "■ Arrêter le direct" : "▶ Simuler le trajet en direct";
    b.classList.toggle("btn--non", d.tournee.enDirect);
    document.querySelector("[data-statut-direct]").innerHTML = d.tournee.enDirect ? `<span class="en-direct">EN DIRECT SUR LE SITE</span>` : `<span class="etat etat--close">à l'arrêt</span>`;
  }
  function etapes() {
    const d = Donnees.lire();
    document.querySelector("[data-etapes]").innerHTML = d.etapes.map(e => `<tr data-id="${e.id}">
      <td><input aria-label="Lieu" value="${E(e.lieu)}" data-c="lieu"></td>
      <td><select aria-label="Commune" data-c="commune">${Object.keys(COMMUNES).map(c => `<option ${c === e.commune ? "selected" : ""}>${c}</option>`).join("")}</select></td>
      <td><input type="date" aria-label="Date" value="${e.date}" data-c="date"></td>
      <td><input type="time" aria-label="Heure" value="${e.heure}" data-c="heure"></td>
      <td><select aria-label="État" data-c="etat">${["prevue", "prochaine", "faite"].map(s => `<option value="${s}" ${s === e.etat ? "selected" : ""}>${s}</option>`).join("")}</select></td>
      <td style="font-family:var(--f-chiffre)">${e.avis} avis · ${e.venants} viennent</td>
      <td><button class="btn" type="button" data-allery aria-label="Envoyer la Rosalie à ${E(e.commune)}">⌖ Y aller</button> <button class="btn" type="button" data-suppr aria-label="Supprimer l'étape">✕</button></td></tr>`).join("");
  }
  curseur.addEventListener("input", () => { Donnees.modifier(d => { d.tournee.progression = curseur.value / 1000; }); });
  curseur.addEventListener("change", () => journal("a déplacé la Rosalie sur la carte"));
  document.querySelector("[data-direct]").addEventListener("click", () => {
    const enDirect = !Donnees.lire().tournee.enDirect;
    Donnees.modifier(d => { d.tournee.enDirect = enDirect; });
    journal(enDirect ? "a lancé le suivi en direct" : "a arrêté le suivi en direct");
    clearInterval(roule);
    if (enDirect) roule = setInterval(() => {
      const d = Donnees.lire();
      if (!d.tournee.enDirect) { clearInterval(roule); return; }
      const cible = d.etapes.find(e => e.etat === "prochaine");
      const fin = cible ? Territoire.progressionVersCommune(svg, cible.commune) : 1;
      if (d.tournee.progression >= fin - .002) { Donnees.modifier(x => { x.tournee.enDirect = false; }); journal(`La Rosalie est arrivée à ${cible ? cible.commune : "Bagnères"}`); Outils.annoncer("Arrivée !"); clearInterval(roule); return; }
      Donnees.modifier(x => { x.tournee.progression = Math.min(fin, x.tournee.progression + .004); });
    }, 700);
  });
  const table = document.querySelector("[data-etapes]");
  table.addEventListener("change", e => {
    const c = e.target.dataset.c; if (!c) return;
    const id = e.target.closest("tr").dataset.id;
    Donnees.modifier(d => {
      if (c === "etat" && e.target.value === "prochaine") d.etapes.forEach(x => { if (x.etat === "prochaine") x.etat = "prevue"; });
      d.etapes.find(x => x.id === id)[c] = e.target.value;
      d.etapes.sort((a, b) => a.date.localeCompare(b.date));
    });
    journal("a modifié une étape");
  });
  table.addEventListener("click", e => {
    const tr = e.target.closest("tr"); if (!tr) return;
    if (e.target.closest("[data-suppr]")) { Donnees.modifier(d => { d.etapes = d.etapes.filter(x => x.id !== tr.dataset.id); }); journal("a supprimé une étape"); }
    if (e.target.closest("[data-allery]")) { const et = Donnees.lire().etapes.find(x => x.id === tr.dataset.id); Donnees.modifier(d => { d.tournee.progression = Territoire.progressionVersCommune(svg, et.commune); }); journal(`a placé la Rosalie à ${et.commune}`); }
  });
  const f = document.querySelector("[data-ajout-etape]");
  f.addEventListener("submit", e => {
    e.preventDefault();
    const lieu = f.querySelector("#e-lieu"), date = f.querySelector("#e-date");
    if (!lieu.value.trim() || !date.value) { (lieu.value.trim() ? date : lieu).focus(); Outils.annoncer("Lieu et date obligatoires."); return; }
    Donnees.modifier(d => { d.etapes.push({ id: Donnees.nouvelId("e"), lieu: lieu.value.trim(), commune: f.querySelector("#e-commune").value, date: date.value, heure: f.querySelector("#e-heure").value || "18:00", etat: "prevue", avis: 0, venants: 0 }); d.etapes.sort((a, b) => a.date.localeCompare(b.date)); });
    journal("a ajouté une étape à la tournée");
    f.reset();
  });
  document.addEventListener("donnees-modifiees", () => { carte(); if (!table.contains(document.activeElement)) etapes(); });
  if (Donnees.lire().tournee.enDirect) Donnees.modifier(d => { d.tournee.enDirect = false; });
  carte(); etapes();
}

function pageBord() {
  const pile = [];
  let session = 0, canal = "bord";
  document.querySelectorAll("[data-canal]").forEach(b => b.addEventListener("click", () => {
    canal = b.dataset.canal;
    document.querySelectorAll("[data-canal]").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
    document.querySelector(".tablette").classList.toggle("tablette--telephone", canal === "telephone");
    Outils.annoncer(canal === "bord" ? "Mode à bord : les jetons comptent pour la Rosalie." : "Mode téléphone : les avis comptent pour la permanence du mardi.");
  }));
  function dessiner() {
    const d = Donnees.lire(), q = Donnees.questionActive(), et = d.etapes.find(e => e.etat === "prochaine");
    document.querySelector("[data-q]").textContent = q ? q.texte : "Aucune question en ligne : mettez-en une en ligne dans « Débats ».";
    document.querySelector("[data-lieu]").textContent = et ? `Étape : ${et.lieu}, ${et.commune}` : "Hors étape";
    document.querySelector("[data-km]").textContent = Outils.km(d.km);
    document.querySelector("[data-session]").textContent = session;
    document.querySelector("[data-bord]").textContent = q ? Outils.total(canauxDe(q)[canal]) : 0;
    document.querySelector("[data-bord-libelle]").textContent = canal === "bord" ? "À BORD AU TOTAL" : "PAR TÉLÉPHONE";
    document.querySelectorAll("[data-jeton]").forEach(b => { b.disabled = !q; });
    document.querySelector("[data-annuler]").disabled = !pile.length;
  }
  document.querySelectorAll("[data-jeton]").forEach(b => b.addEventListener("click", e => {
    const k = b.dataset.jeton, q = Donnees.questionActive(); if (!q) return;
    Donnees.modifier(d => {
      voter(d, q.id, canal, k, 1); d.km++;
      const et = d.etapes.find(y => y.etat === "prochaine"); if (et && canal === "bord") et.avis++;
    });
    pile.push([k, canal]); session++;
    const s = document.createElement("span"); s.className = "pluie"; s.textContent = "+1 km";
    const r = b.getBoundingClientRect(); s.style.left = (r.left + r.width / 2 - 40) + "px"; s.style.top = (r.top) + "px";
    document.body.appendChild(s); setTimeout(() => s.remove(), 1000);
    if (navigator.vibrate) navigator.vibrate(30);
    if (session % 10 === 0) journal(`a enregistré ${session} jetons à bord`);
    dessiner();
  }));
  document.querySelector("[data-annuler]").addEventListener("click", () => {
    const dernier = pile.pop(), q = Donnees.questionActive(); if (!dernier || !q) return;
    const [k, c] = dernier;
    Donnees.modifier(d => { voter(d, q.id, c, k, -1); d.km--; const et = d.etapes.find(y => y.etat === "prochaine"); if (et && c === "bord") et.avis--; });
    session--; Outils.annoncer("Dernier jeton annulé."); dessiner();
  });
  document.querySelector("[data-plein-ecran]").addEventListener("click", () => { const t = document.querySelector(".tablette"); if (document.fullscreenElement) document.exitFullscreen(); else t.requestFullscreen?.(); });
  const f = document.querySelector("[data-idee-bord]");
  f.addEventListener("submit", e => {
    e.preventDefault();
    const t = f.querySelector("#b-titre"); if (t.value.trim().length < 5) { t.focus(); Outils.annoncer("Titre trop court."); return; }
    const c = f.querySelector("#b-commune").value;
    Donnees.modifier(d => { d.idees.push({ id: Donnees.nouvelId("i"), type: f.querySelector("#b-type").value, titre: t.value.trim(), description: f.querySelector("#b-desc").value.trim(), commune: c, x: COMMUNES[c].x + Math.round(Math.random() * 30 - 15), y: COMMUNES[c].y + Math.round(Math.random() * 30 - 15), etat: "attente", origine: "bord", date: new Date().toISOString().slice(0, 10), soutiens: 0, reponse: "" }); d.km++; });
    journal("a saisi une idée à bord");
    f.reset(); Outils.annoncer("Idée ajoutée à la file de modération.");
  });
  const et = Donnees.lire().etapes.find(e => e.etat === "prochaine");
  if (et) document.getElementById("b-commune").value = et.commune;
  document.addEventListener("donnees-modifiees", dessiner);
  dessiner();
}

function barres(donnees, couleurs, unite) {
  const max = Math.max(1, ...donnees.map(x => x[1])), h = donnees.length * 46 + 10;
  return `<svg viewBox="0 0 560 ${h}" role="img" aria-label="${donnees.map(x => `${x[0]} : ${x[1]} ${unite}`).join(", ")}">${donnees.map((x, i) => `
    <text x="0" y="${i * 46 + 26}" font-size="15" font-weight="700">${E(x[0])}</text>
    <rect x="190" y="${i * 46 + 8}" width="${Math.max(2, x[1] / max * 300)}" height="26" rx="5" fill="${couleurs[i % couleurs.length]}" stroke="#17201B" stroke-width="2"/>
    <text x="${200 + x[1] / max * 300}" y="${i * 46 + 27}" font-size="14" font-family="Space Mono, monospace" font-weight="700">${Outils.nombre(x[1])}</text>`).join("")}</svg>`;
}
function pageStats() {
  function dessiner() {
    const d = Donnees.lire(), pub = d.idees;
    const parOrigine = ["site", "bord", "telephone"].map(o => [o === "telephone" ? "Téléphone" : o === "bord" ? "À bord" : "Site", pub.filter(i => i.origine === o).length]);
    document.querySelector("[data-g-origine]").innerHTML = barres(parOrigine, ["#9DB8C9", "#F2B705", "#5E8A72"], "contributions");
    document.querySelector("[data-g-commune]").innerHTML = barres(Object.keys(COMMUNES).map(c => [c, pub.filter(i => i.commune === c).reduce((s, i) => s + 1 + i.soutiens, 0)]), ["#1F4D3A"], "soutiens et idées");
    document.querySelector("[data-g-etapes]").innerHTML = barres(d.etapes.map(e => [`${e.commune}${e.etat === "faite" ? "" : " (à venir)"}`, e.etat === "faite" ? e.avis : e.venants]), d.etapes.map(e => e.etat === "faite" ? "#5E8A72" : "#F2B705"), "personnes");
    const qs = d.questions.filter(q => Outils.total(q.votes));
    document.querySelector("[data-g-questions]").innerHTML = qs.map(q => { const t = Outils.total(q.votes); return `<div style="margin-bottom:16px"><p style="font-weight:700;margin:0 0 6px">${E(q.texte)} <span class="etat etat--${q.etat}">${q.etat}</span></p><div class="resultats__barre"><span class="accord" style="width:${q.votes.accord / t * 100}%"></span><span class="hesite" style="width:${q.votes.hesite / t * 100}%"></span><span class="contre" style="width:${q.votes.contre / t * 100}%"></span></div><p class="petit">${Outils.nombre(t)} avis · ${Math.round(q.bord / t * 100)} % recueillis à bord · ${Math.round(q.votes.accord / t * 100)} % d'accord · <strong>${Math.round(poidsEgal(q).accord)} % à poids égal</strong> (site, Rosalie et téléphone comptent chacun pour un tiers)</p></div>`; }).join("");
    const etapes = d.etapes.filter(e => e.etat === "faite");
    document.querySelector("[data-resume]").textContent = `${Outils.nombre(d.km)} km au compteur · ${d.idees.length} contributions · ${d.temoignages.length} témoignages · ${etapes.length} étape${etapes.length > 1 ? "s" : ""} réalisée${etapes.length > 1 ? "s" : ""} · ${d.decisions.filter(x => x.statut === "fait").length} décisions réalisées`;
  }
  const csv = lignes => lignes.map(l => l.map(c => `"${String(c ?? "").replace(/"/g, '""')}"`).join(";")).join("\r\n");
  document.querySelector("[data-csv-idees]").addEventListener("click", () => {
    const d = Donnees.lire();
    Outils.telecharger("cycleup-idees.csv", "﻿" + csv([["id", "type", "titre", "description", "commune", "etat", "origine", "date", "soutiens", "reponse"], ...d.idees.map(i => [i.id, i.type, i.titre, i.description, i.commune, i.etat, i.origine, i.date, i.soutiens, i.reponse])]), "text/csv;charset=utf-8");
    journal("a exporté les idées en CSV");
  });
  document.querySelector("[data-csv-votes]").addEventListener("click", () => {
    const d = Donnees.lire();
    Outils.telecharger("cycleup-votes.csv", "﻿" + csv([["question", "etat", "fin", "accord", "hesite", "contre", "dont_a_bord", "total"], ...d.questions.map(q => [q.texte, q.etat, q.fin, q.votes.accord, q.votes.hesite, q.votes.contre, q.bord, Outils.total(q.votes)])]), "text/csv;charset=utf-8");
    journal("a exporté les votes en CSV");
  });
  document.querySelector("[data-imprimer]").addEventListener("click", () => window.print());
  document.addEventListener("donnees-modifiees", dessiner);
  dessiner();
}

function pageParametres() {
  function dessiner() {
    const d = Donnees.lire();
    document.querySelector("[data-equipe]").innerHTML = d.equipe.map((m, i) => `<tr><td><strong>${E(m.nom)}</strong></td><td>${E(m.role)}</td><td><button class="btn" type="button" data-retirer="${i}" aria-label="Retirer ${E(m.nom)}" ${d.equipe.length < 2 ? "disabled" : ""}>Retirer</button></td></tr>`).join("");
    document.querySelectorAll("[data-param]").forEach(b => b.setAttribute("aria-checked", String(!!d.parametres[b.dataset.param])));
    let taille = 0; try { taille = (localStorage.getItem(DONNEES_CLE) || "").length; } catch (e) {}
    const er = document.querySelector("[data-etat-rendu]");
    if (er) { const t = new Image(); t.onload = () => { er.textContent = "✓ Rendu 3D trouvé : img/rosalie-habillee.png"; }; t.onerror = () => { er.textContent = "Rendu 3D pas encore déposé : la vitrine affiche le dessin. Déposez img/rosalie-habillee.png (ou une suite 360° dans img/rendu-360/)."; }; t.src = "../img/rosalie-habillee.png"; }
    document.querySelector("[data-taille]").textContent = `${(taille / 1024).toFixed(1)} Ko stockés dans ce navigateur · version ${d.version}`;
  }
  document.querySelector("[data-equipe]").addEventListener("click", e => { const b = e.target.closest("[data-retirer]"); if (!b) return; const n = Donnees.lire().equipe[b.dataset.retirer].nom; Donnees.modifier(d => d.equipe.splice(Number(b.dataset.retirer), 1)); journal(`a retiré ${n} de l'équipe`); });
  document.querySelector("[data-ajout-membre]").addEventListener("submit", e => {
    e.preventDefault(); const n = e.target.querySelector("#m-nom"); if (!n.value.trim()) { n.focus(); return; }
    Donnees.modifier(d => d.equipe.push({ nom: n.value.trim(), role: e.target.querySelector("#m-role").value }));
    journal(`a ajouté ${n.value.trim()} à l'équipe`); e.target.reset();
  });
  document.querySelectorAll("[data-param]").forEach(b => b.addEventListener("click", () => { Donnees.modifier(d => { d.parametres[b.dataset.param] = !d.parametres[b.dataset.param]; }); journal("a modifié un paramètre"); }));
  document.querySelector("[data-exporter]").addEventListener("click", () => { Outils.telecharger(`cycleup-sauvegarde-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(Donnees.lire(), null, 2), "application/json"); journal("a exporté une sauvegarde"); });
  document.getElementById("p-import").addEventListener("change", e => {
    const fichier = e.target.files[0]; if (!fichier) return;
    const r = new FileReader();
    r.onload = () => {
      try {
        const d = JSON.parse(r.result);
        if (!d.questions || !d.idees || d.version !== DONNEES_VERSION) throw new Error();
        Donnees._cache = d; Donnees.enregistrer(); journal("a restauré une sauvegarde"); Outils.annoncer("Sauvegarde restaurée.");
      } catch (er) { Outils.annoncer("Ce fichier n'est pas une sauvegarde Cycle'Up valide."); }
      e.target.value = "";
    };
    r.readAsText(fichier);
  });
  const reinit = document.querySelector("[data-reinit]");
  reinit.addEventListener("click", () => {
    if (reinit.dataset.ok !== "1") { reinit.dataset.ok = "1"; reinit.textContent = "Confirmer : tout effacer"; setTimeout(() => { reinit.dataset.ok = ""; reinit.textContent = "Remettre les données de démonstration"; }, 4000); return; }
    Donnees.reinitialiser(); journal("a remis les données de démonstration"); Outils.annoncer("Données de démonstration restaurées.");
    reinit.dataset.ok = ""; reinit.textContent = "Remettre les données de démonstration";
  });
  document.addEventListener("donnees-modifiees", dessiner);
  dessiner();
}

document.addEventListener("DOMContentLoaded", () => {
  const page = document.body.dataset.admin;
  if (page === "login") { pageLogin(); return; }
  if (!Session.qui()) { location.replace("index.html"); return; }
  cadre(page);
  ({ tableau: pageTableau, moderation: pageModeration, debats: pageDebats, carnet: pageCarnet, tournee: pageTournee, bord: pageBord, stats: pageStats, parametres: pageParametres, soutenance: pageSoutenance }[page])();
});
