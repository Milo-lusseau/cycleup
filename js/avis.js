const LIBELLES = LANGUE === "es" ? { accord: "a favor", hesite: "dudo", contre: "en contra" } : { accord: "d'accord", hesite: "j'hésite", contre: "pas d'accord" };
const pourcent = (n, total) => total ? Math.round((n / total) * 100) : 0;

function avisInit() {
  let q = Donnees.questionActive();
  const zoneJetons = document.querySelector(".jetons");
  if (!q) {
    document.querySelector("[data-question]").textContent = T("Pas de question en ce moment", "No hay pregunta en este momento");
    zoneJetons.hidden = true;
    document.querySelector(".resultats").hidden = true;
    document.addEventListener("donnees-modifiees", () => { if (Donnees.questionActive()) location.reload(); });
    return;
  }
  let cle = "vote-" + q.id;
  function lier() {
    cle = "vote-" + q.id;
    document.querySelector("[data-question]").textContent = texteQuestion(q);
    document.title = T("Le débat : ", "El debate: ") + texteQuestion(q) + " · Cycle'Up";
    document.querySelector("[data-fin]").textContent = T("Vote ouvert jusqu'au ", "Votación abierta hasta el ") + Outils.dateLongue(q.fin);
  }
  lier();

  let calcul = Perso.lire("calcul", "egal");
  const NOMS_CANAUX = { site: [T("En ligne", "En línea"), "🌐"], bord: [T("À bord de la Rosalie", "A bordo de la Rosalie"), "🚲"], telephone: [T("Par téléphone", "Por teléfono"), "☎"] };
  function balance(qa) {
    const c = canauxDe(qa), totaux = CANAUX.map(k => Outils.total(c[k])), somme = totaux.reduce((a, b) => a + b, 0) || 1;
    const poids = calcul === "egal" ? CANAUX.map(k => Outils.total(c[k]) ? 1 : 0) : totaux.map(t => t / somme * 3);
    const angle = calcul === "egal" ? 0 : Math.max(-14, Math.min(14, (poids[0] - poids[2]) * 9));
    const bloc = (x, w, coul, label) => { const h = 14 + w * 22; return `<g transform="translate(${x} 0)"><line x1="0" y1="0" x2="0" y2="34" stroke="#17201B" stroke-width="2"/><path d="M-34 34 h68 l-8 10 h-52z" fill="#F3EDE0" stroke="#17201B" stroke-width="3"/><rect x="-22" y="${34 - h}" width="44" height="${h}" rx="6" fill="${coul}" stroke="#17201B" stroke-width="3" class="balance__poids"/><text x="0" y="${28 - h}" text-anchor="middle" font-size="20">${label}</text></g>`; };
    document.querySelector("[data-balance-svg]").innerHTML = `
      <path d="M180 140 L165 150 H195Z M180 60 V140" stroke="#17201B" stroke-width="5" fill="#17201B"/>
      <g class="balance__fleau" style="transform: rotate(${angle}deg); transform-origin: 180px 60px;">
        <line x1="40" y1="60" x2="320" y2="60" stroke="#17201B" stroke-width="6" stroke-linecap="round"/>
        <g transform="translate(0 60)">${bloc(55, poids[0], "#9DB8C9", "🌐")}${bloc(180, poids[1], "#F2B705", "🚲")}${bloc(305, poids[2], "#5E8A72", "☎")}</g>
      </g><circle cx="180" cy="60" r="7" fill="#C8462B" stroke="#17201B" stroke-width="3"/>`;
    document.querySelector("[data-canaux]").innerHTML = CANAUX.map(k => {
      const t = Outils.total(c[k]);
      return `<li><span class="balance__nom"><span aria-hidden="true">${NOMS_CANAUX[k][1]}</span> ${NOMS_CANAUX[k][0]}</span><span class="balance__nb">${Outils.nombre(t)} ${T("avis", "opiniones")}</span>
        <span class="resultats__barre resultats__barre--mini" role="img" aria-label="${pourcent(c[k].accord, t)} % ${T("d'accord", "a favor")}"><span class="accord" style="width:${pourcent(c[k].accord, t)}%"></span><span class="hesite" style="width:${pourcent(c[k].hesite, t)}%"></span><span class="contre" style="width:${pourcent(c[k].contre, t)}%"></span></span>
        <strong class="balance__pc">${pourcent(c[k].accord, t)} %</strong></li>`;
    }).join("");
    document.querySelector("[data-balance-explication]").textContent = calcul === "egal"
      ? T("À poids égal : chaque façon de voter compte pour un tiers, quel que soit le nombre d'avis. Un habitant sans internet pèse autant qu'un internaute.", "A peso igual: cada forma de votar cuenta un tercio, sea cual sea el número de opiniones. Quien no tiene internet pesa lo mismo que un internauta.")
      : T("Tous les avis : chaque jeton compte pour une voix. Les internautes, plus nombreux, font pencher la balance.", "Todas las opiniones: cada ficha cuenta como un voto. Los internautas, más numerosos, inclinan la balanza.");
    document.querySelectorAll("[data-calcul]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.calcul === calcul)));
  }

  function afficher() {
    const qa = Donnees.questionActive();
    if (!qa) { zoneJetons.hidden = true; document.querySelector("[data-question]").textContent = T("Le vote est terminé. Merci !", "La votación ha terminado. ¡Gracias!"); return; }
    if (qa.id !== q.id) { q = qa; lier(); }
    zoneJetons.hidden = false;
    const v = qa.votes, total = Outils.total(v), mien = Perso.lire(cle, null);
    const e = poidsEgal(qa), r = calcul === "egal" && e.canaux ? { accord: e.accord, hesite: e.hesite, contre: e.contre } : { accord: pourcent(v.accord, total), hesite: pourcent(v.hesite, total), contre: pourcent(v.contre, total) };
    for (const k of ["accord", "hesite", "contre"]) document.querySelector(`.resultats__barre:not(.resultats__barre--mini) .${k}`).style.width = r[k].toFixed(1) + "%";
    document.querySelector("[data-total]").textContent = Outils.nombre(total);
    document.querySelector("[data-detail]").textContent = `${Math.round(r.accord)} % ${T("d'accord", "a favor")} · ${Math.round(r.hesite)} % ${T("hésitent", "dudan")} · ${Math.round(r.contre)} % ${T("pas d'accord", "en contra")}${calcul === "egal" ? T(" · calcul à poids égal", " · cálculo a peso igual") : ""}`;
    balance(qa);
    document.querySelectorAll(".jeton").forEach(j => j.setAttribute("aria-pressed", String(j.dataset.avis === mien)));
    const conf = document.querySelector(".confirmation");
    conf.hidden = !mien;
    if (mien) document.querySelector("[data-mon-avis]").textContent = LIBELLES[mien];
  }

  document.querySelectorAll(".jeton").forEach(j => j.addEventListener("click", () => {
    const ancien = Perso.lire(cle, null), nouveau = j.dataset.avis;
    if (ancien === nouveau) return;
    Donnees.modifier(d => {
      if (ancien) voter(d, q.id, "site", ancien, -1);
      voter(d, q.id, "site", nouveau, 1);
      if (!ancien) d.km += 1;
    });
    Perso.ecrire(cle, nouveau);
    Perso.tamponner("vote");
    afficher();
    document.querySelector(".confirmation").focus();
  }));
  document.querySelectorAll("[data-calcul]").forEach(b => b.addEventListener("click", () => { calcul = b.dataset.calcul; Perso.ecrire("calcul", calcul); afficher(); }));
  document.querySelector("[data-changer]").addEventListener("click", () => document.querySelector(".jeton").focus());
  document.addEventListener("donnees-modifiees", afficher);
  afficher();

  const zoneAnciennes = document.querySelector("[data-anciennes]");
  if (!zoneAnciennes) return;
  const anciennes = Donnees.lire().questions.filter(x => x.etat === "close" && x.id !== "qs");
  zoneAnciennes.innerHTML = anciennes.length ? anciennes.map(x => {
    const t = Outils.total(x.votes);
    return `<article class="carte question-close"><p class="petit">${T("Close le", "Cerrada el")} ${Outils.dateCourte(x.fin)} · ${Outils.nombre(t)} ${T("avis", "opiniones")}</p><h3 style="font-size:1.3rem">${Outils.echapper(texteQuestion(x))}</h3>
      <div class="resultats__barre" role="img" aria-label="${pourcent(x.votes.accord, t)} % ${T("d'accord", "a favor")}"><span class="accord" style="width:${pourcent(x.votes.accord, t)}%"></span><span class="hesite" style="width:${pourcent(x.votes.hesite, t)}%"></span><span class="contre" style="width:${pourcent(x.votes.contre, t)}%"></span></div>
      <p class="resultats__detail">${pourcent(x.votes.accord, t)} % ${T("d'accord", "a favor")} · <a href="resultats.html"${LANGUE === "es" ? ' lang="fr"' : ""}>${T("voir ce qui a changé", "ver lo que ha cambiado (en francés)")}</a></p></article>`;
  }).join("") : `<p>${T("Aucune question close pour l'instant.", "Todavía no hay preguntas cerradas.")}</p>`;
}
document.addEventListener("DOMContentLoaded", avisInit);
