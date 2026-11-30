const STATUTS = {
  promis: { nom: "Promis", aide: "Les élus s'y sont engagés" },
  test: { nom: "En test", aide: "On essaie avant de décider" },
  fait: { nom: "Fait", aide: "C'est sur le terrain" },
  discuter: { nom: "À discuter", aide: "Pas encore tranché" },
};
function resultatsInit() {
  const filtres = document.querySelectorAll("[data-statut-filtre]");
  let filtre = "tout";
  function dessiner() {
    const d = Donnees.lire();
    const tot = d.decisions.length, faits = d.decisions.filter(x => x.statut === "fait").length, engages = d.decisions.filter(x => x.statut !== "discuter").length;
    document.querySelector("[data-jauge]").style.width = Math.round(faits / tot * 100) + "%";
    document.querySelector("[data-jauge-texte]").textContent = `${faits} demandes réalisées sur ${tot} · ${engages} engagements pris`;
    document.querySelector("[data-kanban]").innerHTML = Object.entries(STATUTS).filter(([k]) => filtre === "tout" || filtre === k).map(([k, s]) => {
      const l = d.decisions.filter(x => x.statut === k);
      return `<section class="colonne colonne--${k}" aria-labelledby="col-${k}">
        <h2 id="col-${k}">${s.nom} <span style="font:700 1rem var(--f-chiffre)">${l.length}</span></h2>
        <p class="petit">${s.aide}</p>
        ${l.map(x => `<article class="decision"><h3>${Outils.echapper(x.titre)}</h3><p>${Outils.echapper(x.detail)}</p><p class="petit">${x.echeance ? "⏱ " + Outils.echapper(x.echeance) + " · " : ""}né de : ${Outils.echapper(x.source)}</p></article>`).join("") || `<p class="petit">Rien pour l'instant.</p>`}
      </section>`;
    }).join("");
    const closes = d.questions.filter(q => q.etat === "close");
    document.querySelector("[data-votes-clos]").innerHTML = closes.map(q => {
      const t = Outils.total(q.votes), pc = k => Math.round(q.votes[k] / t * 100);
      return `<div class="carte"><p class="petit">QUESTION CLOSE · ${Outils.nombre(t)} avis dont ${Outils.nombre(q.bord)} à bord</p><h3 style="font:700 1.2rem var(--f-texte);text-transform:none">${Outils.echapper(q.texte)}</h3>
        <div class="resultats__barre" role="img" aria-label="${pc("accord")} % d'accord, ${pc("hesite")} % hésitent, ${pc("contre")} % pas d'accord"><span class="accord" style="width:${pc("accord")}%"></span><span class="hesite" style="width:${pc("hesite")}%"></span><span class="contre" style="width:${pc("contre")}%"></span></div>
        <p class="resultats__detail">${pc("accord")} % d'accord · ${pc("hesite")} % hésitent · ${pc("contre")} % pas d'accord</p></div>`;
    }).join("") || "<p>Aucune question close pour l'instant.</p>";
    const repondues = d.idees.filter(i => i.etat === "publiee" && i.reponse);
    document.querySelector("[data-reponses]").innerHTML = repondues.map(i => `<li class="idee"><span class="symbole symbole--${i.type}" aria-hidden="true">${i.type === "idee" ? "+" : i.type === "point-noir" ? "!" : "?"}</span><div><p class="petit">${Outils.echapper(i.commune)} · ${i.soutiens} soutiens</p><h3>« ${Outils.echapper(i.titre)} »</h3><p class="reponse-equipe"><strong>On a fait :</strong> ${Outils.echapper(i.reponse)}</p><a class="petit" href="carte.html?idee=${i.id}">Voir sur la carte</a></div></li>`).join("") || "<li>Les premières réponses arrivent bientôt.</li>";
  }
  filtres.forEach(b => b.addEventListener("click", () => { filtre = b.dataset.statutFiltre; filtres.forEach(x => x.setAttribute("aria-pressed", String(x === b))); dessiner(); }));
  document.addEventListener("donnees-modifiees", dessiner);
  dessiner();
}
document.addEventListener("DOMContentLoaded", resultatsInit);
