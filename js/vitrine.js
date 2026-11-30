const RENDU = {
  image: "img/rosalie-habillee.png",
  dossier360: "img/rendu-360/",
  images360Max: 0, // démo : pas de suite 360° dans le dépôt (évite une requête 404)
  alt: "La Rosalie de Cycle'Up habillée par l'équipe, rendu 3D",
};

const JETONS_COULEURS = ["#5E8A72", "#F2B705", "#C8462B", "#F3EDE0"];

function drapSVG() {
  return `<svg viewBox="0 -70 640 470" aria-hidden="true">
    <defs>
      <linearGradient id="drap-tissu" x1="0" x2="1">
        <stop offset="0" stop-color="#7E2A19"/><stop offset=".18" stop-color="#C8462B"/><stop offset=".32" stop-color="#9A3520"/>
        <stop offset=".5" stop-color="#D2553A"/><stop offset=".66" stop-color="#9A3520"/><stop offset=".82" stop-color="#C8462B"/><stop offset="1" stop-color="#6E2416"/>
      </linearGradient>
      <linearGradient id="drap-ombre" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></linearGradient>
    </defs>
    <path d="M28 372 C 18 270 40 150 96 52 C 110 30 140 22 180 20 L 560 18 C 586 16 596 -10 604 -58 C 612 -10 626 20 632 60 C 648 170 650 280 630 372 C 600 386 560 366 520 382 C 470 398 430 370 380 386 C 330 400 290 372 240 388 C 190 402 150 372 100 386 C 70 394 44 384 28 372 Z" fill="url(#drap-tissu)" stroke="#17201B" stroke-width="5"/>
    <path d="M28 372 C 18 270 40 150 96 52 C 110 30 140 22 180 20 L 560 18 C 586 16 596 -10 604 -58 C 612 -10 626 20 632 60 C 648 170 650 280 630 372 C 600 386 560 366 520 382 C 470 398 430 370 380 386 C 330 400 290 372 240 388 C 190 402 150 372 100 386 C 70 394 44 384 28 372 Z" fill="url(#drap-ombre)"/>
    <g class="drap__plis" fill="none" stroke="#5A1C10" stroke-width="3" opacity=".55" stroke-linecap="round">
      <path d="M150 30 C 130 150 140 260 120 380"/><path d="M260 24 C 250 140 270 260 250 384"/><path d="M370 22 C 380 150 360 270 380 384"/><path d="M480 22 C 470 140 500 260 500 380"/><path d="M590 0 C 600 120 610 250 600 374"/>
    </g>
    <g class="drap__plis drap__plis--clair" fill="none" stroke="#F3EDE0" stroke-width="2" opacity=".25" stroke-linecap="round">
      <path d="M200 40 C 190 160 200 270 186 380"/><path d="M430 30 C 440 160 425 270 440 384"/><path d="M548 30 C 556 160 560 260 556 376"/>
    </g>
    <g transform="translate(250 190)"><g class="drap__etiquette" transform="rotate(-6)">
      <rect x="-6" y="-6" width="166" height="74" rx="8" fill="#F2B705" stroke="#17201B" stroke-width="4"/>
      <circle cx="10" cy="10" r="5" fill="#17201B"/>
      <text x="80" y="24" text-anchor="middle" font-family="Space Mono, monospace" font-weight="700" font-size="12" fill="#17201B">${T("NE PAS SOULEVER", "NO LEVANTAR")}</text>
      <text x="80" y="52" text-anchor="middle" font-family="Anton, Arial Narrow, sans-serif" font-size="24" fill="#17201B">${T("AVANT LE PITCH", "ANTES DEL PITCH")}</text>
    </g></g>
    <path d="M604 -58 l -12 -10 l 24 0z" fill="#F2B705" stroke="#17201B" stroke-width="2"/>
  </svg>`;
}

function plateauSVG() {
  return `<svg viewBox="0 0 800 220" aria-hidden="true" preserveAspectRatio="none">
    <defs>
      <radialGradient id="vit-flaque" cx="50%" cy="45%" r="55%"><stop offset="0" stop-color="#FFF6D6" stop-opacity=".55"/><stop offset=".55" stop-color="#F2B705" stop-opacity=".12"/><stop offset="1" stop-color="#F2B705" stop-opacity="0"/></radialGradient>
      <linearGradient id="vit-tranche" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#2C3832"/><stop offset="1" stop-color="#0B110E"/></linearGradient>
    </defs>
    <ellipse cx="400" cy="100" rx="400" ry="110" fill="url(#vit-flaque)"/>
    <path d="M110 92 v 26 a 290 66 0 0 0 580 0 v -26" fill="url(#vit-tranche)"/>
    <ellipse cx="400" cy="92" rx="290" ry="66" fill="#1C2621" stroke="#F2B705" stroke-width="2.5"/>
    <ellipse class="vitrine__anneau" cx="400" cy="92" rx="250" ry="56" fill="none" stroke="#F3EDE0" stroke-opacity=".35" stroke-width="2" stroke-dasharray="4 18"/>
    <ellipse class="vitrine__anneau vitrine__anneau--2" cx="400" cy="92" rx="200" ry="44" fill="none" stroke="#F2B705" stroke-opacity=".5" stroke-width="3" stroke-dasharray="40 30"/>
    <ellipse cx="400" cy="92" rx="140" ry="30" fill="none" stroke="#F3EDE0" stroke-opacity=".15" stroke-width="1.5"/>
  </svg>`;
}

function vitrineInit(section) {
  const compact = section.dataset.vitrine === "compact";
  const d0 = Donnees.lire();
  const prochaine = d0.etapes.find(e => e.etat === "prochaine");
  const titreBalise = compact ? "h2" : "h1";
  section.setAttribute("aria-labelledby", "titre-vitrine");
  section.innerHTML = `
    <div class="vitrine__ciel" aria-hidden="true"></div>
    <svg class="vitrine__montagnes" viewBox="0 0 1440 260" preserveAspectRatio="none" aria-hidden="true">
      <polygon points="0,170 140,80 260,140 420,40 560,120 700,60 860,130 1000,50 1160,125 1300,70 1440,130 1440,260 0,260" fill="#1B2A23"/>
      <polygon points="0,210 180,140 330,190 520,120 700,190 880,135 1060,190 1240,125 1440,200 1440,260 0,260" fill="#14201A"/>
      <polygon points="520,120 560,148 600,132 640,160 700,190 600,150" fill="#F3EDE0" opacity=".12"/>
    </svg>
    <div class="vitrine__faisceaux" aria-hidden="true"><span></span><span></span><span></span></div>
        <div class="conteneur vitrine__grille">
      <div class="vitrine__texte">
        <span class="tag vitrine__tag" data-etat-tag>Rendu 3D · la Rosalie habillée</span>
        <${titreBalise} id="titre-vitrine">${compact ? T("Elle roule en vrai.<br>La voici habillée.", "Rueda de verdad.<br>Aquí está vestida.") : T("La Rosalie habillée", "La Rosalie vestida")}</${titreBalise}>
        <p>${compact ? T("Modélisée puis habillée à la main par l'équipe : c'est elle qui sillonne la route de Tarbes à Bagnères. Soulevez le drap, faites-la tourner, puis venez la voir en vrai.", "Modelada y vestida a mano por el equipo: recorre la carretera de Tarbes a Bagnères. Levante la tela, hágala girar y venga a verla de verdad.") : T("Modélisée en 3D puis habillée à la main par l'équipe, voici la Rosalie telle qu'elle roulera sur la route. Soulevez le drap, faites-la tourner, allumez le studio.", "Modelada en 3D y vestida a mano por el equipo: así rodará la Rosalie por la carretera. Levante la tela, hágala girar, encienda el estudio.")}</p>
        <ul class="vitrine__chiffres">
          <li><strong data-compte-km>${Outils.km(d0.km)}</strong><span>${T("km au compteur", "km en el contador")}</span></li>
          <li><strong>4</strong><span>${T("places à bord", "plazas a bordo")}</span></li>
          <li><strong>22</strong><span>${T("km de route", "km de carretera")}</span></li>
        </ul>
        <div class="hero__actions">
          <button class="bouton" type="button" data-devoiler>${T("Soulever le drap", "Levantar la tela")}</button>
          ${compact ? `<a class="bouton bouton--secondaire" href="${T("rosalie.html#garage", "es-rosalie.html")}">${T("En faire le tour", "Verla de cerca")}</a>` : `<button class="bouton bouton--secondaire" type="button" data-lumiere aria-pressed="false">${T("Allumer le studio", "Encender el estudio")}</button>`}
        </div>
        ${compact ? `<p class="prochain-arret" style="margin-top:22px"><span>${T("PROCHAIN ARRÊT", "PRÓXIMA PARADA")}</span><span data-prochain-arret></span></p>` : `<p class="vitrine__aide" data-aide></p>`}
      </div>
      <div class="vitrine__scene" data-scene-vitrine>
        <div class="vitrine__stage">
        <div class="vitrine__geant" aria-hidden="true" data-geant>ROSALIE</div>
        <div class="vitrine__plateau">${plateauSVG()}</div>
        <figure class="vitrine__objet" data-objet>
          <div class="vitrine__corps" data-corps></div>
          <div class="vitrine__reflet" data-reflet aria-hidden="true"></div>
          <figcaption class="visuellement-cache" data-legende></figcaption>
        </figure>
        <div class="vitrine__eclat" aria-hidden="true"></div>
        <div class="vitrine__souffle" aria-hidden="true"></div>
        <div class="vitrine__drap" data-drap>${drapSVG()}</div>
        <div class="vitrine__confettis" aria-hidden="true" data-confettis></div>
        ${compact ? "" : `<div class="vitrine__outils">
          <button type="button" data-plein-ecran aria-label="${T("Afficher la vitrine en plein écran", "Ver en pantalla completa")}">⛶</button>
          <button type="button" data-remettre hidden>${T("Remettre le drap", "Volver a tapar")}</button>
        </div>`}
        </div>
        <ul class="vitrine__etiquettes" data-etiquettes></ul>
        <p class="vitrine__credit" data-credit></p>
      </div>
    </div>`;

  const pa = section.querySelector("[data-prochain-arret]");
  if (pa) pa.innerHTML = prochaine ? `<strong>${Outils.echapper(prochaine.commune)}</strong> · ${Outils.dateCourte(prochaine.date)} · ${prochaine.heure.replace(":", " h ")}` : "Tournée terminée";
  const corps = section.querySelector("[data-corps]"), reflet = section.querySelector("[data-reflet]");
  const drap = section.querySelector("[data-drap]"), bouton = section.querySelector("[data-devoiler]");
  const scene = section.querySelector("[data-scene-vitrine]"), etiquettes = section.querySelector("[data-etiquettes]");
  const geant = section.querySelector("[data-geant]"), aide = section.querySelector("[data-aide]");
  const calme = () => document.documentElement.classList.contains("sans-animation") || matchMedia("(prefers-reduced-motion: reduce)").matches;
  let mode = "dessin", images = [], vue = 0, devoile = false, tour = null, vue3d = null;
  function monter3d() {
    if (!(window.Rosalie3D && Rosalie3D.possible()) || document.documentElement.classList.contains("simplifie")) return false;
    mode = "3d";
    section.classList.add("vitrine--3d");
    corps.innerHTML = `<div class="r3d r3d--vitrine" role="img" aria-label="${T("La Rosalie en 3D, modélisée par l'équipe. Glissez pour la faire tourner.", "La Rosalie en 3D, modelada por el equipo. Arrastre para hacerla girar.")}"><p class="r3d__chargement">${T("Chargement de la Rosalie 3D…", "Cargando la Rosalie 3D…")}</p></div>`;
    reflet.innerHTML = "";
    vue3d = new Rosalie3D.Vue(corps.firstChild, { fond: "nuit", zoom: false, tourne: true, sol: false, cadrage: 2.05, hauteur: .2 });
    vue3d.actif = devoile;
    vue3d.demarrer().then(() => { vue3d.actif = devoile; }).catch(() => { section.classList.remove("vitrine--3d"); mode = "dessin"; dessiner(); });
    dessiner();
    return true;
  }

  function habillage() { return "tournee"; }
  function ouvert() { return !!Donnees.lire().parametres.devoile || !!Perso.lire("devoile", false); }

  function dessiner() {
    const h = HABILLAGES[habillage()];
    section.style.setProperty("--teinte", h.carrosserie);
    section.querySelector("[data-etat-tag]").textContent = mode === "dessin" ? T("Avant-première · en attendant le rendu 3D", "Avance · a la espera del modelo 3D") : mode === "3d" ? T("En 3D · modélisée par l'équipe", "En 3D · modelada por el equipo") : T("Rendu 3D · la Rosalie habillée", "Render 3D · la Rosalie vestida");
    if (mode === "3d") {
      section.querySelector("[data-legende]").textContent = T("Modèle 3D de la Rosalie réalisé par l'équipe, avec toutes ses pièces.", "Modelo 3D de la Rosalie realizado por el equipo, con todas sus piezas.");
      section.querySelector("[data-credit]").textContent = T("Modèle 3D de Lino · habillage Cycl'Up sur les plans de la vraie Rosalie, 1 473 pièces", "Modelo 3D de Lino · decoración Cycl'Up sobre los planos de la Rosalie real, 1 478 piezas");
    } else if (mode === "dessin") {
      const svg = rosalieSVG(habillage(), "fr", (Donnees.questionActive() || { texte: "Venez nous voir !" }).texte);
      corps.innerHTML = svg; reflet.innerHTML = svg;
      section.querySelector("[data-legende]").textContent = "Dessin de la Rosalie habillée. Le rendu 3D final sera affiché ici.";
      section.querySelector("[data-credit]").textContent = "Avant-première dessinée · le rendu 3D de l'équipe arrive ici";
    } else {
      const src = mode === "360" ? images[vue].src : RENDU.image;
      corps.innerHTML = `<img src="${src}" alt="${RENDU.alt}" draggable="false">`;
      reflet.innerHTML = `<img src="${src}" alt="" draggable="false">`;
      section.querySelector("[data-legende]").textContent = RENDU.alt;
      section.querySelector("[data-credit]").textContent = mode === "360" ? `Rendu 3D de l'équipe · vue ${vue + 1}/${images.length}` : "Rendu 3D réalisé à la main par l'équipe";
    }
    const tactile = matchMedia("(pointer: coarse)").matches;
    if (aide && mode === "3d") aide.textContent = tactile ? T("Glissez le doigt pour faire tourner la Rosalie.", "Deslice el dedo para hacer girar la Rosalie.") : T("Glissez pour la faire tourner. Elle repart seule au bout de quelques secondes.", "Arrastre para hacerla girar. Vuelve a girar sola a los pocos segundos.");
    else if (aide) aide.textContent = mode === "360" ? (tactile ? "Glissez le doigt sur la Rosalie pour la faire tourner sur 360°." : "Glissez sur la Rosalie ou utilisez les flèches ← → pour la faire tourner sur 360°.") : (tactile ? "Touchez le drap pour le soulever." : "Bougez la souris sur la scène : la Rosalie suit votre regard.");
    const k = Donnees.lire();
    etiquettes.innerHTML = [
      ["e1", T("Fanion GPS", "Banderín GPS"), T("suivi en direct", "seguimiento en directo"), "ou-est-la-rosalie.html"],
      ["e2", T("L'ardoise", "La pizarra"), T("la question du jour", "la pregunta del día"), T("avis.html", "es-opinar.html")],
      ["e3", T("Le compteur", "El contador"), `${Outils.km(k.km)} km · ${T("1 avis = 1 km", "1 opinión = 1 km")}`, T("rosalie.html#garage", "es-rosalie.html")],
      ["e4", T("Le QR code", "El código QR"), T("le site depuis le trottoir", "la web desde la acera"), T("index.html", "es.html")],
    ].map(([c, t, s, l]) => `<li class="vitrine__etiquette vitrine__etiquette--${c}"><a href="${l}"><strong>${t}</strong><span>${s}</span></a></li>`).join("");
  }

  function confettis() {
    if (calme()) return;
    const zone = section.querySelector("[data-confettis]");
    zone.innerHTML = "";
    for (let i = 0; i < 46; i++) {
      const j = document.createElement("span");
      const taille = 10 + Math.random() * 16;
      j.style.cssText = `left:${5 + Math.random() * 90}%;width:${taille}px;height:${taille}px;background:${JETONS_COULEURS[i % 4]};animation-delay:${Math.random() * .5}s;animation-duration:${1.6 + Math.random() * 1.4}s;--derive:${(Math.random() - .5) * 160}px;--tour:${(Math.random() - .5) * 720}deg`;
      zone.appendChild(j);
    }
    setTimeout(() => { zone.innerHTML = ""; }, 3600);
  }

  function compter() {
    const el = section.querySelector("[data-compte-km]"), fin = Donnees.lire().km;
    if (calme()) { el.textContent = Outils.km(fin); return; }
    const t0 = performance.now();
    const pas = t => { const k = Math.min(1, (t - t0) / 1600); el.textContent = Outils.km(Math.round(fin * (1 - Math.pow(1 - k, 4)))); if (k < 1) requestAnimationFrame(pas); };
    requestAnimationFrame(pas);
  }

  function devoiler(anime) {
    if (devoile) return;
    devoile = true;
    section.classList.add("est-devoilee");
    bouton.textContent = mode === "360" ? T("Faire tourner", "Hacer girar") : compact ? T("La voir de plus près", "Verla de cerca") : T("En faire le tour", "Dar la vuelta");
    const r = section.querySelector("[data-remettre]"); if (r) r.hidden = false;
    if (aide && mode !== "360" && mode !== "3d") aide.textContent = matchMedia("(pointer: coarse)").matches ? "Touchez une étiquette pour découvrir chaque élément." : "Bougez la souris sur la scène : la Rosalie suit votre regard.";
    if (anime && !calme()) {
      section.classList.add("devoilement");
      setTimeout(confettis, 450);
      setTimeout(compter, 300);
      setTimeout(() => section.classList.remove("devoilement"), 2200);
      Outils.annoncer(T("La Rosalie est dévoilée !", "¡La Rosalie está al descubierto!"));
    }
    if (mode === "360") demarrerTour();
    if (vue3d) { vue3d.actif = true; vue3d.rendreUneFois(); }
  }
  function recouvrir() {
    devoile = false; arreterTour();
    if (!calme()) { section.classList.remove("devoilement"); section.classList.add("recouvrement"); setTimeout(() => section.classList.remove("recouvrement"), 1400); }
    if (vue3d) vue3d.actif = false;
    section.classList.remove("est-devoilee");
    bouton.textContent = T("Soulever le drap", "Levantar la tela");
    Perso.ecrire("devoile", false);
    const r = section.querySelector("[data-remettre]"); if (r) r.hidden = true;
  }

  bouton.addEventListener("click", () => {
    if (!devoile) { Perso.ecrire("devoile", true); devoiler(true); return; }
    if (mode === "360") { tour ? arreterTour() : demarrerTour(); return; }
    location.href = compact ? T("rosalie.html", "es-rosalie.html") : (document.getElementById("garage") ? "#garage" : "#contenu");
  });
  drap.addEventListener("click", () => bouton.click());
  const r = section.querySelector("[data-remettre]"); if (r) r.addEventListener("click", recouvrir);

  const lumiere = section.querySelector("[data-lumiere]");
  if (lumiere) lumiere.addEventListener("click", () => {
    const on = section.classList.toggle("studio-allume");
    lumiere.setAttribute("aria-pressed", String(on));
    lumiere.textContent = on ? T("Éteindre le studio", "Apagar el estudio") : T("Allumer le studio", "Encender el estudio");
  });
  const plein = section.querySelector("[data-plein-ecran]");
  if (plein) plein.addEventListener("click", () => { if (document.fullscreenElement) document.exitFullscreen(); else section.requestFullscreen?.(); });

  function changerVue(n) { if (mode !== "360") return; vue = (n + images.length) % images.length; corps.firstChild.src = images[vue].src; reflet.firstChild.src = images[vue].src; section.querySelector("[data-credit]").textContent = `Rendu 3D de l'équipe · vue ${vue + 1}/${images.length}`; }
  function demarrerTour() { if (calme() || tour || mode !== "360") return; tour = setInterval(() => changerVue(vue + 1), 90); }
  function arreterTour() { clearInterval(tour); tour = null; }

  let glisse = null;
  scene.addEventListener("pointermove", e => {
    const rc = scene.getBoundingClientRect(), x = (e.clientX - rc.left) / rc.width - .5, y = (e.clientY - rc.top) / rc.height - .5;
    if (glisse !== null && mode === "360") { const pas = Math.round((e.clientX - glisse.x) / 10); changerVue(glisse.v - pas); return; }
    if (calme() || mode === "3d") return;
    section.style.setProperty("--ry", (x * 16).toFixed(2) + "deg");
    section.style.setProperty("--rx", (-y * 6).toFixed(2) + "deg");
    section.style.setProperty("--px", (x * -40).toFixed(1) + "px");
    section.style.setProperty("--lx", (50 + x * 30).toFixed(1) + "%");
  });
  scene.addEventListener("pointerleave", () => { ["--ry", "--rx", "--px"].forEach(v => section.style.setProperty(v, v === "--px" ? "0px" : "0deg")); section.style.setProperty("--lx", "50%"); glisse = null; });
  scene.addEventListener("pointerdown", e => { if (mode === "360" && devoile && !e.target.closest("a, button")) { arreterTour(); glisse = { x: e.clientX, v: vue }; scene.setPointerCapture(e.pointerId); } });
  scene.addEventListener("pointerup", () => { glisse = null; });
  section.addEventListener("keydown", e => {
    if (mode !== "360" || !devoile) return;
    if (e.key === "ArrowRight") { arreterTour(); changerVue(vue + 1); e.preventDefault(); }
    if (e.key === "ArrowLeft") { arreterTour(); changerVue(vue - 1); e.preventDefault(); }
  });

  function charger360(n) {
    if (n > RENDU.images360Max) { if (n === 1 && !monter3d()) chargerImage(); return; }
    const img = new Image();
    img.onload = () => {
      images.push(img);
      if (n === 1) { mode = "360"; dessiner(); scene.tabIndex = 0; scene.setAttribute("aria-label", "Rosalie en 360°, flèches gauche et droite pour tourner"); if (devoile) demarrerTour(); }
      if (n > 1) section.querySelector("[data-credit]").textContent = `Rendu 3D de l'équipe · vue ${vue + 1}/${images.length}`;
      charger360(n + 1);
    };
    img.onerror = () => { if (n === 1 && !monter3d()) chargerImage(); };
    img.src = RENDU.dossier360 + String(n).padStart(2, "0") + ".png";
  }
  function chargerImage() {
    const img = new Image();
    img.onload = () => { if (mode === "dessin") { mode = "image"; dessiner(); } };
    img.src = RENDU.image;
  }

  document.addEventListener("donnees-modifiees", () => {
    if (mode !== "3d") dessiner();
    if (!devoile && Donnees.lire().parametres.devoile) devoiler(true);
    if (devoile && !ouvert()) recouvrir();
  });

  dessiner();
  charger360(1);
  if (ouvert()) devoiler(false);
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(es => es.forEach(en => section.classList.toggle("en-vue", en.isIntersecting)), { threshold: .25 });
    io.observe(section);
  } else section.classList.add("en-vue");
}

document.addEventListener("DOMContentLoaded", () => document.querySelectorAll("[data-vitrine]").forEach(vitrineInit));
