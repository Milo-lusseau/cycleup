const GLOSSAIRE = [
  ["Abri vélo", "Emplacement couvert, souvent fermé, pour garer son vélo à l'abri de la pluie et du vol."],
  ["Agglomération", "Regroupement de communes qui gère ensemble les transports, ici autour de Tarbes."],
  ["Autopartage", "Voiture partagée entre plusieurs habitants, réservée à l'heure."],
  ["Bus à la demande", "Bus qui ne circule que si quelqu'un l'a réservé, utile le soir et dans les villages."],
  ["Concertation", "Démarche qui demande l'avis des habitants avant qu'une décision soit prise."],
  ["Covoiturage", "Partager sa voiture avec d'autres personnes qui font le même trajet."],
  ["Design fiction", "Imaginer un futur crédible, comme un article de journal de 2040, pour en débattre aujourd'hui."],
  ["Intermodalité", "Enchaîner plusieurs modes de transport sur un même trajet : vélo puis train, par exemple."],
  ["Jeton", "Petit disque de couleur glissé dans l'urne de la Rosalie pour voter sans téléphone."],
  ["Mobilité douce", "Se déplacer sans moteur thermique : à pied, à vélo, en trottinette."],
  ["Point noir", "Endroit où l'on ne se sent pas en sécurité : rue sombre, carrefour dangereux, trottoir absent."],
  ["Rosalie", "Vélo-voiture à pédales, souvent à quatre roues. Celle de Cycle'Up, à trois roues et quatre places, sert de bureau de vote ambulant."],
  ["Relais de village", "Point d'arrêt où l'on peut emprunter, recharger ou rendre un véhicule partagé."],
  ["Transport à la demande", "Voir « Bus à la demande »."],
  ["VAE", "Vélo à assistance électrique : un moteur aide à pédaler dans les côtes."],
  ["Zone blanche de mobilité", "Territoire où il n'existe aucune autre solution que la voiture."],
];
const TAMPONS = [
  { id: "vote", nom: "J'ai voté", lien: "avis.html", aide: "Voter sur la question du moment" },
  { id: "idee", nom: "J'ai proposé", lien: "carte.html", aide: "Proposer une idée sur la carte" },
  { id: "temoignage", nom: "J'ai raconté", lien: "comprendre.html#aujourdhui", aide: "Raconter votre trajet" },
  { id: "simulateur", nom: "J'ai simulé", lien: "comprendre.html#2040", aide: "Essayer le simulateur 2040" },
  { id: "habillage", nom: "J'ai fait le tour", lien: "rosalie.html#garage", aide: "Découvrir 5 éléments de la Rosalie" },
  { id: "venir", nom: "Je viens", lien: "ou-est-la-rosalie.html", aide: "Dire que vous venez à une étape" },
];
const PAGES_SITE = [
  ["Accueil", "index.html", "Chaque avis fait avancer la Rosalie. Compteur kilométrique, prochain arrêt, quatre façons de participer."],
  ["Comprendre le trajet", "comprendre.html", "Constat, témoignages des habitants, article 2040 et simulateur de trajet voiture, bus, vélo électrique, covoiturage."],
  ["Donner mon avis", "avis.html", "La question du moment : éclairage, bus, vélo. Trois jetons, anonyme, 10 secondes."],
  ["La carte des idées", "carte.html", "Idées, points noirs et questions placés sur le trajet Tarbes Bagnères. Soutenir une idée, proposer."],
  ["Les résultats", "resultats.html", "Vous avez dit, on a fait : promis, en test, fait, à discuter. Débats clos."],
  ["La Rosalie au garage", "rosalie.html", "Rendu 3D de la Rosalie habillée, faire le tour de la Rosalie, éléments à découvrir, carte postale."],
  ["Où est la Rosalie ?", "ou-est-la-rosalie.html", "Tournée, étapes, GPS, agenda, je viens."],
  ["Mon carnet de route", "carnet.html", "Tampons et badge de participation."],
  ["Glossaire", "glossaire.html", "Les mots des transports expliqués simplement."],
  ["Contact", "contact.html", "Écrire à l'équipe, téléphone du mardi soir."],
  ["Charte de modération", "charte-moderation.html", "Les règles de publication des idées et témoignages."],
  ["Accessibilité", "accessibilite.html", "Déclaration, réglages d'affichage, taille du texte, thème sombre."],
  ["Mentions légales", "mentions-legales.html", "Éditeur, hébergement, données personnelles, cookies."],
];

function carnet() {
  const t = Perso.lire("tampons", {}), n = Object.keys(t).length;
  document.querySelector("[data-tampons]").innerHTML = TAMPONS.map((x, i) => t[x.id]
    ? `<li class="tampon tampon--obtenu"><span class="tampon__etoile" aria-hidden="true">✪</span><strong>${x.nom}</strong><span class="tampon__date">Cycle'Up · ${Outils.dateCourte(t[x.id].slice(0, 10))}</span></li>`
    : `<li class="tampon"><a href="${x.lien}"><span class="tampon__num" aria-hidden="true">${i + 1}</span><strong>À gagner</strong><span>${x.aide}</span></a></li>`).join("");
  const inv = document.querySelector("[data-inventeur]");
  if (inv) {
    const d = Donnees.lire(), mes = Perso.mesIdees();
    const retenues = mes.map(id => (d.ameliorations || []).find(a => a.id === id && a.etat === "retenue") || d.idees.find(i => i.id === id && i.retenue)).filter(Boolean);
    const enCours = mes.length - retenues.length;
    inv.classList.toggle("inventeur--obtenu", retenues.length > 0);
    document.querySelector("[data-inventeur-tag]").textContent = retenues.length ? "badge bonus · débloqué" : mes.length ? `badge bonus · ${enCours} idée${enCours > 1 ? "s" : ""} en jeu` : "badge bonus · verrouillé";
    document.querySelector("[data-inventeur-texte]").innerHTML = retenues.length
      ? `L'équipe a retenu votre idée : « <strong>${Outils.echapper(retenues[0].texte || retenues[0].titre)}</strong> ». Merci, Inventeur !`
      : mes.length ? `Vous avez proposé ${mes.length} idée${mes.length > 1 ? "s" : ""}. Dès que l'équipe en retient une, le badge s'allume ici.` : "Proposez une idée sur la carte ou sur la Rosalie. Si l'équipe la retient, vous devenez Inventeur : le badge le plus rare de Cycle'Up.";
    document.querySelector("[data-inventeur-actions]").innerHTML = retenues.length ? `<button class="bouton" type="button" data-badge-inventeur>Télécharger mon badge Inventeur</button>` : `<a class="bouton bouton--secondaire" href="rosalie.html#titre-mur">Proposer une idée pour la Rosalie</a><a class="bouton bouton--secondaire" href="carte.html">Sur la carte</a>`;
    const bt = document.querySelector("[data-badge-inventeur]");
    if (bt) bt.onclick = () => {
      const c = document.createElement("canvas"); c.width = c.height = 800;
      const x = c.getContext("2d");
      x.fillStyle = "#17201B"; x.fillRect(0, 0, 800, 800);
      for (let i = 0; i < 24; i++) { x.save(); x.translate(400, 400); x.rotate(i * Math.PI / 12); x.fillStyle = i % 2 ? "#F2B705" : "#C98A00"; x.beginPath(); x.moveTo(0, 0); x.lineTo(-40, -420); x.lineTo(40, -420); x.fill(); x.restore(); }
      x.beginPath(); x.arc(400, 400, 300, 0, Math.PI * 2); x.fillStyle = "#F3EDE0"; x.fill(); x.lineWidth = 16; x.strokeStyle = "#17201B"; x.stroke();
      x.beginPath(); x.arc(400, 400, 262, 0, Math.PI * 2); x.setLineDash([16, 12]); x.lineWidth = 5; x.strokeStyle = "#C8462B"; x.stroke(); x.setLineDash([]);
      x.textAlign = "center"; x.fillStyle = "#C8462B"; x.font = "bold 30px Space Mono, monospace"; x.fillText("CYCLE'UP · BADGE RARE", 400, 250);
      x.fillStyle = "#1F4D3A"; x.font = "120px Anton, Arial Narrow, sans-serif"; x.fillText("INVENTEUR", 400, 420);
      x.fillStyle = "#17201B"; x.font = "bold 28px Atkinson Hyperlegible, Arial"; x.fillText("Une de mes idées a été retenue", 400, 490); x.fillText("pour la Rosalie et le trajet", 400, 530);
      c.toBlob(b => Outils.telecharger("badge-inventeur.png", b));
    };
  }
  const badge = document.querySelector("[data-badge]");
  document.querySelector("[data-progression]").textContent = n >= 4 ? `${n} tampons sur 6 : badge débloqué !` : `${n} tampon${n > 1 ? "s" : ""} sur 6. Encore ${4 - n} pour obtenir le badge « Passager de la Rosalie ».`;
  badge.hidden = n < 4;
  document.querySelector("[data-reinit-carnet]").onclick = () => { Perso.ecrire("tampons", {}); window.CycleUp.majCompteur(); carnet(); Outils.annoncer("Carnet remis à zéro."); };
  document.querySelector("[data-telecharger-badge]").onclick = () => {
    const c = document.createElement("canvas"); c.width = c.height = 800;
    const x = c.getContext("2d");
    x.fillStyle = "#1F4D3A"; x.fillRect(0, 0, 800, 800);
    x.beginPath(); x.arc(400, 400, 330, 0, Math.PI * 2); x.fillStyle = "#F2B705"; x.fill(); x.lineWidth = 14; x.strokeStyle = "#17201B"; x.stroke();
    x.beginPath(); x.arc(400, 400, 290, 0, Math.PI * 2); x.setLineDash([18, 14]); x.lineWidth = 5; x.stroke(); x.setLineDash([]);
    x.fillStyle = "#17201B"; x.textAlign = "center";
    x.font = "bold 34px Space Mono, monospace"; x.fillText("CYCLE'UP · 2026", 400, 250);
    x.font = "92px Anton, Arial Narrow, sans-serif"; x.fillText("PASSAGER", 400, 380); x.fillText("DE LA ROSALIE", 400, 480);
    x.font = "bold 30px Atkinson Hyperlegible, Arial"; x.fillText(`${n} tampons · ${Outils.km(Donnees.lire().km)} km ensemble`, 400, 570);
    c.toBlob(b => Outils.telecharger("badge-passager-rosalie.png", b));
  };
}

function glossaire() {
  const lettres = [...new Set(GLOSSAIRE.map(g => g[0][0].toUpperCase()))];
  const zone = document.querySelector("[data-glossaire]"), nav = document.querySelector("[data-lettres]"), champ = document.getElementById("g-filtre");
  let lettre = null;
  nav.innerHTML = `<button type="button" data-l="" aria-pressed="true">Tout</button>` + "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map(l => `<button type="button" data-l="${l}" aria-pressed="false" ${lettres.includes(l) ? "" : "disabled"}>${l}</button>`).join("");
  nav.querySelector("button").style.width = "auto"; nav.querySelector("button").style.padding = "0 12px";
  function dessiner() {
    const q = champ.value.trim().toLowerCase();
    const l = GLOSSAIRE.filter(g => (!lettre || g[0][0].toUpperCase() === lettre) && (!q || (g[0] + g[1]).toLowerCase().includes(q)));
    zone.innerHTML = l.map(g => `<div class="resultat-recherche" id="${g[0].toLowerCase().replace(/[^a-zà-ÿ]+/g, "-")}"><dt style="font:700 1.2rem var(--f-texte)">${g[0]}</dt><dd style="margin:6px 0 0">${g[1]}</dd></div>`).join("") || "<p>Aucun mot ne correspond.</p>";
    document.querySelector("[data-nb-mots]").textContent = `${l.length} mot${l.length > 1 ? "s" : ""}`;
  }
  nav.addEventListener("click", e => { const b = e.target.closest("[data-l]"); if (!b) return; lettre = b.dataset.l || null; nav.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", String(x === b))); dessiner(); });
  champ.addEventListener("input", dessiner);
  dessiner();
}

function recherche() {
  const champ = document.getElementById("q"), zone = document.querySelector("[data-resultats]");
  champ.value = new URLSearchParams(location.search).get("q") || "";
  const surligner = (t, q) => { const s = Outils.echapper(t); if (!q) return s; const i = s.toLowerCase().indexOf(q.toLowerCase()); return i < 0 ? s : s.slice(0, i) + "<mark>" + s.slice(i, i + q.length) + "</mark>" + s.slice(i + q.length); };
  function chercher() {
    const q = champ.value.trim();
    if (q.length < 2) { zone.innerHTML = `<p>Tapez au moins 2 lettres. Exemples : <a href="?q=bus">bus</a>, <a href="?q=vélo">vélo</a>, <a href="?q=Pouzac">Pouzac</a>.</p>`; document.querySelector("[data-nb-res]").textContent = ""; return; }
    const m = q.toLowerCase(), d = Donnees.lire(), res = [];
    PAGES_SITE.forEach(p => { if ((p[0] + " " + p[2]).toLowerCase().includes(m)) res.push({ type: "Page", titre: p[0], texte: p[2], lien: p[1] }); });
    d.idees.filter(i => i.etat === "publiee").forEach(i => { if ((i.titre + " " + i.description + " " + i.commune).toLowerCase().includes(m)) res.push({ type: "Idée · " + i.commune, titre: i.titre, texte: i.description, lien: "carte.html?idee=" + i.id }); });
    d.decisions.forEach(x => { if ((x.titre + " " + x.detail).toLowerCase().includes(m)) res.push({ type: "Résultat", titre: x.titre, texte: x.detail, lien: "resultats.html" }); });
    GLOSSAIRE.forEach(g => { if ((g[0] + " " + g[1]).toLowerCase().includes(m)) res.push({ type: "Glossaire", titre: g[0], texte: g[1], lien: "glossaire.html" }); });
    document.querySelector("[data-nb-res]").textContent = `${res.length} résultat${res.length > 1 ? "s" : ""} pour « ${q} »`;
    zone.innerHTML = res.map(r => `<article class="resultat-recherche"><p class="petit" style="margin:0">${r.type.toUpperCase()}</p><h2 style="font:700 1.25rem var(--f-texte);text-transform:none;margin:4px 0"><a href="${r.lien}">${surligner(r.titre, q)}</a></h2><p style="margin:0">${surligner(r.texte, q)}</p></article>`).join("") || `<p>Rien trouvé. Essayez un autre mot ou <a href="plan-du-site.html">le plan du site</a>.</p>`;
  }
  document.querySelector("[data-form-recherche]").addEventListener("submit", e => { e.preventDefault(); history.replaceState(null, "", "?q=" + encodeURIComponent(champ.value)); chercher(); });
  champ.addEventListener("input", chercher);
  chercher();
}

function contact() {
  const f = document.querySelector("[data-contact]");
  f.addEventListener("submit", e => {
    e.preventDefault();
    const msg = document.getElementById("c-msg"), mail = document.getElementById("c-mail"), err = [];
    f.querySelectorAll(".erreur").forEach(x => x.remove()); f.querySelectorAll(".champ--erreur").forEach(x => x.classList.remove("champ--erreur"));
    if (msg.value.trim().length < 10) err.push([msg, "Votre message doit faire au moins 10 caractères."]);
    if (mail.value && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(mail.value)) err.push([mail, "L'adresse e-mail doit avoir la forme nom@exemple.fr."]);
    err.forEach(([c, t]) => { c.closest(".champ").classList.add("champ--erreur"); c.closest(".champ").insertAdjacentHTML("beforeend", `<p class="erreur" id="e-${c.id}">${t}</p>`); c.setAttribute("aria-describedby", "e-" + c.id); });
    if (err.length) { err[0][0].focus(); return; }
    Donnees.modifier(d => { d.messages.unshift({ id: Donnees.nouvelId("m"), sujet: document.getElementById("c-sujet").value, texte: msg.value.trim(), email: mail.value, date: new Date().toISOString().slice(0, 10), lu: false }); });
    f.hidden = true;
    const ok = document.querySelector("[data-merci]"); ok.hidden = false; ok.focus();
  });
}

function accessibilite() {
  const racine = document.documentElement;
  function majInter() {
    document.querySelectorAll("[data-inter]").forEach(b => {
      const r = b.dataset.inter;
      const v = r === "theme" ? racine.dataset.theme === "sombre" : racine.classList.contains(r === "pause" ? "sans-animation" : "simplifie");
      b.setAttribute("aria-checked", String(v));
    });
    const t = memoire.lire("echelle") || "1";
    document.querySelectorAll("[data-taille]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.taille === t)));
  }
  document.querySelectorAll("[data-inter]").forEach(b => b.addEventListener("click", () => { document.querySelector(`.actions [data-reglage="${b.dataset.inter}"]`).click(); majInter(); }));
  document.querySelectorAll("[data-taille]").forEach(b => b.addEventListener("click", () => { memoire.ecrire("echelle", b.dataset.taille); racine.style.setProperty("--echelle", b.dataset.taille); majInter(); }));
  majInter();
}

document.addEventListener("DOMContentLoaded", () => {
  const p = document.body.dataset.page;
  ({ carnet, glossaire, recherche, contact, accessibilite }[p] || (() => {}))();
  if (p === "carnet") document.addEventListener("tampon", carnet);
});
