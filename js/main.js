const PAGES_ES = [
  { id: "es-accueil", titre: "Inicio", lien: "es.html" },
  { id: "es-avis", titre: "Opinar", lien: "es-opinar.html" },
  { id: "es-rosalie", titre: "La Rosalie", lien: "es-rosalie.html" },
];
const EQUIVALENTS = { accueil: "es.html", avis: "es-opinar.html", rosalie: "es-rosalie.html", "es-accueil": "index.html", "es-avis": "avis.html", "es-rosalie": "rosalie.html" };
const PAGES = [
  { id: "comprendre", titre: "Comprendre", lien: "comprendre.html" },
  { id: "avis", titre: "Donner mon avis", lien: "avis.html" },
  { id: "carte", titre: "La carte", lien: "carte.html" },
  { id: "resultats", titre: "Les résultats", lien: "resultats.html" },
  { id: "rosalie", titre: "La Rosalie", lien: "rosalie.html" },
];

const ICONES = {
  lune: '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" fill="currentColor"/></svg>',
  soleil: '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="5" fill="currentColor"/><g stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 1v3M12 20v3M1 12h3M20 12h3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/></g></svg>',
  loupe: '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="7" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M15 15l6 6" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg>',
  pause: '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="5" width="4" height="14" fill="currentColor"/><rect x="14" y="5" width="4" height="14" fill="currentColor"/></svg>',
  reglages: '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h2M10 17h10" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><circle cx="16" cy="7" r="2.6" fill="none" stroke="currentColor" stroke-width="2.5"/><circle cx="8" cy="17" r="2.6" fill="none" stroke="currentColor" stroke-width="2.5"/></svg>',
  comprendre: '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21V4M12 6h7l2 2.5-2 2.5h-7M12 12H5l-2 2.5L5 17h7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/></svg>',
  carte: '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.500C5 14.800 12 21 12 21z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><circle cx="12" cy="9.500" r="2.500" fill="currentColor"/></svg>',
  avis: '<svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12.500l4 4 8-9" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  resultats: '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 21V4M5 5h12l-2.500 4L17 13H5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/></svg>',
  rosalie: '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M5 6v8M19 6v8M3 14h18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="8" cy="17.500" r="2.800" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="16" cy="17.500" r="2.800" fill="none" stroke="currentColor" stroke-width="2.2"/></svg>',
  menu: '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg>',
};

const memoire = {
  lire(cle) { try { return localStorage.getItem("cycleup-" + cle); } catch (e) { return null; } },
  ecrire(cle, valeur) { try { localStorage.setItem("cycleup-" + cle, valeur); } catch (e) {  } },
};

function appliquerReglages() {
  const racine = document.documentElement;
  const theme = memoire.lire("theme") || (matchMedia("(prefers-color-scheme: dark)").matches ? "sombre" : "clair");
  racine.dataset.theme = theme;
  racine.classList.toggle("sans-animation", memoire.lire("pause") === "oui");
  racine.classList.toggle("simplifie", memoire.lire("simplifie") === "oui");
  const echelle = memoire.lire("echelle");
  if (echelle && echelle !== "1") racine.style.setProperty("--echelle", echelle); else racine.style.removeProperty("--echelle");
}
appliquerReglages();

function lienLangue(pageActive) {
  let ok = true;
  try { ok = Donnees.lire().parametres.espagnol !== false; } catch (e) {}
  if (!ok) return "";
  const cible = EQUIVALENTS[pageActive] || (LANGUE === "es" ? "index.html" : "es.html");
  return LANGUE === "es"
    ? `<a class="pastille pastille--langue" href="${cible}" hreflang="fr" lang="fr" aria-label="Version française">FR</a>`
    : `<a class="pastille pastille--langue" href="${cible}" hreflang="es" lang="es" aria-label="Versión en español">ES</a>`;
}
function construireEntete(pageActive) {
  const liens = (LANGUE === "es" ? PAGES_ES : PAGES).map(p =>
    `<li><a href="${p.lien}"${p.id === pageActive ? ' aria-current="page"' : ""}>${p.titre}</a></li>`
  ).join("");

  return `
  <a class="evitement" href="#contenu">${T("Aller au contenu", "Ir al contenido")}</a>
  <header class="entete">
    <div class="conteneur entete__barre">
      <a class="logo" href="${T("index.html", "es.html")}" title="${T("Retour à l'accueil", "Volver al inicio")}" aria-label="${T("Cycle'Up, retour à l'accueil", "Cycle'Up, volver al inicio")}">
        <img class="logo--fonce" src="img/logo-cycleup.svg" alt="">
        <img class="logo--clair" src="img/logo-cycleup-clair.svg" alt="">
      </a>
      <button class="pastille bouton-menu" type="button" aria-expanded="false" aria-controls="menu-principal">${ICONES.menu} Menu</button>
      <nav class="menu" id="menu-principal" aria-label="${T("Menu principal", "Menú principal")}"><ul>${liens}</ul></nav>
      <button class="pastille bouton-reglages" type="button" aria-expanded="false" aria-controls="reglages">${ICONES.reglages} <span class="visuellement-cache">${T("Réglages d'affichage", "Ajustes de visualización")}</span></button>
      <div class="actions" id="reglages">
        <button class="pastille" type="button" data-reglage="theme" aria-pressed="false"></button>
        ${LANGUE === "es" ? "" : `<a class="pastille" href="recherche.html" aria-label="Rechercher">${ICONES.loupe} <span class="libelle">Rechercher</span></a>`}
        <button class="pastille" type="button" data-reglage="pause" aria-pressed="false" title="${T("Mettre en pause toutes les animations du site", "Pausar todas las animaciones")}" aria-label="${T("Pause animations", "Pausar animaciones")}">${ICONES.pause} <span class="libelle">${T("Pause animations", "Pausar animaciones")}</span></button>
        <button class="pastille" type="button" data-reglage="simplifie" aria-pressed="false" aria-label="${T("Version simplifiée", "Versión simplificada")}"><span class="long">${T("Version simplifiée", "Versión simplificada")}</span><span class="court" aria-hidden="true">${T("Simplifié", "Simple")}</span></button>
      </div>
      ${lienLangue(pageActive)}
      <a class="pastille pastille--carnet" href="carnet.html" title="${T("Mon carnet de route : tampons gagnés en participant", "Mi cuaderno de ruta: sellos ganados al participar")}" aria-label="${T("Mon carnet de route, tampons obtenus sur 6", "Mi cuaderno de ruta, sellos obtenidos de 6")}"><span aria-hidden="true">✪</span> <span class="mot" aria-hidden="true">${T("Carnet", "Cuaderno")}</span> <span data-nb-tampons>0</span>/6</a>
    </div>
    <p class="bandeau-simple"><span><strong>${T("Version simplifiée activée.", "Versión simplificada activada.")}</strong> ${T("Texte plus grand, une seule colonne, sans décor.", "Texto más grande, una sola columna, sin decoración.")}</span> <button type="button" data-reglage="simplifie">${T("Revenir à la version complète", "Volver a la versión completa")}</button></p>
  </header>`;
}

function construireNavMobile(pageActive) {
  if (LANGUE === "es") {
    const ic = { "es-accueil": ICONES.comprendre, "es-avis": ICONES.avis, "es-rosalie": ICONES.rosalie };
    return `<nav class="nav-mobile nav-mobile--es" aria-label="Navegación rápida"><ul>${PAGES_ES.map(p => `<li class="${p.id === "es-avis" ? "nav-mobile__centre" : ""}"><a href="${p.lien}"${p.id === pageActive ? ' aria-current="page"' : ""}><span class="nav-mobile__icone">${ic[p.id]}</span><span>${p.titre}</span></a></li>`).join("")}</ul></nav>`;
  }
  const noms = { comprendre: "Comprendre", carte: "La carte", avis: "Mon avis", resultats: "Résultats", rosalie: "La Rosalie" };
  return `<nav class="nav-mobile" aria-label="Navigation rapide"><ul>${["comprendre", "carte", "avis", "resultats", "rosalie"].map(id => {
    const p = PAGES.find(x => x.id === id);
    return `<li class="${id === "avis" ? "nav-mobile__centre" : ""}"><a href="${p.lien}"${id === pageActive ? ' aria-current="page"' : ""}><span class="nav-mobile__icone">${ICONES[id]}</span><span>${noms[id]}</span></a></li>`;
  }).join("")}</ul></nav>`;
}

function construirePied() {
  if (LANGUE === "es") return `
  <footer class="pied">
    <div class="conteneur pied__grille">
      <div>
        <img class="pied__logo" src="img/logo-cycleup-clair.svg" alt="Cycle'Up">
        <p>Proyecto de participación ciudadana sobre la movilidad entre Tarbes y Bagnères-de-Bigorre, realizado para la SAÉ 301 del BUT MMI, IUT de Tarbes.</p>
      </div>
      <div>
        <h2>CONTACTO</h2>
        <ul>
          <li>IUT de Tarbes, 1 rue Lautréamont, 65016 Tarbes (Francia)</li>
          <li><a href="tel:+33500402040">+33 5 00 40 20 40</a> · martes, 18 h-20 h</li>
          <li><a href="mailto:contact@cycleup.fr">contact@cycleup.fr</a></li>
        </ul>
      </div>
      <div>
        <h2>EN ESPAÑOL</h2>
        <ul>${PAGES_ES.map(p => `<li><a href="${p.lien}">${p.titre}</a></li>`).join("")}</ul>
      </div>
      <div>
        <h2>EN FRANCÉS</h2>
        <ul>
          <li><a href="index.html" lang="fr">Site complet en français</a></li>
          <li><a href="carte.html" lang="fr">La carte des idées</a></li>
          <li><a href="mentions-legales.html" lang="fr">Mentions légales</a></li>
        </ul>
      </div>
    </div>
    <div class="conteneur pied__bas">© ${new Date().getFullYear()} Cycle'Up · proyecto estudiantil, datos ficticios</div>
  </footer>`;
  return `
  <footer class="pied">
    <div class="conteneur pied__grille">
      <div>
        <img class="pied__logo" src="img/logo-cycleup-clair.svg" alt="Cycle'Up">
        <p>Projet de concertation sur les mobilités entre Tarbes et Bagnères-de-Bigorre, réalisé pour la SAÉ 301 du BUT MMI, IUT de Tarbes.</p>
        <p>Responsable des contenus : l'équipe Cycle'Up.</p>
      </div>
      <div>
        <h2>NOUS CONTACTER</h2>
        <ul>
          <li>IUT de Tarbes, 1 rue Lautréamont, 65016 Tarbes Cedex</li>
          <li><a href="tel:+33500402040">+33 5 00 40 20 40</a> · le mardi, 18 h-20 h</li>
          <li><a href="mailto:contact@cycleup.fr">contact@cycleup.fr</a></li>
          <li><a href="contact.html">Formulaire de contact</a></li>
        </ul>
      </div>
      <div>
        <h2>LE SITE</h2>
        <ul>
          <li><a href="plan-du-site.html">Plan du site</a></li>
          <li><a href="recherche.html">Rechercher</a></li>
          <li><a href="glossaire.html">Glossaire</a></li>
          <li><a href="accessibilite.html">Accessibilité : partiellement conforme</a></li>
          <li><a href="charte-moderation.html">Charte de modération</a></li>
          <li><a href="carnet.html">Mon carnet de route</a></li>
          <li><a href="admin/index.html">Espace équipe</a></li>
        </ul>
      </div>
      <div>
        <h2>INFORMATIONS LÉGALES</h2>
        <ul>
          <li><a href="mentions-legales.html">Mentions légales</a></li>
          <li><a href="mentions-legales.html#donnees">Données personnelles</a></li>
          <li><a href="mentions-legales.html#cookies">Cookies : aucun traceur publicitaire</a></li>
        </ul>
      </div>
    </div>
    <div class="conteneur pied__bas">© ${new Date().getFullYear()} Cycle'Up · projet étudiant, données fictives</div>
  </footer>`;
}

function mettreAJourBoutons() {
  const racine = document.documentElement;
  const sombre = racine.dataset.theme === "sombre";
  document.querySelectorAll("[data-reglage]").forEach(b => {
    const r = b.dataset.reglage;
    if (r === "theme") {
      b.innerHTML = sombre ? `${ICONES.soleil} <span class="mot">${T("Passer en clair", "Tema claro")}</span>` : `${ICONES.lune} <span class="mot">${T("Passer en sombre", "Tema oscuro")}</span>`;
      b.title = sombre ? T("Vous êtes en thème sombre : passer au thème clair", "Tema oscuro activo: cambiar al claro") : T("Vous êtes en thème clair : passer au thème sombre", "Tema claro activo: cambiar al oscuro");
      b.setAttribute("aria-label", sombre ? T("Passer au thème clair", "Cambiar al tema claro") : T("Passer au thème sombre", "Cambiar al tema oscuro"));
      b.setAttribute("aria-pressed", String(sombre));
    }
    if (r === "pause") b.setAttribute("aria-pressed", String(racine.classList.contains("sans-animation")));
    if (r === "simplifie") b.setAttribute("aria-pressed", String(racine.classList.contains("simplifie")));
  });
}

function brancherReglages() {
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-reglage]");
    if (!b) return;
    const racine = document.documentElement;
    const r = b.dataset.reglage;
    if (r === "theme") memoire.ecrire("theme", racine.dataset.theme === "sombre" ? "clair" : "sombre");
    if (r === "pause") memoire.ecrire("pause", racine.classList.contains("sans-animation") ? "non" : "oui");
    if (r === "simplifie") memoire.ecrire("simplifie", racine.classList.contains("simplifie") ? "non" : "oui");
    appliquerReglages();
    mettreAJourBoutons();
  });
}

function brancherMenuMobile() {
  const bouton = document.querySelector(".bouton-menu");
  const menu = document.getElementById("menu-principal");
  if (!bouton || !menu) return;
  bouton.addEventListener("click", () => {
    const ouvert = menu.classList.toggle("ouvert");
    bouton.setAttribute("aria-expanded", String(ouvert));
  });
}

const ASTUCES = [
  "Entre Tarbes et Bagnères, 8 trajets sur 10 se font en voiture, souvent seul au volant.",
  "Un ménage rural consacre environ 21 % de son budget aux déplacements.",
  "Un vélo à assistance électrique monte la côte de Pouzac sans effort et coûte quelques centimes de recharge.",
  "La Rosalie a 4 places : 4 façons de participer, en ligne, à bord, par téléphone ou par une idée.",
  "Vous pouvez donner votre avis sans compte ni adresse e-mail.",
  "Le site existe aussi en espagnol pour les habitants du côté de Boltaña.",
];
const ASTUCES_ES = [
  "Entre Tarbes y Bagnères, 8 de cada 10 trayectos se hacen en coche, a menudo con una sola persona.",
  "Un hogar rural dedica alrededor del 21 % de su presupuesto a los desplazamientos.",
  "Una bicicleta eléctrica sube la cuesta de Pouzac sin esfuerzo y cuesta unos céntimos de recarga.",
  "La Rosalie tiene 4 plazas: 4 maneras de participar, en línea, a bordo, por teléfono o con una idea.",
  "Puede opinar sin cuenta ni correo electrónico.",
  "Tarbes y Boltaña, al otro lado de los Pirineos, comparten las mismas preguntas sobre movilidad.",
];
function brancherSaviezVous() {
  const bloc = document.querySelector("[data-saviez-vous]");
  if (!bloc) return;
  const texte = bloc.querySelector("[data-astuce]");
  const compteur = bloc.querySelector("[data-astuce-numero]");
  let i = 0;
  const L = LANGUE === "es" ? ASTUCES_ES : ASTUCES;
  const afficher = () => { texte.textContent = L[i]; compteur.textContent = `${i + 1} / ${L.length}`; };
  bloc.querySelector("[data-precedent]").addEventListener("click", () => { i = (i - 1 + ASTUCES.length) % ASTUCES.length; afficher(); });
  bloc.querySelector("[data-suivant]").addEventListener("click", () => { i = (i + 1) % ASTUCES.length; afficher(); });
  afficher();
}

function estInventeur() {
  const mes = Perso.mesIdees(), d = Donnees.lire();
  return mes.some(id => (d.ameliorations || []).some(a => a.id === id && a.etat === "retenue") || d.idees.some(i => i.id === id && i.retenue));
}
function verifierInventeur() {
  if (!estInventeur()) return;
  document.documentElement.classList.add("est-inventeur");
  if (Perso.lire("inventeur", null)) return;
  Perso.ecrire("inventeur", new Date().toISOString());
  const f = document.createElement("div");
  f.className = "fete-inventeur"; f.setAttribute("role", "dialog"); f.setAttribute("aria-modal", "true"); f.setAttribute("aria-labelledby", "fete-titre");
  f.innerHTML = `<div class="fete-inventeur__carte"><p class="fete-inventeur__medaille" aria-hidden="true">🏅</p><p class="tag">${T("badge bonus débloqué", "insignia extra desbloqueada")}</p><h2 id="fete-titre">${T("Vous êtes Inventeur !", "¡Es usted Inventor!")}</h2><p>${T("L'équipe a retenu une de vos idées. Elle va vraiment changer la Rosalie ou le trajet.", "El equipo ha elegido una de sus ideas. Va a cambiar de verdad la Rosalie o el trayecto.")}</p><div class="hero__actions"><a class="bouton" href="carnet.html">${T("Voir mon badge", "Ver mi insignia")}</a><button class="bouton bouton--secondaire" type="button" data-fermer-fete>${T("Fermer", "Cerrar")}</button></div></div>`;
  document.body.appendChild(f);
  f.querySelector("[data-fermer-fete]").focus();
  const fermer = () => f.remove();
  f.addEventListener("click", e => { if (e.target === f || e.target.closest("[data-fermer-fete]")) fermer(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") fermer(); }, { once: true });
}

window.CycleUp = {
  km() { return Donnees.lire().km; },
  ajouterKm(n) { Donnees.ajouterKm(n); },
  majCompteur() {
    const txt = Outils.km(this.km());
    document.querySelectorAll("[data-compteur]").forEach(el => { el.textContent = txt; });
    const n = Object.keys(Perso.lire("tampons", {})).length;
    document.querySelectorAll("[data-nb-tampons]").forEach(el => { el.textContent = n; });
  },
};

document.addEventListener("DOMContentLoaded", () => {
  const page = document.body.dataset.page || "";
  document.body.insertAdjacentHTML("afterbegin", construireEntete(page));
  document.body.insertAdjacentHTML("beforeend", construirePied());
  document.body.insertAdjacentHTML("beforeend", construireNavMobile(page));
  const br = document.querySelector(".bouton-reglages"), panneau = document.getElementById("reglages");
  br.addEventListener("click", () => { const o = panneau.classList.toggle("ouvert"); br.setAttribute("aria-expanded", String(o)); });
  document.addEventListener("click", e => { if (!e.target.closest("#reglages, .bouton-reglages")) { panneau.classList.remove("ouvert"); br.setAttribute("aria-expanded", "false"); } });
  mettreAJourBoutons();
  brancherReglages();
  brancherMenuMobile();
  brancherSaviezVous();
  window.CycleUp.majCompteur();
  document.addEventListener("donnees-modifiees", () => { window.CycleUp.majCompteur(); verifierInventeur(); });
  verifierInventeur();
  document.addEventListener("tampon", () => { window.CycleUp.majCompteur(); Outils.annoncer(T("Nouveau tampon dans votre carnet de route !", "¡Nuevo sello en su cuaderno de ruta!")); });
  const prochaine = Donnees.lire().etapes.find(e => e.etat === "prochaine");
  document.querySelectorAll("[data-prochain-arret]").forEach(el => {
    el.innerHTML = prochaine ? `<strong>${Outils.echapper(prochaine.commune)}</strong> · ${Outils.dateCourte(prochaine.date)} · ${prochaine.heure.replace(":", " h ")}` : "Tournée terminée";
  });
});
