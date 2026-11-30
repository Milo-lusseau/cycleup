const KM_COMMUNES = { "Tarbes": 0, "Soues": 3, "Séméac": 5, "Montgaillard": 12, "Pouzac": 18, "Bagnères-de-Bigorre": 22 };
const MODES = [
  { id: "voiture", nom: "Voiture seul", icone: "🚗", co2: 193, euro: .32, vitesse: 48, attente: 0 },
  { id: "covoit", nom: "Covoiturage à 3", icone: "🚙", co2: 64, euro: .11, vitesse: 45, attente: 5 },
  { id: "bus", nom: "Bus + marche", icone: "🚌", co2: 68, euro: 0, forfait: 1.5, vitesse: 30, attente: 12 },
  { id: "vae", nom: "Vélo électrique", icone: "🚲", co2: 3, euro: .01, vitesse: 19, attente: 0 },
  { id: "relais", nom: "Rosalie relais 2040", icone: "🌄", co2: 0, euro: 0, forfait: .5, vitesse: 16, attente: 3 },
];
function comprendreInit() {
  const temo = document.querySelector("[data-temoignages]");
  function dessinerTemo() {
    temo.innerHTML = Donnees.lire().temoignages.filter(t => t.etat === "publie").map(t =>
      `<blockquote class="autostoppeur"><p class="qui">${Outils.echapper(t.qui)} · ${Outils.echapper(t.lieu)}</p><p style="font-size:1.1rem;margin:0">« ${Outils.echapper(t.texte)} »</p></blockquote>`).join("");
  }
  const form = document.querySelector("[data-raconter]");
  form.addEventListener("submit", e => {
    e.preventDefault();
    const texte = form.querySelector("#r-texte"), err = form.querySelector("[data-err]");
    if (texte.value.trim().length < 10) { err.hidden = false; texte.setAttribute("aria-invalid", "true"); texte.focus(); return; }
    err.hidden = true; texte.removeAttribute("aria-invalid");
    Donnees.modifier(d => {
      d.temoignages.push({ id: Donnees.nouvelId("t"), qui: form.querySelector("#r-qui").value.trim() || "Habitant", lieu: form.querySelector("#r-lieu").value, texte: texte.value.trim(), etat: "attente", date: new Date().toISOString().slice(0, 10) });
      d.km += 1;
    });
    Perso.tamponner("temoignage");
    form.reset();
    const ok = document.querySelector("[data-merci-temo]"); ok.hidden = false; ok.focus();
  });

  const de = document.getElementById("s-de"), vers = document.getElementById("s-vers"), freq = document.getElementById("s-freq");
  const sortie = document.querySelector("[data-trajets]"), resume = document.querySelector("[data-resume]");
  function simuler() {
    const dist = Math.max(1, Math.abs(KM_COMMUNES[de.value] - KM_COMMUNES[vers.value]));
    const an = Number(freq.value) * 2 * 46;
    const lignes = MODES.map(m => ({ ...m, min: Math.round(dist / m.vitesse * 60 + m.attente), co2an: Math.round(dist * m.co2 * an / 1000), coutan: Math.round((m.forfait ?? dist * m.euro) * an) }));
    const ref = lignes[0], meilleur = lignes.slice(1).reduce((a, b) => (b.co2an + b.coutan < a.co2an + a.coutan ? b : a));
    sortie.innerHTML = lignes.map(l => `<li class="trajet ${l.id === meilleur.id ? "trajet--meilleur" : ""}">
      <span class="trajet__icone" aria-hidden="true">${l.icone}</span>
      <span><strong>${l.nom}</strong>${l.id === "relais" ? ' <span class="tag" style="font-size:.7rem">fiction 2040</span>' : ""}<br><span class="petit">${l.min} min par trajet</span></span>
      <span class="trajet__chiffres">${Outils.nombre(l.co2an)} kg CO₂/an<br>${Outils.nombre(l.coutan)} €/an</span></li>`).join("");
    resume.innerHTML = `${dist} km entre ${de.value} et ${vers.value}, ${freq.value} allers-retours par semaine. En passant de la voiture seul au <strong>${meilleur.nom.toLowerCase()}</strong>, vous économisez <strong>${Outils.nombre(ref.coutan - meilleur.coutan)} €</strong> et <strong>${Outils.nombre(ref.co2an - meilleur.co2an)} kg de CO₂</strong> par an.`;
  }
  let touche = false;
  [de, vers, freq].forEach(c => c.addEventListener("input", () => { simuler(); if (!touche) { touche = true; Perso.tamponner("simulateur"); } document.querySelector("[data-freq-valeur]").textContent = freq.value; }));

  document.addEventListener("donnees-modifiees", dessinerTemo);
  dessinerTemo(); simuler();
}
document.addEventListener("DOMContentLoaded", comprendreInit);
