const URNES = [["accord", "D'accord", "✓"], ["hesite", "J'hésite", "?"], ["contre", "Pas d'accord", "✕"]];
const ETAPES_PISTE = [["Tarbes", 0], ["Soues", 3], ["Séméac", 5], ["Montgaillard", 12], ["Pouzac", 18], ["Bagnères", 22]];

function directInit() {
  const urnes = document.querySelector("[data-urnes]"), piste = document.querySelector("[data-piste]");
  urnes.innerHTML = URNES.map(([k, nom]) => `<div class="urne urne--${k}" data-urne="${k}"><div class="urne__verre"><p class="urne__pc" data-pc>0 %</p><div class="urne__niveau" data-niveau></div></div><p class="urne__nom">${nom} <span data-nb>0</span></p></div>`).join("");
  piste.innerHTML = `<svg viewBox="0 0 1000 110" role="img" aria-label="La Rosalie avance sur la route de Tarbes à Bagnères">
    <path d="M20 80 H980" stroke="#3A3F3B" stroke-width="26" stroke-linecap="round"/>
    <path d="M20 80 H980" stroke="#F3EDE0" stroke-width="2.5" stroke-dasharray="16 14"/>
    <path data-fait d="M20 80 H20" stroke="#F2B705" stroke-width="8" stroke-linecap="round"/>
    ${ETAPES_PISTE.map(([n, km]) => { const x = 20 + km / 22 * 960; return `<circle cx="${x}" cy="80" r="8" fill="#F3EDE0" stroke="#17201B" stroke-width="3"/><text x="${x}" y="108" text-anchor="${km === 0 ? "start" : km === 22 ? "end" : "middle"}" font-family="Space Mono, monospace" font-size="13" font-weight="700" fill="#B9C2BC">${n}</text>`; }).join("")}
    <g data-rosalie class="direct__rosalie" style="transform:translate(20px,48px)">${Territoire.rosalie(0, 0, 1.25)}</g>
  </svg>`;
  let avant = null, idAvant = null;

  function lacher(k, n) {
    const u = urnes.querySelector(`[data-urne="${k}"]`), verre = u.querySelector(".urne__verre");
    const couleur = k === "accord" ? "#5E8A72" : k === "hesite" ? "#F2B705" : "#C8462B";
    for (let i = 0; i < Math.min(n, 14); i++) {
      setTimeout(() => {
        const j = document.createElement("span");
        j.className = "urne__jeton";
        j.style.background = couleur;
        j.style.setProperty("--dx", Math.round((Math.random() - .5) * verre.clientWidth * .6) + "px");
        j.style.setProperty("--fond", (verre.clientHeight + 40) + "px");
        u.appendChild(j);
        setTimeout(() => { j.remove(); u.classList.remove("secoue"); void u.offsetWidth; u.classList.add("secoue"); }, 880);
      }, i * 130);
    }
  }

  function dessiner() {
    const d = Donnees.lire(), q = Donnees.questionActive();
    document.querySelector("[data-question]").textContent = q ? q.texte : "Aucune question en ligne pour l'instant";
    const v = q ? q.votes : { accord: 0, hesite: 0, contre: 0 }, t = Outils.total(v), max = Math.max(1, v.accord, v.hesite, v.contre);
    URNES.forEach(([k]) => {
      const u = urnes.querySelector(`[data-urne="${k}"]`);
      u.querySelector("[data-niveau]").style.height = (v[k] / max * 86) + "%";
      u.querySelector("[data-pc]").textContent = (t ? Math.round(v[k] / t * 100) : 0) + " %";
      u.querySelector("[data-nb]").textContent = Outils.nombre(v[k]);
    });
    if (q && avant && idAvant === q.id) URNES.forEach(([k]) => { if (v[k] > avant[k]) lacher(k, v[k] - avant[k]); });
    avant = { ...v }; idAvant = q ? q.id : null;
    document.querySelector("[data-total]").textContent = Outils.nombre(t);
    document.querySelector("[data-bord]").textContent = Outils.nombre(q ? q.bord : 0);
    document.querySelector("[data-km]").textContent = Outils.km(d.km);
    const x = 20 + (d.km % 22) / 22 * 960;
    piste.querySelector("[data-rosalie]").style.transform = `translate(${x}px,48px)`;
    piste.querySelector("[data-fait]").setAttribute("d", `M20 80 H${x}`);
    const idees = d.idees.filter(i => i.etat === "publiee").sort((a, b) => b.soutiens - a.soutiens).slice(0, 6);
    const attente = d.idees.filter(i => i.etat === "attente").length;
    document.querySelector("[data-fil]").textContent = [`${Math.floor(d.km / 22)} trajets Tarbes-Bagnères parcourus ensemble`, ...idees.map(i => `« ${i.titre} » · ${i.soutiens} soutiens`), attente ? `${attente} nouvelles idées en cours de relecture` : "Proposez votre idée sur la carte"].join("   ✪   ");
  }

  function adresse(url) {
    const zone = document.querySelector("[data-qr]"), cible = url + "/avis.html";
    const qr = qrcode(0, "M"); qr.addData(cible); qr.make();
    zone.innerHTML = qr.createSvgTag({ cellSize: 8, margin: 2, scalable: true });
    zone.querySelector("svg").setAttribute("aria-label", "QR code vers " + cible);
    document.querySelector("[data-adresse]").textContent = cible.replace(/^https?:\/\//, "");
  }
  async function infos() {
    const etat = document.querySelector("[data-etat]"), co = document.querySelector("[data-connectes]");
    if (!Donnees.serveur) {
      etat.textContent = "DÉMO HORS LIGNE"; etat.classList.add("hors-ligne");
      document.querySelector("[data-qr]").innerHTML = `<p><strong>Version de démonstration en ligne :</strong> le vote de la salle par QR code n'est pas disponible ici. Les votes faits sur ce navigateur s'affichent quand même.</p>`;
      co.textContent = "votes de cet ordinateur uniquement";
      return;
    }
    try {
      const i = await (await fetch("/api/info", { cache: "no-store" })).json();
      const local = ["localhost", "127.0.0.1"].includes(location.hostname);
      const url = local ? (i.adresses[0] || location.origin) : location.origin;
      if (document.querySelector("[data-adresse]").dataset.url !== url) { adresse(url); document.querySelector("[data-adresse]").dataset.url = url; }
      const n = Math.max(0, i.connectes - 1);
      co.textContent = `${n} appareil${n > 1 ? "s" : ""} connecté${n > 1 ? "s" : ""}`;
      etat.textContent = "EN DIRECT"; etat.classList.remove("hors-ligne");
    } catch (e) { etat.textContent = "SERVEUR INJOIGNABLE"; etat.classList.add("hors-ligne"); }
  }

  document.querySelector("[data-plein-ecran]").addEventListener("click", () => { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen?.(); });
  document.addEventListener("keydown", e => { if (e.key.toLowerCase() === "f") document.querySelector("[data-plein-ecran]").click(); });
  document.addEventListener("donnees-modifiees", dessiner);
  dessiner(); infos(); setInterval(infos, 3000);
}
document.addEventListener("DOMContentLoaded", directInit);
