const TYPES = { idee: { nom: "Idée", sym: "+" }, "point-noir": { nom: "Point noir", sym: "!" }, question: { nom: "Question", sym: "?" } };

function carteInit() {
  const zone = document.querySelector("[data-territoire]");
  zone.innerHTML = Territoire.svg("", "Carte du trajet Tarbes – Bagnères-de-Bigorre avec les idées des habitants. La liste à côté contient les mêmes informations.");
  const svg = zone.querySelector("svg"), calque = svg.querySelector("[data-calque]");
  const liste = document.querySelector("[data-liste]"), bulle = document.querySelector("[data-bulle]");
  let filtre = "tout", tri = "soutiens", choisie = null, pose = null, modePose = false;
  const soutenues = () => Perso.lire("soutiens", []);

  function visibles() {
    let l = Donnees.lire().idees.filter(i => i.etat === "publiee" && (filtre === "tout" || i.type === filtre));
    l.sort((a, b) => tri === "soutiens" ? b.soutiens - a.soutiens : b.date.localeCompare(a.date));
    return l;
  }

  function dessiner() {
    const l = visibles(), s = soutenues();
    calque.innerHTML = l.map((i, n) => `
      <g class="marqueur" tabindex="0" role="button" data-id="${i.id}" aria-label="${n + 1}. ${TYPES[i.type].nom} : ${Outils.echapper(i.titre)}">
        <circle cx="${i.x}" cy="${i.y}" r="${14 + Math.min(10, Math.sqrt(i.soutiens))}" fill="${i.type === "idee" ? "#5E8A72" : i.type === "point-noir" ? "#C8462B" : "#F2B705"}" stroke="${choisie === i.id ? "#F2B705" : "#17201B"}" stroke-width="${choisie === i.id ? 6 : 3}"/>
        <text x="${i.x}" y="${i.y + 6}" text-anchor="middle" font-family="Space Mono, monospace" font-weight="700" font-size="17" fill="${i.type === "point-noir" ? "#fff" : "#17201B"}" pointer-events="none">${TYPES[i.type].sym}</text>
      </g>`).join("") + (pose ? `<g><circle cx="${pose.x}" cy="${pose.y}" r="16" fill="#fff" stroke="#17201B" stroke-width="3" stroke-dasharray="5 4"/><text x="${pose.x}" y="${pose.y + 6}" text-anchor="middle" font-size="18" font-weight="700">✚</text></g>` : "");
    liste.innerHTML = l.length ? l.map((i, n) => `
      <li class="idee ${choisie === i.id ? "active" : ""}" id="idee-${i.id}">
        <span class="symbole symbole--${i.type}" aria-hidden="true">${TYPES[i.type].sym}</span>
        <div>
          <p class="petit">${n + 1}. ${TYPES[i.type].nom} · ${Outils.echapper(i.commune)} · ${Outils.dateCourte(i.date)}${i.origine === "bord" ? " · déposée à bord de la Rosalie" : i.origine === "telephone" ? " · reçue par téléphone" : ""}</p>
          <h3>${Outils.echapper(i.titre)}</h3>
          <p>${Outils.echapper(i.description)}</p>
          ${i.reponse ? `<p class="reponse-equipe"><strong>Réponse de l'équipe :</strong> ${Outils.echapper(i.reponse)}</p>` : ""}
          <div class="idee__pied">
            <button class="soutenir" type="button" data-soutenir="${i.id}" aria-pressed="${s.includes(i.id)}">${s.includes(i.id) ? "✓ Je soutiens" : "Je soutiens"} · ${i.soutiens}</button>
            <button class="lien-bouton" type="button" data-voir="${i.id}">Voir sur la carte</button>
          </div>
        </div>
      </li>`).join("") : "<li>Aucune idée dans cette catégorie pour l'instant.</li>";
    document.querySelector("[data-nb]").textContent = l.length;
  }

  function choisir(id, defiler) {
    choisie = id; dessiner();
    const el = document.getElementById("idee-" + id);
    if (el && defiler) el.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }

  svg.addEventListener("click", e => {
    if (modePose) {
      const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
      const p = pt.matrixTransform(svg.getScreenCTM().inverse());
      pose = { x: Math.round(p.x), y: Math.round(p.y) };
      const proche = Object.entries(COMMUNES).sort((a, b) => ((a[1].x - p.x) ** 2 + (a[1].y - p.y) ** 2) - ((b[1].x - p.x) ** 2 + (b[1].y - p.y) ** 2))[0][0];
      document.getElementById("f-commune").value = proche;
      modePose = false; zone.classList.remove("mode-pose");
      document.querySelector("[data-pose-info]").textContent = `Point placé près de ${proche}. Vous pouvez le déplacer en cliquant à nouveau sur « Placer sur la carte ».`;
      dessiner(); return;
    }
    const m = e.target.closest(".marqueur");
    if (m) choisir(m.dataset.id, true);
  });
  svg.addEventListener("keydown", e => { const m = e.target.closest(".marqueur"); if (m && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); choisir(m.dataset.id, true); } });
  svg.addEventListener("mousemove", e => {
    const m = e.target.closest(".marqueur");
    if (!m || modePose) { bulle.hidden = true; return; }
    const i = Donnees.lire().idees.find(x => x.id === m.dataset.id);
    const r = zone.getBoundingClientRect();
    bulle.innerHTML = `<strong>${Outils.echapper(i.titre)}</strong><br>${i.soutiens} soutiens · ${Outils.echapper(i.commune)}`;
    bulle.style.left = Math.min(e.clientX - r.left + 14, r.width - 290) + "px";
    bulle.style.top = (e.clientY - r.top + 14) + "px";
    bulle.hidden = false;
  });
  svg.addEventListener("mouseleave", () => { bulle.hidden = true; });

  liste.addEventListener("click", e => {
    const s = e.target.closest("[data-soutenir]"), v = e.target.closest("[data-voir]");
    if (s) {
      const id = s.dataset.soutenir, mes = soutenues(), deja = mes.includes(id);
      Donnees.modifier(d => { const i = d.idees.find(x => x.id === id); i.soutiens += deja ? -1 : 1; });
      Perso.ecrire("soutiens", deja ? mes.filter(x => x !== id) : [...mes, id]);
      if (!deja) Outils.annoncer("Merci ! Votre soutien est compté.");
      dessiner();
      document.querySelector(`[data-soutenir="${id}"]`).focus();
    }
    if (v) { choisir(v.dataset.voir, false); zone.scrollIntoView({ behavior: "smooth", block: "center" }); }
  });

  document.querySelectorAll("[data-filtre]").forEach(b => b.addEventListener("click", () => {
    filtre = b.dataset.filtre;
    document.querySelectorAll("[data-filtre]").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
    dessiner();
  }));
  document.querySelector("[data-tri]").addEventListener("change", e => { tri = e.target.value; dessiner(); });

  document.querySelector("[data-placer]").addEventListener("click", () => {
    modePose = true; zone.classList.add("mode-pose");
    zone.scrollIntoView({ behavior: "smooth", block: "center" });
    Outils.annoncer("Cliquez sur la carte à l'endroit concerné.");
  });

  const form = document.querySelector("[data-formulaire]");
  const titre = document.getElementById("f-titre"), desc = document.getElementById("f-desc");
  const maj = (champ, n) => { document.querySelector(`[data-compte="${champ.id}"]`).textContent = `${champ.value.length} / ${n}`; };
  titre.addEventListener("input", () => maj(titre, 80)); desc.addEventListener("input", () => maj(desc, 500));

  form.addEventListener("submit", e => {
    e.preventDefault();
    const erreurs = [];
    form.querySelectorAll(".champ--erreur").forEach(c => c.classList.remove("champ--erreur"));
    form.querySelectorAll(".erreur").forEach(c => c.remove());
    const type = form.querySelector("[name=type]:checked");
    const email = document.getElementById("f-email");
    const ajouter = (champ, msg) => {
      erreurs.push({ id: champ.id, msg });
      const bloc = champ.closest(".champ") || champ.closest(".choix");
      bloc.classList.add("champ--erreur");
      bloc.insertAdjacentHTML("beforeend", `<p class="erreur" id="err-${champ.id}">${msg}</p>`);
      champ.setAttribute("aria-describedby", "err-" + champ.id);
    };
    if (!type) ajouter(form.querySelector("[name=type]"), "Choisissez le type de contribution.");
    if (titre.value.trim().length < 5) ajouter(titre, "Le titre doit faire au moins 5 caractères.");
    if (/\b[A-ZÉ][a-zé]+ [A-ZÉ][a-zé]+\b/.test(desc.value) && /monsieur|madame|m\.|mme/i.test(desc.value)) ajouter(desc, "Merci de ne pas citer de personne (règle 1 de la charte).");
    if (email.value && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.value)) ajouter(email, "L'adresse e-mail doit avoir la forme nom@exemple.fr.");
    const recap = document.querySelector("[data-recap]");
    if (erreurs.length) {
      recap.hidden = false;
      recap.innerHTML = `<h3 style="font:700 1.1rem var(--f-texte);text-transform:none;color:var(--brique)">${erreurs.length} champ${erreurs.length > 1 ? "s" : ""} à corriger</h3><ul>${erreurs.map(x => `<li><a href="#${x.id}">${x.msg}</a></li>`).join("")}</ul>`;
      recap.focus();
      return;
    }
    recap.hidden = true;
    const commune = document.getElementById("f-commune").value;
    const pos = pose || { x: COMMUNES[commune].x + Math.round(Math.random() * 30 - 15), y: COMMUNES[commune].y + Math.round(Math.random() * 30 - 15) };
    const nouvelId = Donnees.nouvelId("i");
    Perso.noterIdee(nouvelId);
    Donnees.modifier(d => {
      d.idees.push({ id: nouvelId, type: type.value, titre: titre.value.trim(), description: desc.value.trim(), commune, x: pos.x, y: pos.y, etat: "attente", origine: "site", date: new Date().toISOString().slice(0, 10), soutiens: 0, reponse: "", email: email.value });
      d.km += 1;
    });
    Perso.tamponner("idee");
    form.reset(); pose = null; maj(titre, 80); maj(desc, 500);
    document.querySelector("[data-pose-info]").textContent = "";
    const ok = document.querySelector("[data-merci]");
    ok.hidden = false; ok.focus();
    dessiner();
  });

  document.addEventListener("donnees-modifiees", dessiner);
  const id = new URLSearchParams(location.search).get("idee");
  dessiner();
  if (id) choisir(id, true);
}
document.addEventListener("DOMContentLoaded", carteInit);
