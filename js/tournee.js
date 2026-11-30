function tourneeInit() {
  const zone = document.querySelector("[data-territoire]");
  zone.innerHTML = Territoire.svg("", "Carte du trajet avec la position de la Rosalie et les étapes de la tournée, détaillées dans la liste.");
  const svg = zone.querySelector("svg"), calque = svg.querySelector("[data-calque]");
  let affichee = Donnees.lire().tournee.progression, anim = null;

  function placer(t) {
    const d = Donnees.lire();
    const p = Territoire.point(svg, t);
    const etapes = d.etapes.map(e => {
      const c = COMMUNES[e.commune];
      const coul = e.etat === "faite" ? "#5E8A72" : e.etat === "prochaine" ? "#F2B705" : "#F3EDE0";
      return `<g><rect x="${c.x - 13}" y="${c.y - 50}" width="26" height="26" rx="5" fill="${coul}" stroke="#17201B" stroke-width="3"/><text x="${c.x}" y="${c.y - 31}" text-anchor="middle" font-family="Space Mono, monospace" font-weight="700" font-size="14">${e.etat === "faite" ? "✓" : d.etapes.indexOf(e) + 1}</text></g>`;
    }).join("");
    const parcours = svg.querySelector("[data-route-mesure]").getTotalLength();
    calque.innerHTML = `<path d="${ROUTE_D}" fill="none" stroke="#F2B705" stroke-width="8" stroke-linecap="round" stroke-dasharray="${parcours * t} ${parcours}" opacity=".9"/>${etapes}${Territoire.rosalie(p.x, p.y - 26, 1.3)}`;
  }

  function animerVers(cible) {
    cancelAnimationFrame(anim);
    const debut = affichee, t0 = performance.now(), duree = matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.classList.contains("sans-animation") ? 1 : 1400;
    const pas = now => {
      const k = Math.min(1, (now - t0) / duree), e = 1 - Math.pow(1 - k, 3);
      affichee = debut + (cible - debut) * e; placer(affichee);
      if (k < 1) anim = requestAnimationFrame(pas);
    };
    anim = requestAnimationFrame(pas);
  }

  function liste() {
    const d = Donnees.lire(), mes = Perso.lire("je-viens", []);
    document.querySelector("[data-etapes]").innerHTML = d.etapes.map(e => {
      const date = new Date(e.date + "T12:00:00");
      return `<li class="etape ${e.etat === "prochaine" ? "etape--prochaine" : ""}">
        <p class="etape__date"><strong>${date.getDate()}</strong>${date.toLocaleDateString("fr-FR", { month: "short" }).toUpperCase()}</p>
        <div>
          <p class="petit" style="margin:0">${e.etat === "faite" ? "ÉTAPE FAITE · " + e.avis + " avis recueillis" : e.etat === "prochaine" ? "PROCHAIN ARRÊT" : "PRÉVUE"}</p>
          <h3>${Outils.echapper(e.lieu)}, ${Outils.echapper(e.commune)}</h3>
          <p style="margin:0 0 8px">${Outils.dateLongue(e.date)} · ${e.heure.replace(":", " h ")}</p>
          ${e.etat === "faite" ? "" : `<div class="idee__pied">
            <button class="soutenir" type="button" data-venir="${e.id}" aria-pressed="${mes.includes(e.id)}">${mes.includes(e.id) ? "✓ J'y serai" : "Je viens"} · ${e.venants}</button>
            <button class="lien-bouton" type="button" data-ics="${e.id}">Ajouter à mon agenda</button>
          </div>`}
        </div>
      </li>`;
    }).join("");
    const p = d.etapes.find(e => e.etat === "prochaine");
    document.querySelector("[data-lieu-prochain]").textContent = p ? `${p.lieu}, ${p.commune}` : "Tournée terminée";
    const statut = document.querySelector("[data-statut]");
    statut.innerHTML = d.tournee.enDirect ? `<span class="en-direct">EN DIRECT · la Rosalie roule</span>` : `<span class="tag">À l'arrêt · position du ${Outils.dateCourte(new Date().toISOString().slice(0, 10))}</span>`;
    document.querySelector("[data-avis-bord]").textContent = Outils.nombre(d.questions.reduce((n, q) => n + (q.bord || 0), 0));
  }

  function decompte() {
    const p = Donnees.lire().etapes.find(e => e.etat === "prochaine");
    const el = document.querySelector("[data-decompte]");
    if (!p) { el.textContent = "—"; return; }
    let s = Math.max(0, Math.floor((new Date(p.date + "T" + p.heure + ":00") - new Date()) / 1000));
    const j = Math.floor(s / 86400); s %= 86400;
    const h = Math.floor(s / 3600); s %= 3600;
    const m = Math.floor(s / 60);
    el.textContent = `${j} j ${String(h).padStart(2, "0")} h ${String(m).padStart(2, "0")} min`;
  }

  document.querySelector("[data-etapes]").addEventListener("click", e => {
    const v = e.target.closest("[data-venir]"), ics = e.target.closest("[data-ics]");
    if (v) {
      const id = v.dataset.venir, mes = Perso.lire("je-viens", []), deja = mes.includes(id);
      Donnees.modifier(d => { d.etapes.find(x => x.id === id).venants += deja ? -1 : 1; });
      Perso.ecrire("je-viens", deja ? mes.filter(x => x !== id) : [...mes, id]);
      if (!deja) { Perso.tamponner("venir"); Outils.annoncer("Noté ! L'équipe vous gardera un jeton."); }
      liste();
      document.querySelector(`[data-venir="${id}"]`).focus();
    }
    if (ics) {
      const et = Donnees.lire().etapes.find(x => x.id === ics.dataset.ics);
      const debut = (et.date + "T" + et.heure).replace(/[-:]/g, "") + "00";
      const fin = new Date(new Date(et.date + "T" + et.heure + ":00").getTime() + 2 * 3600000);
      const f = d => `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}T${String(d.getHours()).padStart(2, "0")}${String(d.getMinutes()).padStart(2, "0")}00`;
      const ics2 = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//CycleUp//Rosalie//FR", "BEGIN:VEVENT", `UID:${et.id}@cycleup.fr`, `DTSTAMP:${f(new Date())}`, `DTSTART:${debut}`, `DTEND:${f(fin)}`, `SUMMARY:La Rosalie Cycle'Up à ${et.commune}`, `LOCATION:${et.lieu}, ${et.commune}`, "DESCRIPTION:Venez donner votre avis à bord de la Rosalie. Un jeton, 10 secondes.", "END:VEVENT", "END:VCALENDAR"].join("\r\n");
      Outils.telecharger(`rosalie-${et.commune.toLowerCase().replace(/[^a-z]+/g, "-")}.ics`, ics2, "text/calendar;charset=utf-8");
    }
  });

  document.addEventListener("donnees-modifiees", () => { liste(); animerVers(Donnees.lire().tournee.progression); });
  setInterval(() => {
    decompte();
    const d = Donnees.lire();
    if (d.tournee.enDirect) { Donnees._cache = null; const n = Donnees.lire().tournee.progression; if (Math.abs(n - affichee) > .001) animerVers(n); }
  }, 2000);

  placer(0); affichee = 0; animerVers(Donnees.lire().tournee.progression);
  liste(); decompte();
}
document.addEventListener("DOMContentLoaded", tourneeInit);
