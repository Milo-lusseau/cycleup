const POINTS = {
  fr: [
    { id: "ardoise", x: 515, y: 232, titre: "L'ardoise", texte: "La question du jour, écrite à la craie. Elle change à chaque étape : on y répond à bord avec un jeton ou en ligne.", lien: ["avis.html", "Répondre en ligne"] },
    { id: "qr", x: 548, y: 312, titre: "Le QR code", texte: "Il mène au site depuis le trottoir, même en passant à vélo. Pas d'application, pas de compte.", lien: ["index.html", "Où mène le QR code"] },
    { id: "urne", x: 101, y: 222, titre: "L'urne à jetons", texte: "Trois jetons : vert d'accord, jaune j'hésite, brique pas d'accord. Les mêmes que sur le site.", lien: ["avis.html", "Voter avec les jetons"] },
    { id: "fanion", x: 600, y: -40, titre: "Le fanion GPS", texte: "Une balise dans le fanion : la position de la Rosalie s'affiche en direct sur le site.", lien: ["ou-est-la-rosalie.html", "La suivre en direct"] },
  ],
  es: [
    { id: "flanc", x: 270, y: 270, titre: "Le flanc espagnol", texte: "Le projet relie Tarbes et Boltaña : un côté de la Rosalie parle français, l'autre espagnol.", lien: ["index.html", "Le projet Cycle'Up"] },
  ],
  arriere: [
    { id: "compteur", x: 404, y: 186, titre: "Le compteur kilométrique", texte: "1 avis = 1 km. Le même compteur que sur le site, mis à jour à chaque étape avec des chiffres magnétiques.", lien: ["avis.html", "Faire avancer le compteur"] },
    { id: "plaque", x: 404, y: 294, titre: "La plaque CYCL'UP · 2040", texte: "Un clin d'œil à l'atelier design fiction : à quoi ressemblera ce trajet en 2040 ?", lien: ["comprendre.html#2040", "Imaginer 2040"] },
  ],
  dessus: [
    { id: "toit", x: 390, y: 110, titre: "Le toit à carreaux", texte: "Jaune et blanc, à carreaux vichy : vu d'en haut ou de loin, on reconnaît la Rosalie de Cycle'Up. C'est aussi son marqueur sur la carte de la tournée.", lien: ["ou-est-la-rosalie.html", "Voir la tournée"] },
    { id: "sieges", x: 243, y: 160, titre: "4 places, 4 façons de participer", texte: "Je vote, je signale, je propose, je raconte : une place par façon de participer, deux sièges jaunes devant, deux sièges noirs derrière.", lien: ["index.html#titre-role", "Les 4 façons"] },
  ],
};

const R3D = { tube: "#7C1E14", tubeClair: "#A3301F", panneau: "#E7E3DB", joint: "#B9B4AA", texte: "#7F93A3", ardoise: "#1B1B1B", cadre: "#F39A2E", siege: "#EBD27A", siegeNoir: "#1F1F1F", rouge: "#F2C51C", blanc: "#F7F3EE", dessous: "#141414", fanion: "#E9CF2C", mat: "#D0201A", urne: "#5A4740", jetons: ["#2FA84F", "#E8B90F", "#D9261C"], pneu: "#1A1A1A", jante: "#BDBDBD", km: "#F7C928" };
const LOGO_CYCLEUP = `<path fill="#111" d="M 413.03 117.93 C 413.03 117.93 414.38 121.44 417.44 120.28 C 420.50 119.12 419.99 115.49 419.99 115.49 L 407.41 74.86 C 397.94 51.25 399.07 35.55 398.56 32.24 C 398.05 28.94 395.16 28.61 395.16 28.61 C 395.16 28.61 381.89 28.44 377.13 28.11 C 372.37 27.78 371.68 25.80 371.68 25.80 C 371.68 25.80 369.81 22.83 366.07 24.81 C 362.33 26.79 364.54 30.76 364.54 30.76 C 364.88 32.57 371.17 35.71 371.17 35.71 C 374.41 38.68 390.39 37.20 390.39 37.20 C 391.07 42.65 393.62 53.39 393.62 53.39 L 320.32 53.71 L 313.68 41 C 330.18 40.50 329.67 36.04 329.67 36.04 C 330.35 32.90 328.31 32.74 326.10 33.19 C 323.89 33.64 301.94 33.89 296.16 33.23 C 290.38 32.57 291.23 39.35 291.23 39.35 C 289.53 50.58 304.33 43.14 304.33 43.14 L 312.76 56.32 L 283.33 113.97 C 282.67 115.79 282.87 117.09 283.33 117.99 C 283.91 119.11 286.54 118.89 287.81 117.88 L 319.76 60.53 C 319.76 60.53 394.16 60.78 395.30 60.78 "/> <path fill="#3E443D" d="M 292.01 87.03 C 276.53 80.67 246.93 149.82 315.82 130.55 C 315.82 130.55 312.50 137.02 319.33 141.08 C 319.33 141.08 248.97 168.53 260.24 107.42 C 260.73 107.55 270.20 67.93 299.98 72.10 C 299.98 72.10 292.14 87.08 292.01 87.03 "/> <path fill="#3E443D" d="M 397.10 86.95 C 397.10 86.95 365.90 153.76 441.08 124.85 C 441.08 124.85 440.40 133.18 449.25 138.80 C 449.25 138.80 326.71 186.63 392.60 72.32 Z M 397.10 86.95 "/> <path fill="#111" d="M 444.67 65.98 C 444.67 65.98 462.57 116.08 455.76 146.22 C 455.76 146.22 481.96 139.96 500.67 143.02 C 500.67 143.02 495.26 136.51 496.96 130.05 C 496.96 130.05 478.76 129.23 472.10 131.45 C 472.10 131.45 466.31 69.67 457.47 63.20 C 457.47 63.20 450.39 67.92 444.67 65.98 "/> <path fill="#EAAA03" d="M 406.30 179.71 C 406.30 179.71 413.00 176.76 410.61 171.02 C 410.61 171.02 400.59 165.75 408.71 159.05 C 416.83 152.35 418.75 163.83 418.75 163.83 C 418.75 163.83 417.79 175 406.30 179.71 "/> <path fill="#99B3BE" d="M 429.32 163.51 L 443.26 163.51 L 443.26 210.80 C 443.26 210.80 446.67 224.83 461.98 224.78 C 477.28 224.74 476.60 209.77 476.60 209.77 L 476.61 163.51 L 489.19 163.51 L 489.19 209.77 C 489.19 209.77 490.89 235.97 462.32 236.99 C 433.74 238.01 429.32 214.54 429.32 211.14 Z M 429.32 163.51 "/> <path fill="#9AB4BE" d="M 503.88 163.70 L 503.88 236.96 L 518.17 236.96 L 518.17 200.33 C 518.17 200.33 550.91 204.57 550.91 182.42 C 550.91 160.26 521.00 163.70 521.00 163.70 Z M 503.88 163.70 "/> <path fill="#F3EDE0" d="M 519.38 177.07 L 519.38 188.91 C 519.38 188.91 537.16 190.82 538.38 182.99 C 539.59 175.16 519.38 177.07 519.38 177.07 "/> <path fill="#618367" d="M 319.33 71.24 L 322.39 65.69 L 327.88 65.69 L 347.76 86.59 L 380.37 64.82 L 389.17 64.82 L 389.17 68.96 C 389.17 68.96 357.32 91.57 356.56 96.92 C 355.79 102.28 353.67 139.91 362.08 146.67 C 362.08 146.67 355.20 144.63 347.67 146.67 C 347.67 146.67 341.89 115.55 342.40 102.70 C 342.85 91.41 319.33 71.24 319.33 71.24 "/>`;

function vichy(id) {
  return `<pattern id="${id}" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="${R3D.blanc}"/><rect width="6" height="12" fill="${R3D.rouge}" opacity=".55"/><rect width="12" height="6" fill="${R3D.rouge}" opacity=".55"/></pattern>`;
}
function qr(x, y, t) {
  let s = `<rect x="${x}" y="${y}" width="${t}" height="${t}" fill="#F3EDE0" stroke="#17201B" stroke-width="1.5"/>`;
  const c = t / 9;
  const motif = [1,1,1,0,1,0,1,1,1, 1,0,1,0,0,1,1,0,1, 1,1,1,0,1,0,1,1,1, 0,0,0,1,0,1,0,0,0, 1,0,1,1,1,0,1,1,0, 0,1,0,0,1,1,0,1,0, 1,1,1,0,0,1,1,0,1, 1,0,1,0,1,0,0,1,1, 1,1,1,0,1,1,0,1,0];
  motif.forEach((v, i) => { if (v) s += `<rect x="${x + (i % 9) * c}" y="${y + Math.floor(i / 9) * c}" width="${c}" height="${c}" fill="#17201B"/>`; });
  return s;
}
function roue(cx, cy, r) {
  let rayons = "";
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; rayons += `M${cx} ${cy}l${(Math.cos(a) * (r - 9)).toFixed(1)} ${(Math.sin(a) * (r - 9)).toFixed(1)}`; }
  return `<g class="roue"><circle cx="${cx}" cy="${cy}" r="${r - 4}" fill="none" stroke="${R3D.pneu}" stroke-width="8"/><circle cx="${cx}" cy="${cy}" r="${r - 9}" fill="rgba(243,237,224,.35)" stroke="${R3D.jante}" stroke-width="3"/><path d="${rayons}" stroke="${R3D.jante}" stroke-width="1.4"/><circle cx="${cx}" cy="${cy}" r="8" fill="${R3D.tube}" stroke="#17201B" stroke-width="2"/></g>`;
}
function siege(x, base, couleur) {
  return `<g stroke="#17201B" stroke-width="2.5" stroke-linejoin="round"><path d="M${x - 26} ${base} h48 l4 -10 h-48z" fill="${couleur}"/><path d="M${x + 18} ${base - 8} l16 -86 l12 2 l-14 86z" fill="${couleur}"/><path d="M${x + 34} ${base - 94} l6 -10" stroke="${R3D.tube}" stroke-width="4"/></g>`;
}
function texteAjuste(t, max) { return t.length > max ? t.slice(0, max - 1) + "…" : t; }

function rosalieSVG(cle, vue, question) {
  const police = 'font-family="Anton, Arial Narrow, sans-serif"';
  const sec = 'font-family="Atkinson Hyperlegible, Arial"';
  const mono = 'font-family="Space Mono, monospace" font-weight="700"';
  const id = "vichy-" + vue;
  if (vue === "fr" || vue === "es") {
    const es = vue === "es", X = x => es ? 640 - x : x;
    const miroir = es ? 'transform="translate(640 0) scale(-1 1)"' : "";
    const q = texteAjuste(question, 46), coupe = q.length > 23 ? Math.max(q.lastIndexOf(" ", 23), 12) : q.length;
    const l1 = q.slice(0, coupe).trim(), l2 = q.slice(coupe).trim();
    return `<svg viewBox="0 -60 640 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="La Rosalie habillée, vue de côté ${es ? "espagnol" : "français"}">
      <defs>${vichy(id)}</defs>
      <ellipse cx="320" cy="352" rx="300" ry="9" fill="#17201B" opacity=".18"/>
      <g ${miroir}>
        <line x1="565" y1="52" x2="565" y2="-32" stroke="${R3D.mat}" stroke-width="4"/>
        <path d="M565 -32 L613 -16 L565 0z" fill="${R3D.fanion}" stroke="#17201B" stroke-width="2" stroke-linejoin="round"/>
        ${roue(497, 304, 50)}
        <g stroke="${R3D.tube}" stroke-width="6" stroke-linecap="round" fill="none">
          <line x1="570" y1="46" x2="570" y2="326"/><line x1="548" y1="46" x2="548" y2="250"/><line x1="292" y1="46" x2="292" y2="250"/>
          <path d="M222 48 C160 54 128 130 132 246"/><path d="M262 50 C206 62 178 136 180 244" stroke-width="4"/>
        </g>
        ${siege(462, 248, R3D.siege)}${siege(318, 248, R3D.siege)}
        <g fill="${R3D.siegeNoir}" stroke="#17201B" stroke-width="2"><rect x="516" y="214" width="26" height="34" rx="5"/><rect x="530" y="180" width="18" height="40" rx="5"/></g>
        <path d="M268 250 H572 V328 H268z" fill="${R3D.panneau}" stroke="${R3D.tube}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M368 252 V326 M470 252 V326" stroke="${R3D.joint}" stroke-width="1.5"/>
        <path d="M120 326 H580" stroke="${R3D.tube}" stroke-width="9" stroke-linecap="round"/>
        <rect x="135" y="186" width="118" height="56" rx="3" fill="${R3D.panneau}" stroke="${R3D.tube}" stroke-width="4"/>
        <rect x="468" y="250" width="94" height="46" rx="2" fill="${R3D.ardoise}" stroke="${R3D.cadre}" stroke-width="4"/>
        ${qr(510, 299, 24)}
        <rect x="572" y="196" width="9" height="34" fill="${R3D.dessous}"/>
        <rect x="571" y="86" width="9" height="12" rx="2" fill="${R3D.cadre}" stroke="#17201B" stroke-width="1.2"/><rect x="571" y="100" width="9" height="9" rx="2" fill="${R3D.mat}" stroke="#17201B" stroke-width="1.2"/>
        <g stroke="#17201B" stroke-width="2"><circle cx="82" cy="302" r="16" fill="${R3D.tube}"/><circle cx="82" cy="302" r="6" fill="${R3D.dessous}"/><path d="M82 302 L64 326" stroke="${R3D.dessous}" stroke-width="5"/><rect x="50" y="324" width="24" height="6" rx="2" fill="${R3D.dessous}"/><path d="M98 300 H134" stroke="${R3D.tube}" stroke-width="6"/></g>
        <rect x="84" y="241" width="34" height="26" rx="2" fill="${R3D.urne}" stroke="#17201B" stroke-width="2"/><rect x="92" y="244" width="18" height="3" rx="1.5" fill="#17201B"/>
        ${R3D.jetons.map((c, i) => `<circle cx="${80}" cy="${249 + i * 8}" r="3.6" fill="${c}" stroke="#17201B" stroke-width="1"/>`).join("")}
        <path d="M118 266 C130 268 132 284 132 296" stroke="${R3D.tube}" stroke-width="5" fill="none"/>
        ${roue(190, 304, 50)}
        <path d="M207 38 H587 V46 H207z" fill="url(#${id})" stroke="#17201B" stroke-width="1.5"/>
        <path d="M209 47 H585" stroke="${R3D.dessous}" stroke-width="3"/>
      </g>
      <g transform="translate(${X(194) - 30} 191) scale(.19)"><g transform="translate(-240 -15)">${LOGO_CYCLEUP}</g></g>
      <text x="${X(368)}" y="286" text-anchor="middle" ${police} font-size="27" fill="#1F4D3A">${es ? "¡SUBA A BORDO!" : "MONTEZ À BORD !"}</text>
      <text x="${X(368)}" y="302" text-anchor="middle" ${sec} font-weight="700" font-size="10.5" fill="#C8462B">${es ? "Cada opinión hace avanzar la Rosalie" : "Chaque avis fait avancer la Rosalie"}</text>
      <text x="${X(368)}" y="316" text-anchor="middle" ${mono} font-size="7.5" fill="#17201B">${es ? "cycleup.fr/es · 1 opinión = 1 km" : "cycleup.fr · 1 avis = 1 km"}</text>
      <text x="${X(515)}" y="263" text-anchor="middle" ${mono} font-size="7" fill="${R3D.cadre}">${es ? "LA PREGUNTA DEL DÍA" : "LA QUESTION DU JOUR"}</text>
      <text x="${X(515)}" y="276" text-anchor="middle" ${police} font-size="9.5" fill="#F3EDE0" ${l1.length > 17 ? 'textLength="82" lengthAdjust="spacingAndGlyphs"' : ""}>${Outils.echapper(l1).toUpperCase()}</text>
      ${l2 ? `<text x="${X(515)}" y="288" text-anchor="middle" ${police} font-size="9.5" fill="#F3EDE0" ${l2.length > 17 ? 'textLength="82" lengthAdjust="spacingAndGlyphs"' : ""}>${Outils.echapper(l2).toUpperCase()}</text>` : ""}
    </svg>`;
  }
  if (vue === "arriere") {
    return `<svg viewBox="0 -60 640 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="La Rosalie vue de l'arrière, compteur et plaque">
      <defs>${vichy(id)}</defs>
      <ellipse cx="320" cy="352" rx="210" ry="9" fill="#17201B" opacity=".18"/>
      <line x1="428" y1="52" x2="428" y2="-32" stroke="${R3D.mat}" stroke-width="4"/><path d="M428 -32 L452 -18 L428 -4z" fill="${R3D.fanion}" stroke="#17201B" stroke-width="2" stroke-linejoin="round"/>
      <g fill="${R3D.pneu}"><ellipse cx="200" cy="304" rx="9" ry="50"/><ellipse cx="440" cy="304" rx="9" ry="50"/><ellipse cx="320" cy="304" rx="7" ry="48"/></g>
      <g stroke="${R3D.tube}" stroke-width="7" stroke-linecap="round"><line x1="208" y1="46" x2="208" y2="326"/><line x1="432" y1="46" x2="432" y2="326"/><line x1="208" y1="250" x2="432" y2="250"/></g>
      <path d="M262 246 h116 l6 -96 h-128z" fill="${R3D.siege}" stroke="#17201B" stroke-width="2.5"/>
      <g fill="${R3D.siegeNoir}" stroke="#17201B" stroke-width="2"><rect x="268" y="200" width="48" height="46" rx="6"/><rect x="324" y="200" width="48" height="46" rx="6"/></g>
      <rect x="262" y="196" width="116" height="34" rx="4" fill="#2A211E" stroke="#17201B" stroke-width="2"/>
      <rect x="270" y="201" width="100" height="24" rx="2" fill="${R3D.dessous}"/>
      <text x="320" y="221" text-anchor="middle" ${mono} font-size="16" fill="${R3D.km}" textLength="92" lengthAdjust="spacingAndGlyphs" data-km-svg="1">${Outils.km(Donnees.lire().km)} KM</text>
      <path d="M280 250 H360 V326 H280z" fill="${R3D.panneau}" stroke="${R3D.tube}" stroke-width="4"/>
      <rect x="262" y="279" width="116" height="30" rx="2" fill="${R3D.dessous}" stroke="${R3D.cadre}" stroke-width="2"/>
      <text x="306" y="302" text-anchor="middle" ${police} font-size="21" fill="${R3D.km}">CYCL'UP</text><rect x="340" y="285" width="32" height="18" fill="#C8462B"/><text x="356" y="298" text-anchor="middle" ${mono} font-size="10" fill="#F3EDE0">2040</text>
      <path d="M196 326 H444" stroke="${R3D.tube}" stroke-width="9" stroke-linecap="round"/>
      <g stroke="#17201B" stroke-width="1.2"><rect x="196" y="86" width="9" height="12" rx="2" fill="${R3D.cadre}"/><rect x="196" y="100" width="9" height="9" rx="2" fill="${R3D.mat}"/><rect x="435" y="86" width="9" height="12" rx="2" fill="${R3D.cadre}"/><rect x="435" y="100" width="9" height="9" rx="2" fill="${R3D.mat}"/></g>
      <path d="M192 38 H448 V46 H192z" fill="url(#${id})" stroke="#17201B" stroke-width="1.5"/><path d="M194 47 H446" stroke="${R3D.dessous}" stroke-width="3"/>
    </svg>`;
  }
  return `<svg viewBox="0 -60 640 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="La Rosalie vue de dessus, toit à carreaux">
    <defs>${vichy(id)}</defs>
    <ellipse cx="320" cy="168" rx="300" ry="130" fill="#17201B" opacity=".1"/>
    <g fill="${R3D.pneu}"><rect x="414" y="44" width="56" height="12" rx="6"/><rect x="414" y="264" width="56" height="12" rx="6"/><rect x="138" y="154" width="66" height="12" rx="6"/></g>
    <path d="M474 70 C520 74 548 110 552 160 C548 210 520 246 474 250" fill="none" stroke="${R3D.tube}" stroke-width="7"/>
    <rect x="515" y="143" width="33" height="34" rx="3" fill="${R3D.urne}" stroke="#17201B" stroke-width="2"/>
    ${R3D.jetons.map((c, i) => `<circle cx="555" cy="${150 + i * 10}" r="4" fill="${c}" stroke="#17201B" stroke-width="1"/>`).join("")}
    <g fill="${R3D.dessous}"><rect x="562" y="130" width="10" height="20" rx="2"/><rect x="580" y="170" width="10" height="20" rx="2"/></g>
    <path d="M567 140 L585 180" stroke="${R3D.tube}" stroke-width="6"/>
    <g stroke="#17201B" stroke-width="2"><rect x="95" y="122" width="34" height="32" rx="5" fill="${R3D.siegeNoir}"/><rect x="95" y="166" width="34" height="32" rx="5" fill="${R3D.siegeNoir}"/><rect x="150" y="136" width="40" height="48" rx="6" fill="${R3D.siege}"/><rect x="296" y="136" width="40" height="48" rx="6" fill="${R3D.siege}"/></g>
    <rect x="99" y="55" width="375" height="210" fill="url(#${id})" stroke="#17201B" stroke-width="3" opacity=".86"/>
    <line x1="65" y1="256" x2="18" y2="256" stroke="${R3D.mat}" stroke-width="3"/>
    <path d="M65 256 L17 242 L17 270z" fill="${R3D.fanion}" stroke="#17201B" stroke-width="2" stroke-linejoin="round"/>
    <circle cx="65" cy="256" r="6" fill="${R3D.mat}" stroke="#17201B" stroke-width="2"/>
    <text x="320" y="320" text-anchor="middle" ${mono} font-size="14" fill="#17201B">VUE DE DESSUS · AVANT →</text>
  </svg>`;
}

function rosalieInit() {
  const scene = document.querySelector("[data-scene]"), cadre = scene.querySelector(".scene__rosalie");
  const fiche = document.querySelector("[data-fiche]"), inspection = document.querySelector("[data-inspection]");
  const espagnol = Donnees.lire().parametres.espagnol !== false;
  const vues = espagnol ? ["fr", "arriere", "es", "dessus"] : ["fr", "arriere", "dessus"];
  const nomsVues = { fr: "Côté français", es: "Côté espagnol", arriere: "Arrière", dessus: "Dessus", rendu: "Rendu 3D" };
  const tous = vues.flatMap(v => POINTS[v].map(p => ({ ...p, vue: v })));
  let vue = "fr", pointOuvert = null, rendu = false;
  const question = () => (Donnees.questionActive() || { texte: "Venez nous voir !" }).texte;
  const trouves = () => Perso.lire("decouvertes", []).filter(id => tous.some(p => p.id === id));

  function carnet() {
    const t = trouves();
    document.querySelector("[data-inspection-texte]").textContent = t.length === tous.length ? "Inspection complète : vous connaissez la Rosalie par cœur !" : `${t.length} élément${t.length > 1 ? "s" : ""} découvert${t.length > 1 ? "s" : ""} sur ${tous.length}`;
    document.querySelector("[data-inspection-jauge]").style.width = Math.round(t.length / tous.length * 100) + "%";
    inspection.innerHTML = vues.map(v => `<li><p class="inspection__vue">${nomsVues[v]}</p><ul>${POINTS[v].map((p, i) => {
      const ok = t.includes(p.id);
      return `<li><button type="button" class="inspection__ligne ${ok ? "est-trouve" : ""}" data-aller="${v}" data-ouvrir="${p.id}"><span class="inspection__num">${ok ? "✓" : i + 1}</span><span>${ok ? p.titre : "À découvrir"}</span></button></li>`;
    }).join("")}</ul></li>`).join("");
  }
  function decouvrir(id) {
    const t = Perso.lire("decouvertes", []);
    if (t.includes(id)) return;
    t.push(id); Perso.ecrire("decouvertes", t);
    const n = trouves().length;
    if (n === 5) Perso.tamponner("habillage");
    if (n === tous.length) Outils.annoncer("Inspection complète ! Vous avez fait tout le tour de la Rosalie.");
    carnet();
  }

  function dessiner() {
    if (vue === "rendu") {
      cadre.innerHTML = `<div class="scene__rendu"><img src="img/rosalie-habillee.png" alt="Rendu 3D de la Rosalie habillée par l'équipe"></div>`;
    } else {
      cadre.innerHTML = rosalieSVG("tournee", vue, question());
      const svg = cadre.querySelector("svg"), t = trouves();
      POINTS[vue].forEach((p, i) => {
        const ouvert = pointOuvert === p.id, vu = t.includes(p.id);
        svg.insertAdjacentHTML("beforeend", `<g class="point-chaud ${vu ? "" : "point-chaud--neuf"}" tabindex="0" role="button" data-point="${p.id}" aria-label="${i + 1}. ${p.titre}" aria-expanded="${ouvert}">
          <circle cx="${p.x}" cy="${p.y}" r="17" fill="${ouvert ? "#17201B" : vu ? "#F3EDE0" : "#F2B705"}" stroke="${ouvert ? "#F2B705" : "#17201B"}" stroke-width="4"/>
          <text x="${p.x}" y="${p.y + 6}" text-anchor="middle" font-family="Space Mono, monospace" font-weight="700" font-size="17" fill="${ouvert ? "#F2B705" : "#17201B"}" pointer-events="none">${i + 1}</text></g>`);
      });
    }
    document.querySelectorAll("[data-vue]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.vue === vue)));
    document.querySelector("[data-description]").textContent = nomsVues[vue];
    const p = (POINTS[vue] || []).find(x => x.id === pointOuvert);
    fiche.hidden = !p;
    if (p) fiche.innerHTML = `<p class="petit" style="color:var(--brique)">ÉLÉMENT ${POINTS[vue].indexOf(p) + 1} · ${nomsVues[vue].toUpperCase()}</p><h3>${p.titre}</h3><p>${p.texte}</p><a href="${p.lien[0]}">${p.lien[1]} →</a><p style="margin-top:10px"><button type="button" class="lien-bouton" data-fermer>Fermer</button></p>`;
    document.dispatchEvent(new CustomEvent("garage-dessine", { detail: { vue, svg: cadre.querySelector("svg") } }));
  }
  function ouvrir(id) { pointOuvert = id; decouvrir(id); dessiner(); fiche.focus(); }

  function changerVue(v, puis) {
    if (v === vue) { if (puis) puis(); return; }
    pointOuvert = null;
    const anim = !document.documentElement.classList.contains("sans-animation") && !document.documentElement.classList.contains("simplifie") && !matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!anim) { vue = v; dessiner(); if (puis) puis(); return; }
    cadre.classList.add("tourne");
    setTimeout(() => { vue = v; dessiner(); cadre.classList.remove("tourne"); if (puis) puis(); }, 350);
  }

  window.Garage = { vue: () => vue, aller: changerVue, fermerFiche() { pointOuvert = null; fiche.hidden = true; } };
  document.querySelectorAll("[data-vue]").forEach(b => b.addEventListener("click", () => changerVue(b.dataset.vue)));
  if (!espagnol) document.querySelector('[data-vue="es"]').hidden = true;
  scene.addEventListener("keydown", e => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      const liste = rendu ? [...vues, "rendu"] : vues, i = liste.indexOf(vue);
      changerVue(liste[(i + (e.key === "ArrowRight" ? 1 : liste.length - 1)) % liste.length]);
      e.preventDefault();
    }
  });
  let depart = null;
  scene.addEventListener("pointerdown", e => { if (!e.target.closest(".point-chaud, button, a")) depart = e.clientX; });
  scene.addEventListener("pointerup", e => {
    if (depart === null) return;
    const dx = e.clientX - depart; depart = null;
    if (Math.abs(dx) > 50) { const i = Math.max(0, vues.indexOf(vue)); changerVue(vues[(i + (dx < 0 ? 1 : vues.length - 1)) % vues.length]); }
  });
  cadre.addEventListener("click", e => { const p = e.target.closest("[data-point]"); if (p) { if (pointOuvert === p.dataset.point) { pointOuvert = null; dessiner(); } else ouvrir(p.dataset.point); } });
  cadre.addEventListener("keydown", e => { const p = e.target.closest("[data-point]"); if (p && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); ouvrir(p.dataset.point); } });
  fiche.addEventListener("click", e => { if (e.target.closest("[data-fermer]")) { pointOuvert = null; dessiner(); } });
  inspection.addEventListener("click", e => {
    const b = e.target.closest("[data-aller]"); if (!b) return;
    const deja = trouves().includes(b.dataset.ouvrir);
    changerVue(b.dataset.aller, () => { if (deja) ouvrir(b.dataset.ouvrir); else Outils.annoncer(`Cherchez le rond jaune sur la vue « ${nomsVues[b.dataset.aller]} ».`); });
    scene.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });

  document.querySelector("[data-carte-postale]").addEventListener("click", () => {
    const img = new Image(), n = trouves().length;
    img.onload = () => {
      const c = document.createElement("canvas"); c.width = 1200; c.height = 800;
      const x = c.getContext("2d");
      x.fillStyle = "#F3EDE0"; x.fillRect(0, 0, 1200, 800);
      x.fillStyle = "#1F4D3A"; x.fillRect(0, 640, 1200, 160);
      x.drawImage(img, 200, 90, 800, 525);
      x.fillStyle = "#1F4D3A"; x.font = "64px Anton, Arial Narrow, sans-serif"; x.fillText("J'AI FAIT LE TOUR DE LA ROSALIE", 60, 90);
      x.fillStyle = "#F2B705"; x.font = "bold 30px Space Mono, monospace"; x.fillText(`${n} ÉLÉMENT${n > 1 ? "S" : ""} DÉCOUVERT${n > 1 ? "S" : ""} SUR ${tous.length}`, 60, 700);
      x.fillStyle = "#F3EDE0"; x.font = "bold 26px Atkinson Hyperlegible, Arial"; x.fillText("cycleup.fr · Chaque avis fait avancer la Rosalie", 60, 750);
      c.toBlob(b => Outils.telecharger("carte-postale-rosalie.png", b));
      Outils.annoncer("Votre carte postale est téléchargée.");
    };
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(rosalieSVG("tournee", vue === "rendu" ? "fr" : vue, question()));
  });

  const test = new Image();
  test.onload = () => { rendu = true; document.querySelector("[data-vue-rendu]").hidden = false; };
  test.src = "img/rosalie-habillee.png";

  dessiner(); carnet();
}
document.addEventListener("DOMContentLoaded", () => { if (document.querySelector("[data-scene]")) rosalieInit(); });
