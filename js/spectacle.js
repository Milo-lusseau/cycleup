function spectacleInit() {
  const scene = document.querySelector("[data-spectacle]"), contenu = scene.querySelector("[data-spectacle-contenu]");
  const zone3d = scene.querySelector("[data-spectacle-3d]"), jetons = scene.querySelector("[data-spectacle-jetons]");
  let etape = -1;

  function pluie(n) {
    jetons.innerHTML = "";
    const couleurs = ["#5E8A72", "#F2B705", "#C8462B", "#F3EDE0"];
    for (let i = 0; i < n; i++) {
      const j = document.createElement("span");
      const t = 18 + Math.random() * 26;
      j.style.cssText = `left:${Math.random() * 100}%;width:${t}px;height:${t}px;background:${couleurs[i % 4]};animation-delay:${Math.random() * 1.6}s;animation-duration:${2.4 + Math.random() * 2}s;--derive:${(Math.random() - .5) * 200}px;--tour:${(Math.random() - .5) * 900}deg`;
      jetons.appendChild(j);
    }
  }
  function compter(el, fin, suffixe) {
    const t0 = performance.now();
    const pas = t => { const k = Math.min(1, (t - t0) / 1800); el.textContent = Math.round(fin * (1 - Math.pow(1 - k, 3))) + (suffixe || ""); if (k < 1) requestAnimationFrame(pas); };
    requestAnimationFrame(pas);
  }
  function rosalie3d() {
    if (zone3d.firstChild) return;
    zone3d.innerHTML = `<img src="img/pitch/rosalie-3d.png" alt="La Rosalie" style="width:100%;height:100%;object-fit:contain">`;
  }

  function afficher(force) {
    const d = Donnees.lire(), s = d.soutenance || { etape: 0 }, n = s.etape || 0;
    if (n === etape && !force) { if (n === 4) verdict(d, false); return; }
    etape = n;
    scene.className = `spectacle spectacle--${n}`;
    scene.hidden = n === 0 || n === 3;
    document.body.classList.toggle("en-spectacle", !scene.hidden);
    jetons.innerHTML = "";
    if (n !== 2) zone3d.innerHTML = "";
    if (n === 1) {
      contenu.innerHTML = `<p class="spectacle__sur">SAÉ 301 · BUT MMI · IUT de Tarbes</p><h1 class="spectacle__geant"><span>Groupe 9</span><span>présente</span></h1><img class="spectacle__logo" src="img/logo-cycleup-clair.svg" alt="Cycle'Up">`;
    }
    if (n === 2) {
      rosalie3d();
      contenu.innerHTML = `<p class="spectacle__sur">Voici</p><h1 class="spectacle__titre">La Rosalie</h1><ul class="spectacle__puces"><li><strong>4</strong> places</li><li><strong>4</strong> façons de participer</li><li><strong>22</strong> km de route</li></ul>`;
    }
    if (n === 4) verdict(d, true);
    if (n === 5) {
      const avis = d.questions.reduce((t, q) => t + Outils.total(q.votes), 0);
      const idees = d.idees.filter(i => i.etat === "publiee").length + (d.ameliorations || []).filter(a => a.etat !== "attente" && a.etat !== "refusee").length;
      const retenues = (d.ameliorations || []).filter(a => a.etat === "retenue").length + d.idees.filter(i => i.retenue).length + d.decisions.filter(x => x.statut === "fait").length;
      contenu.innerHTML = `<h1 class="spectacle__titre">Merci !</h1>
        <ul class="spectacle__chiffres"><li><strong data-c="${d.km}">0</strong><span>km parcourus ensemble</span></li><li><strong data-c="${avis}">0</strong><span>avis donnés</span></li><li><strong data-c="${idees}">0</strong><span>idées publiées</span></li><li><strong data-c="${retenues}">0</strong><span>idées devenues réelles</span></li></ul>
        <p class="spectacle__equipe">${d.equipe.map(m => Outils.echapper(m.nom)).join(" · ")}</p>
        <p class="spectacle__sur">Chaque avis fait avancer la Rosalie · cycleup.fr</p>`;
      contenu.querySelectorAll("[data-c]").forEach(el => compter(el, Number(el.dataset.c)));
      pluie(40);
    }
  }
  function verdict(d, anime) {
    const q = d.questions.find(x => x.id === (d.soutenance.questionId || "qs")) || Donnees.questionActive();
    if (!q) return;
    const t = Outils.total(q.votes), e = poidsEgal(q);
    const brut = t ? Math.round(q.votes.accord / t * 100) : 0, egal = Math.round(e.accord || 0);
    const gagne = q.votes.accord >= q.votes.contre;
    if (anime) {
      contenu.innerHTML = `<p class="spectacle__sur">Le verdict de la salle · ${Outils.nombre(t)} votes</p><h2 class="spectacle__question">${Outils.echapper(q.texte)}</h2>
        <p class="spectacle__pc"><strong data-pc>0 %</strong><span>${gagne ? "disent oui" : "d'accord"}</span></p>
        <div class="spectacle__comparer"><p><span>Tous les avis</span><strong data-brut>${brut} %</strong></p><p><span>À poids égal</span><strong data-egal>${egal} %</strong></p></div>
        <p class="spectacle__sur" data-mot>${gagne ? "La Rosalie a convaincu. Prochain arrêt : votre commune." : "Il reste du chemin. On repart en tournée !"}</p>`;
      compter(contenu.querySelector("[data-pc]"), brut, " %");
      pluie(gagne ? 70 : 20);
    } else {
      const pc = contenu.querySelector("[data-pc]"); if (pc) pc.textContent = brut + " %";
      const b = contenu.querySelector("[data-brut]"); if (b) b.textContent = brut + " %";
      const g = contenu.querySelector("[data-egal]"); if (g) g.textContent = egal + " %";
    }
  }
  document.addEventListener("donnees-modifiees", () => afficher(false));
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !scene.hidden) { scene.hidden = true; document.body.classList.remove("en-spectacle"); } });
  afficher(true);
}
document.addEventListener("DOMContentLoaded", spectacleInit);
