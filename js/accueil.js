const ETAPES_ROUTE = [["Tarbes", 0], ["Soues", 3], ["Séméac", 5], ["Montgaillard", 12], ["Pouzac", 18], ["Bagnères-de-Bigorre", 22]];
const PAS_COMMUNE = 1300;
const REPLIQUES = LANGUE === "es"
  ? ["¡Ring ring!", "¡Rumbo a Bagnères!", "1 opinión = 1 km", "¡Suba, queda una plaza!", "Después de Pouzac, ¡cuesta arriba!", "¡Gracias por el pedaleo!"]
  : ["Dring dring !", "En route pour Bagnères !", "1 avis = 1 km", "Montez, il reste une place !", "Ça grimpe après Pouzac…", "Merci pour le coup de pédale !"];

function tuileLoin() {
  const pics = [[260, 80, 1], [430, 60, 1.1], [790, 70, 1], [960, 60, 1], [1050, 20, 1.5], [1300, 60, 1.1]];
  const neige = pics.map(([x, y, k]) => `<polygon class="sr-neige" points="${x},${y} ${x - 30 * k},${y + 32 * k} ${x - 12 * k},${y + 24 * k} ${x - 2 * k},${y + 38 * k} ${x + 12 * k},${y + 22 * k} ${x + 30 * k},${y + 34 * k}"/>`).join("");
  return `<svg viewBox="0 -40 1600 340" width="1600" height="340" preserveAspectRatio="none">
    <polygon class="sr-m1" points="0,300 0,170 90,120 170,150 260,80 340,130 430,60 520,125 610,90 700,140 790,70 880,120 960,60 1050,20 1130,75 1210,110 1300,60 1390,120 1480,90 1600,170 1600,300"/>
    ${neige}
    <g class="sr-observatoire"><rect x="1038" y="11" width="26" height="10" rx="2"/><circle cx="1045" cy="11" r="7"/><line x1="1059" y1="12" x2="1059" y2="-22" stroke-width="2.5"/><circle class="sr-balise" cx="1059" cy="-24" r="3"/></g>
  </svg>`;
}
function tuileMilieu() {
  return `<svg viewBox="0 0 1600 300" width="1600" height="300" preserveAspectRatio="none">
    <polygon class="sr-m2" points="0,300 0,200 120,150 240,190 380,130 520,185 660,140 800,195 940,150 1080,190 1220,135 1360,185 1480,150 1600,200 1600,300"/>
    <g class="sr-m2-ombre"><polygon points="380,130 440,200 520,185"/><polygon points="660,140 720,205 800,195"/><polygon points="1220,135 1290,200 1360,185"/><polygon points="120,150 170,200 240,190"/></g>
  </svg>`;
}
function sapin(x, y, k) { return `<g transform="translate(${x} ${y}) scale(${k})"><rect x="-3" y="-6" width="6" height="12" class="sr-tronc"/><polygon points="0,-58 -17,-22 -8,-24 -21,-4 21,-4 8,-24 17,-22" class="sr-sapin"/></g>`; }
function pin(x, k) {
  return `<g transform="translate(${x} 200) scale(${k})"><rect x="-5" y="-22" width="10" height="24" class="sr-tronc"/>
    <polygon class="sr-pin" points="0,-150 -26,-104 -14,-106 -38,-64 -20,-67 -48,-18 48,-18 20,-67 38,-64 14,-106 26,-104"/>
    <path class="sr-pin-ombre" d="M0 -150 L26 -104 L14 -106 L38 -64 L20 -67 L48 -18 L10 -18 Z"/></g>`;
}
function rosalieAccueil() {
  const roue = (cx, cy) => {
    let r = "";
    for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5; r += `M${cx} ${cy}l${(Math.cos(a) * 21).toFixed(1)} ${(Math.sin(a) * 21).toFixed(1)}`; }
    return `<g class="roue"><circle cx="${cx}" cy="${cy}" r="26" fill="none" stroke="#1A1A1A" stroke-width="6"/><circle cx="${cx}" cy="${cy}" r="21" fill="rgba(243,237,224,.4)" stroke="#BDBDBD" stroke-width="2"/><path d="${r}" stroke="#BDBDBD" stroke-width="1.2"/><circle cx="${cx}" cy="${cy}" r="5" fill="#7C1E14" stroke="#17201B" stroke-width="1.5"/></g>`;
  };
  const siege = x => `<g stroke="#17201B" stroke-width="2" stroke-linejoin="round"><path d="M${x - 14} 104 h26 l2 -6 h-26z" fill="#EBD27A"/><path d="M${x + 10} 99 l9 -46 l7 1 l-8 46z" fill="#EBD27A"/></g>`;
  return `<svg viewBox="0 -46 300 226" xmlns="http://www.w3.org/2000/svg">
    <defs><pattern id="vichy-accueil" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="#F7F3EE"/><rect width="4" height="8" fill="#F2C51C" opacity=".55"/><rect width="8" height="4" fill="#F2C51C" opacity=".55"/></pattern></defs>
    <g transform="translate(300 0) scale(-1 1)">
    <ellipse cx="150" cy="176" rx="130" ry="5" fill="#17201B" opacity=".22"/>
    <line x1="262" y1="22" x2="262" y2="-32" stroke="#D0201A" stroke-width="3"/>
    <path d="M262 -32 l28 9 l-28 9z" fill="#E9CF2C" stroke="#17201B" stroke-width="2" stroke-linejoin="round"/>
    ${roue(232, 146)}
    <g stroke="#7C1E14" stroke-width="4.5" stroke-linecap="round" fill="none"><line x1="264" y1="18" x2="264" y2="166"/><line x1="252" y1="18" x2="252" y2="104"/><line x1="122" y1="18" x2="122" y2="104"/><path d="M86 19 C52 22 36 62 38 102"/><path d="M106 20 C76 26 62 64 64 102" stroke-width="3"/></g>
    ${siege(220)}${siege(138)}
    <g fill="#1F1F1F" stroke="#17201B" stroke-width="1.5"><rect x="238" y="86" width="13" height="18" rx="3"/><rect x="245" y="66" width="9" height="24" rx="3"/></g>
    <path d="M110 104 H266 V166 H110z" fill="#E7E3DB" stroke="#7C1E14" stroke-width="3.5" stroke-linejoin="round"/>
    <rect x="44" y="64" width="62" height="32" rx="2" fill="#E7E3DB" stroke="#7C1E14" stroke-width="3"/>
    <rect x="22" y="94" width="20" height="14" rx="2" fill="#5A4740" stroke="#17201B" stroke-width="1.5"/>
    <g stroke="#17201B" stroke-width="1"><circle cx="18" cy="96" r="2.8" fill="#2FA84F"/><circle cx="18" cy="102" r="2.8" fill="#E8B90F"/><circle cx="18" cy="108" r="2.8" fill="#D9261C"/></g>
    <path d="M40 165 H270" stroke="#7C1E14" stroke-width="6" stroke-linecap="round"/>
    ${roue(80, 146)}
    <path d="M78 11 H272 V18 H78z" fill="url(#vichy-accueil)" stroke="#17201B" stroke-width="1.5"/>
    <path d="M80 19 H270" stroke="#141414" stroke-width="2.5"/>
    </g>
    <text x="122" y="138" text-anchor="middle" font-family="Anton, Arial Narrow, sans-serif" font-size="18" fill="#1F4D3A">${T("MONTEZ À BORD !", "¡SUBA A BORDO!")}</text><text x="122" y="152" text-anchor="middle" font-family="Atkinson Hyperlegible, Arial" font-weight="700" font-size="7.5" fill="#C8462B">${T("Chaque avis fait avancer la Rosalie", "Cada opinión hace avanzar la Rosalie")}</text>
    <text x="225" y="85" text-anchor="middle" font-family="Anton, Arial Narrow, sans-serif" font-size="13" fill="#3E4A44">CYCL<tspan fill="#9AB4BE">'UP</tspan></text>
  </svg>`;
}
function tuileCollines() {
  const arbres = [[60, 96, 1], [100, 92, .8], [210, 84, 1.1], [520, 82, .9], [560, 78, 1.2], [610, 76, .8], [760, 62, 1], [1180, 100, 1.1], [1230, 98, .8], [1420, 76, 1], [1470, 74, 1.3], [1540, 82, .9]].map(a => sapin(...a)).join("");
  return `<svg viewBox="0 0 1600 170" width="1600" height="170" preserveAspectRatio="none">
    <path class="sr-colline" d="M0 170 V96 C150 56 300 116 450 86 S750 46 900 91 S1200 116 1350 76 S1520 76 1600 96 V170Z"/>
    ${arbres}
    <g class="sr-village" transform="translate(930 92)">
      <rect x="0" y="-26" width="34" height="26"/><polygon points="-4,-26 17,-44 38,-26"/>
      <rect x="40" y="-20" width="30" height="20"/><polygon points="36,-20 55,-34 74,-20"/>
      <rect x="84" y="-48" width="20" height="48"/><polygon points="80,-48 94,-84 108,-48"/><rect x="104" y="-24" width="40" height="24"/><polygon points="100,-24 124,-40 148,-24"/>
      <rect x="156" y="-18" width="28" height="18"/><polygon points="152,-18 170,-30 188,-18"/>
      <g class="sr-fenetre"><rect x="8" y="-18" width="7" height="8"/><rect x="21" y="-18" width="7" height="8"/><rect x="50" y="-14" width="7" height="7"/><rect x="90" y="-40" width="8" height="10"/><rect x="114" y="-17" width="7" height="8"/><rect x="128" y="-17" width="7" height="8"/><rect x="166" y="-12" width="7" height="6"/></g>
    </g>
    <g class="sr-village" transform="translate(300 100)">
      <rect x="0" y="-22" width="46" height="22"/><polygon points="-4,-22 23,-40 50,-22"/><rect x="56" y="-14" width="22" height="14"/><polygon points="52,-14 67,-24 82,-14"/>
      <g class="sr-fenetre"><rect x="8" y="-15" width="8" height="8"/><rect x="28" y="-15" width="8" height="8"/></g>
    </g>
  </svg>`;
}
function tuileBord() {
  let s = "";
  const largeur = PAS_COMMUNE * ETAPES_ROUTE.length;
  ETAPES_ROUTE.forEach(([nom, km], i) => {
    const x = i * PAS_COMMUNE + 500, court = nom.replace("-de-Bigorre", "");
    const l = Math.max(120, court.length * 17 + 36);
    s += `<g transform="translate(${x} 0)">
      <rect x="${-l / 2 + 14}" y="118" width="7" height="82" class="sr-poteau"/><rect x="${l / 2 - 21}" y="118" width="7" height="82" class="sr-poteau"/>
      <rect x="${-l / 2}" y="72" width="${l}" height="50" rx="6" fill="#F3EDE0" stroke="#C8462B" stroke-width="6"/>
      <text x="0" y="107" text-anchor="middle" font-family="Anton, Arial Narrow, sans-serif" font-size="27" fill="#17201B">${court.toUpperCase()}</text>
    </g>
    <g transform="translate(${x + 190} 0)">
      <path d="M-17 200 V160 a17 17 0 0 1 34 0 V200Z" fill="#F3EDE0" stroke="#17201B" stroke-width="3"/><path d="M-17 164 V160 a17 17 0 0 1 34 0 V164Z" fill="#C8462B" stroke="#17201B" stroke-width="3"/>
      <text x="0" y="184" text-anchor="middle" font-family="Space Mono, monospace" font-weight="700" font-size="11" fill="#17201B">km ${km}</text>
    </g>`;
    [x + 430, x + 860].forEach((lx, n) => {
      s += `<g transform="translate(${lx} 0)" class="sr-lampadaire"><rect x="-3" y="40" width="6" height="160" class="sr-poteau"/><path d="M0 44 q0 -14 26 -14" fill="none" class="sr-poteau-trait" stroke-width="6"/><rect x="20" y="26" width="24" height="9" rx="4" class="sr-lampe"/><polygon class="sr-halo" points="22,35 42,35 86,200 -22,200"/></g>`;
      if (n === 0 && i % 2 === 0) s += `<g transform="translate(${lx + 170} 0)"><rect x="-4" y="110" width="8" height="90" class="sr-poteau"/><rect x="76" y="110" width="8" height="90" class="sr-poteau"/><rect x="-14" y="98" width="108" height="14" rx="4" fill="#C8462B" stroke="#17201B" stroke-width="3"/><rect x="2" y="120" width="76" height="26" rx="3" fill="#F2B705" stroke="#17201B" stroke-width="3"/><text x="40" y="138" text-anchor="middle" font-family="Space Mono, monospace" font-weight="700" font-size="10" fill="#17201B">${T("ARRÊT ROSALIE", "PARADA ROSALIE")}</text><rect x="6" y="172" width="68" height="8" rx="3" class="sr-poteau"/></g>`;
      else s += pin(lx + 200, 1.15) + pin(lx + 262, .8);
    });
  });
  return `<svg viewBox="0 0 ${largeur} 200" width="${largeur}" height="200">${s}</svg>`;
}
function fleur(type, x, y, k, r) {
  const t = `transform="translate(${x} ${y}) rotate(${r}) scale(${k})"`;
  if (type === "coquelicot") return `<g ${t} class="sr-fleur"><g transform="translate(0 -11)">
    <circle cx="-5" cy="-3" r="7.5" fill="#C8462B" stroke="#17201B" stroke-width="1.6"/><circle cx="5" cy="-3" r="7.5" fill="#C8462B" stroke="#17201B" stroke-width="1.6"/>
    <circle cx="-4" cy="4" r="7" fill="#D9573B" stroke="#17201B" stroke-width="1.6"/><circle cx="4" cy="4" r="7" fill="#D9573B" stroke="#17201B" stroke-width="1.6"/>
    <path d="M-7 -6 q3 -3 6 -1 M7 -6 q-3 -3 -6 -1" fill="none" stroke="#F3A08A" stroke-width="1.3" stroke-linecap="round"/>
    <circle r="3.6" fill="#17201B"/><circle r="1.4" fill="#5E8A72"/>
    <g stroke="#17201B" stroke-width="1.1" stroke-linecap="round"><path d="M0 0 L-6 -3 M0 0 L6 -3 M0 0 L-5 4 M0 0 L5 4 M0 0 L0 -6"/></g></g></g>`;
  if (type === "marguerite") {
    let p = "";
    for (let i = 0; i < 12; i++) p += `<ellipse cx="0" cy="-8" rx="2.6" ry="7.5" transform="rotate(${i * 30})" fill="#FBF8F0" stroke="#17201B" stroke-width="1.1"/>`;
    return `<g ${t} class="sr-fleur"><g transform="translate(0 -12)">${p}<circle r="5" fill="#F2B705" stroke="#17201B" stroke-width="1.6"/><circle cx="-1.4" cy="-1.4" r="1.6" fill="#FBE18A"/></g></g>`;
  }
  if (type === "bouton") {
    let p = "";
    for (let i = 0; i < 5; i++) p += `<path d="M0 0 C-6 -4 -6 -11 0 -12 C6 -11 6 -4 0 0Z" transform="rotate(${i * 72})" fill="#F2B705" stroke="#17201B" stroke-width="1.4" stroke-linejoin="round"/>`;
    return `<g ${t} class="sr-fleur"><g transform="translate(0 -11)">${p}<circle r="3" fill="#C98A00" stroke="#17201B" stroke-width="1.2"/></g></g>`;
  }
  return `<g ${t} class="sr-fleur">
    <path d="M0 0 C-7 -1 -9 -10 -8 -18 L-5 -13 L-3 -20 L0 -14 L3 -20 L5 -13 L8 -18 C9 -10 7 -1 0 0Z" fill="#3B6FB6" stroke="#17201B" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M-2 -3 C-3 -8 -3 -12 -4 -15" fill="none" stroke="#9DB8C9" stroke-width="1.6" stroke-linecap="round"/></g>`;
}
function tige(x, h, courbe, feuille) {
  const cx = x + courbe, tx = x + courbe * 1.6;
  let s = `<path d="M${x} 112 Q${cx} ${112 - h * .55} ${tx} ${112 - h}" fill="none" stroke="#1F4D3A" stroke-width="2" stroke-linecap="round"/>`;
  if (feuille) {
    const fy = 112 - h * .38, fx = x + courbe * .5, sens = feuille;
    s += `<path d="M${fx} ${fy} q${5 * sens} -6 ${11 * sens} -4 q-${4 * sens} 5 -${11 * sens} 4z" fill="#2F6A4F" stroke="#17201B" stroke-width="1.2" stroke-linejoin="round"/>`;
  }
  return { svg: s, x: tx, y: 112 - h };
}
function tuileAvant() {
  let herbe = "", fleurs = "";
  const alea = n => { const v = Math.sin(n * 127.1) * 43758.5453; return v - Math.floor(v); };
  for (let i = 0; i < 34; i++) {
    const x = 20 + i * 47 + alea(i) * 20, h = 18 + alea(i + 50) * 22;
    herbe += `<path d="M${x} 112 q-4 -${h} -12 -${h + 6} q10 ${h * .4} 8 ${h + 6} q2 -${h + 8} 8 -${h + 14} q0 ${h} 2 ${h + 14} q6 -${h * .7} 14 -${h} q-8 ${h * .5} -10 ${h}z" class="sr-herbe"/>`;
  }
  const types = ["coquelicot", "marguerite", "coquelicot", "bouton", "gentiane", "marguerite", "coquelicot", "bouton"];
  for (let i = 0; i < 9; i++) {
    const x = 60 + i * 175 + alea(i + 9) * 70, h = 20 + alea(i + 3) * 14, c = (alea(i + 21) - .5) * 10;
    const tg = tige(x, h, c, alea(i + 33) > .35 ? (alea(i + 41) > .5 ? 1 : -1) : 0);
    const type = types[i % types.length];
    fleurs += `<g class="sr-plante" style="--d:${(alea(i + 7) * 2.4).toFixed(2)}s">${tg.svg}${fleur(type, tg.x, tg.y + 2, .55 + alea(i + 13) * .2, c * 1.2)}</g>`;
    if (alea(i + 77) > .8) { const t2 = tige(x + 10, h * .75, -c, 0); fleurs += `<g class="sr-plante" style="--d:${(alea(i + 17) * 2.4).toFixed(2)}s">${t2.svg}${fleur(type === "coquelicot" ? "bouton" : "coquelicot", t2.x, t2.y + 2, .48, -c)}</g>`; }
  }
  return `<svg viewBox="0 0 1600 112" width="1600" height="112">${herbe}${fleurs}</svg>`;
}

function odometre(el) {
  el.innerHTML = [0, 1, 2, 3, 4, 5].map(i => `${i === 3 ? '<span class="odo-espace"></span>' : ""}<span class="odo-case"><span class="odo-rouleau">${"0123456789".split("").map(c => `<span>${c}</span>`).join("")}</span></span>`).join("");
  const rouleaux = el.querySelectorAll(".odo-rouleau");
  return n => String(Math.max(0, n)).padStart(6, "0").slice(-6).split("").forEach((c, i) => { rouleaux[i].style.transform = `translateY(-${c * 10}%)`; });
}

function sceneRoute(scene) {
  const d0 = Donnees.lire();
  const svgRosalie = rosalieAccueil;
  scene.insertAdjacentHTML("afterbegin", `
    <div class="sr-ciel"><div class="sr-etoiles"></div><div class="sr-astre"><span></span></div>
      <div class="sr-nuage sr-nuage--1"></div><div class="sr-nuage sr-nuage--2"></div><div class="sr-nuage sr-nuage--3"></div>
      <svg class="sr-oiseaux" viewBox="0 0 90 40" width="90" height="40"><path d="M2 18 q9 -12 18 0 q9 -12 18 0" /><path d="M46 30 q7 -9 14 0 q7 -9 14 0" /><path d="M58 8 q6 -8 12 0 q6 -8 12 0" /></svg>
    </div>
    <div class="sr-couche sr-loin" data-f="0.05" data-w="1600" data-p="0.10">${tuileLoin()}${tuileLoin()}</div>
    <div class="sr-couche sr-milieu" data-f="0.12" data-w="1600" data-p="0.06">${tuileMilieu()}${tuileMilieu()}</div>
    <div class="sr-couche sr-collines" data-f="0.3" data-w="1600" data-p="0.03">${tuileCollines()}${tuileCollines()}</div>
    <div class="sr-couche sr-bord" data-f="1" data-w="${PAS_COMMUNE * ETAPES_ROUTE.length}" data-p="0">${tuileBord()}${tuileBord()}</div>
    <div class="sr-route"><div class="sr-tirets"></div></div>
    <div class="sr-rosalie" data-rosalie-route title="${T("Un coup de pédale ?", "¿Un pedaleo?")}">
      <div class="sr-bulle" data-bulle-route hidden></div>
      <div class="sr-phare"></div>
      <div class="sr-poussiere" data-poussiere></div>
      <div class="sr-caisse">${svgRosalie()}</div>
    </div>
    <div class="sr-couche sr-avant" data-f="1.55" data-w="1600" data-p="-0.04">${tuileAvant()}${tuileAvant()}</div>
    <p class="sr-cap" data-cap></p>`);
  scene.querySelector("[data-simple-rosalie]").innerHTML = svgRosalie();

  const couches = [...scene.querySelectorAll(".sr-couche")].map(el => ({ el, f: Number(el.dataset.f), w: Number(el.dataset.w), p: Number(el.dataset.p) }));
  const tirets = scene.querySelector(".sr-tirets"), rosalie = scene.querySelector("[data-rosalie-route]"), caisse = scene.querySelector(".sr-caisse");
  const bulle = scene.querySelector("[data-bulle-route]"), cap = scene.querySelector("[data-cap]"), poussiere = scene.querySelector("[data-poussiere]");
  const BASE = 78;
  let x = 0, v = BASE, cible = BASE, angle = 0, dernier = 0, actif = false, enVue = true, capActuel = -1, finElan = 0, replique = 0;
  const calme = () => document.documentElement.classList.contains("sans-animation") || document.documentElement.classList.contains("simplifie") || matchMedia("(prefers-reduced-motion: reduce)").matches;

  function peindre(t) {
    const sy = Math.min(300, window.scrollY);
    couches.forEach(c => { c.el.style.transform = `translate3d(${-((x * c.f) % c.w)}px, ${(sy * c.p).toFixed(1)}px, 0)`; });
    tirets.style.backgroundPositionX = `${-(x % 120)}px`;
    caisse.querySelectorAll(".roue").forEach(r => { r.style.transform = `rotate(${(-angle).toFixed(1)}deg)`; });
    const elan = Math.max(0, (v - BASE) / 400);
    caisse.style.transform = `translateY(${(Math.sin(t / 110) * 1.3 * (v / BASE > 1.4 ? 1.6 : 1)).toFixed(2)}px) rotate(${(-elan * 2.2).toFixed(2)}deg)`;
    rosalie.style.setProperty("--avance", `${(elan * 46).toFixed(1)}px`);
    const tour = PAS_COMMUNE * ETAPES_ROUTE.length, centre = scene.clientWidth * .5;
    const pos = ((x + centre - 500) % tour + tour) % tour, i = Math.ceil(pos / PAS_COMMUNE) % ETAPES_ROUTE.length;
    if (i !== capActuel) { capActuel = i; cap.innerHTML = `<span>${T("PROCHAINE COMMUNE", "PRÓXIMO PUEBLO")}</span><strong>${ETAPES_ROUTE[i][0]}</strong><span>km ${ETAPES_ROUTE[i][1]}</span>`; cap.classList.remove("change"); void cap.offsetWidth; cap.classList.add("change"); }
  }
  function boucle(t) {
    if (!actif) return;
    const dt = Math.min(.05, (t - dernier) / 1000 || 0); dernier = t;
    if (t > finElan) cible = BASE;
    v += (cible - v) * Math.min(1, dt * 3);
    x += v * dt; angle = (angle + v * dt / 34 * 57.3) % 360;
    peindre(t);
    requestAnimationFrame(boucle);
  }
  function regler() {
    const doit = enVue && !document.hidden && !calme();
    if (doit && !actif) { actif = true; dernier = performance.now(); requestAnimationFrame(boucle); }
    if (!doit) { actif = false; peindre(0); }
  }
  function dire(texte) {
    bulle.textContent = texte; bulle.hidden = false; bulle.classList.remove("parle"); void bulle.offsetWidth; bulle.classList.add("parle");
    clearTimeout(bulle._t); bulle._t = setTimeout(() => { bulle.hidden = true; }, 2200);
  }
  function elan(force, texte) {
    if (texte) dire(texte);
    if (calme()) return;
    cible = force; finElan = performance.now() + 1500;
    for (let i = 0; i < 6; i++) {
      const p = document.createElement("span");
      p.style.cssText = `--dx:${-40 - Math.random() * 90}px;--dy:${-10 - Math.random() * 34}px;width:${10 + Math.random() * 14}px;animation-delay:${i * 70}ms`;
      poussiere.appendChild(p); setTimeout(() => p.remove(), 1300);
    }
  }

  rosalie.addEventListener("click", () => { elan(560, REPLIQUES[replique++ % REPLIQUES.length]); });
  let kmAvant = d0.km;
  document.addEventListener("donnees-modifiees", () => {
    const d = Donnees.lire();
    if (d.km > kmAvant) elan(520, `+${d.km - kmAvant} km !`);
    kmAvant = d.km;
  });
  new IntersectionObserver(es => { enVue = es[0].isIntersecting; regler(); }).observe(scene);
  document.addEventListener("visibilitychange", regler);
  new MutationObserver(regler).observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  window.addEventListener("scroll", () => { if (!actif) peindre(0); }, { passive: true });
  regler();
}

function accueilInit() {
  const scene = document.querySelector("[data-scene-route]");
  if (!scene) return;
  sceneRoute(scene);

  const odo = document.querySelector("[data-odometre]"), poser = odometre(odo);
  const direct = document.querySelector("[data-direct-accueil]");
  requestAnimationFrame(() => requestAnimationFrame(() => poser(Donnees.lire().km)));
  let km = Donnees.lire().km;

  const chiffres = document.querySelector("[data-chiffres-route]");
  const valeurs = () => { const d = Donnees.lire(); return { avis: d.questions.reduce((s, q) => s + Outils.total(q.votes), 0), idees: d.idees.filter(i => i.etat === "publiee").length, soutiens: d.idees.reduce((s, i) => s + i.soutiens, 0), faits: d.decisions.filter(x => x.statut === "fait").length }; };
  let vus = false;
  function compter(anime) {
    const v = valeurs();
    chiffres.querySelectorAll("[data-chiffre]").forEach(el => {
      const fin = v[el.dataset.chiffre];
      if (!anime || document.documentElement.classList.contains("sans-animation")) { el.textContent = Outils.nombre(fin); return; }
      const t0 = performance.now();
      const pas = t => { const k = Math.min(1, (t - t0) / 1400); el.textContent = Outils.nombre(Math.round(fin * (1 - Math.pow(1 - k, 3)))); if (k < 1) requestAnimationFrame(pas); };
      requestAnimationFrame(pas);
    });
  }
  compter(false);
  new IntersectionObserver((es, io) => { if (es[0].isIntersecting) { vus = true; compter(true); io.disconnect(); } }, { threshold: .4 }).observe(chiffres);

  document.addEventListener("donnees-modifiees", () => {
    const d = Donnees.lire();
    poser(d.km);
    if (d.km > km) { odo.parentNode.classList.remove("vient-de-bouger"); void odo.offsetWidth; odo.parentNode.classList.add("vient-de-bouger"); direct.textContent = `+${d.km - km} ${T("à l'instant", "ahora mismo")}`; clearTimeout(direct._t); direct._t = setTimeout(() => { direct.textContent = ""; }, 4000); }
    km = d.km;
    if (vus) compter(false);
  });

  const cibles = document.querySelectorAll(".facon, .saviez-vous, .chiffres-route li, #titre-role");
  cibles.forEach((el, i) => { el.classList.add("reveler"); el.style.setProperty("--r", i % 4); });
  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("revele"); io.unobserve(en.target); } }), { threshold: 0, rootMargin: "0px 0px -8% 0px" });
  cibles.forEach(el => io.observe(el));
}
document.addEventListener("DOMContentLoaded", accueilInit);
