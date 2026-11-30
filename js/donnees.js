const DONNEES_CLE = "cycleup-donnees";
const DONNEES_VERSION = 3;

const COMMUNES = {
  "Tarbes": { x: 95, y: 470 },
  "Soues": { x: 205, y: 440 },
  "Séméac": { x: 270, y: 400 },
  "Montgaillard": { x: 470, y: 330 },
  "Pouzac": { x: 690, y: 240 },
  "Bagnères-de-Bigorre": { x: 870, y: 120 },
};

const ROUTE_D = "M95 470 C 160 455, 190 445, 205 440 S 250 410, 270 400 S 400 345, 470 330 S 620 270, 690 240 S 820 150, 870 120";

const HABILLAGES = {
  tournee: { nom: "Tournée", carrosserie: "#F2B705", texte: "#1F4D3A", toit: ["#C8462B", "#F3EDE0"], titre: "CHAQUE AVIS FAIT AVANCER LA ROSALIE", sous: "Montez à bord · cycleup.fr" },
};

function jour(decalage) {
  const d = new Date();
  d.setDate(d.getDate() + decalage);
  return d.toISOString().slice(0, 10);
}

function ameliorationsDeDepart() {
  return [
    { id: "a1", vue: "fr", x: 330, y: 38, zone: "toit", type: "ajouter", texte: "Des panneaux solaires sur le toit pour recharger la tablette de vote et éclairer l'ardoise le soir.", etat: "retenue", soutiens: 64, date: jour(-9), reponse: "Retenue ! Un petit panneau sera testé sur la tournée de décembre." },
    { id: "a2", vue: "fr", x: 290, y: 176, zone: "sieges", type: "ameliorer", texte: "Des housses imperméables sur les sièges : après la pluie, personne ne veut s'asseoir.", etat: "publiee", soutiens: 31, date: jour(-7), reponse: "" },
    { id: "a3", vue: "fr", x: 150, y: 300, zone: "roues", type: "ajouter", texte: "Des réflecteurs dans les rayons pour qu'on la voie bien quand elle rentre de nuit.", etat: "publiee", soutiens: 48, date: jour(-6), reponse: "" },
    { id: "a4", vue: "arriere", x: 290, y: 214, zone: "compteur", type: "ameliorer", texte: "Un compteur lumineux qu'on peut lire de loin, même le soir.", etat: "publiee", soutiens: 22, date: jour(-4), reponse: "" },
    { id: "a5", vue: "es", x: 330, y: 250, zone: "carrosserie", type: "ajouter", texte: "Écrire aussi quelques mots en occitan sur la carrosserie.", etat: "publiee", soutiens: 17, date: jour(-3), reponse: "" },
    { id: "a6", vue: "fr", x: 101, y: 254, zone: "urne", type: "ameliorer", texte: "Une urne avec un couvercle à clé, pour que les jetons ne s'envolent pas.", etat: "attente", soutiens: 0, date: jour(-1), reponse: "" },
    { id: "a7", vue: "dessus", x: 320, y: 120, zone: "toit", type: "ajouter", texte: "Un toit amovible ou un parasol pour les étapes d'été en plein soleil.", etat: "attente", soutiens: 0, date: jour(0), reponse: "" },
  ];
}

const LANGUE = (document.documentElement.lang || "fr").slice(0, 2) === "es" ? "es" : "fr";
const T = (fr, es) => LANGUE === "es" && es !== undefined ? es : fr;
const QUESTIONS_ES = {
  q0: "¿Hace falta un refugio para esperar el autobús en Pouzac?",
  q1: "¿Hay que iluminar los trayectos a pie hasta las 23 h?",
  q2: "¿Un autobús el viernes por la noche hacia Pouzac?",
  q3: "¿Bicicletas en préstamo para los colegios?",
};
const CANAUX = ["site", "bord", "telephone"];
const CANAUX_DEPART = {
  q1: { site: { accord: 369, hesite: 182, contre: 181 }, bord: { accord: 230, hesite: 120, contre: 62 }, telephone: { accord: 58, hesite: 40, contre: 22 } },
  q0: { site: { accord: 560, hesite: 98, contre: 77 }, bord: { accord: 190, hesite: 28, contre: 15 }, telephone: { accord: 62, hesite: 14, contre: 4 } },
};
function texteQuestion(q) { return LANGUE === "es" ? (q.texte_es || QUESTIONS_ES[q.id] || q.texte) : q.texte; }
function canauxDe(q) {
  if (q.canaux) return q.canaux;
  const t = Outils.total(q.votes) || 1, bord = Math.min(q.bord || 0, t);
  const c = { site: {}, bord: {}, telephone: { accord: 0, hesite: 0, contre: 0 } };
  let reste = bord;
  ["accord", "hesite", "contre"].forEach((k, i) => { const b = i < 2 ? Math.round(bord * q.votes[k] / t) : reste; c.bord[k] = Math.max(0, Math.min(q.votes[k], b)); reste -= c.bord[k]; c.site[k] = q.votes[k] - c.bord[k]; });
  return c;
}
function poidsEgal(q) {
  const c = canauxDe(q), r = { accord: 0, hesite: 0, contre: 0 };
  const actifs = CANAUX.filter(k => Outils.total(c[k]) > 0);
  if (!actifs.length) return { ...r, canaux: 0 };
  actifs.forEach(k => { const t = Outils.total(c[k]); ["accord", "hesite", "contre"].forEach(v => { r[v] += c[k][v] / t / actifs.length; }); });
  return { accord: r.accord * 100, hesite: r.hesite * 100, contre: r.contre * 100, canaux: actifs.length };
}
function voter(d, qid, canal, choix, delta) {
  const q = d.questions.find(x => x.id === qid); if (!q) return;
  if (!q.canaux) q.canaux = canauxDe(q);
  q.votes[choix] = Math.max(0, q.votes[choix] + delta);
  q.canaux[canal][choix] = Math.max(0, q.canaux[canal][choix] + delta);
  if (canal === "bord") q.bord = Math.max(0, (q.bord || 0) + delta);
}

function completer(d) {
  if (!d) return d;
  if (!Array.isArray(d.ameliorations)) d.ameliorations = ameliorationsDeDepart();
  if (Array.isArray(d.questions)) d.questions.forEach(q => {
    if (!q.canaux) {
      const dep = CANAUX_DEPART[q.id], t = Outils.total(q.votes);
      q.canaux = dep && CANAUX.reduce((n, k) => n + Outils.total(dep[k]), 0) === t ? JSON.parse(JSON.stringify(dep)) : canauxDe(q);
    }
  });
  if (!d.soutenance) d.soutenance = { etape: 0, debut: null, questionId: null, avant: null };
  if (d.soutenance.diapo === undefined) d.soutenance.diapo = 0;
  if (!d.pitch) d.pitch = {};
  return d;
}

function donneesDeDepart() {
  return {
    version: DONNEES_VERSION,
    km: 3412,
    questions: [
      { id: "q1", texte: "Faut-il éclairer les trajets à pied jusqu'à 23 h ?", etat: "en-ligne", fin: jour(6), votes: { accord: 657, hesite: 342, contre: 265 }, bord: 412 },
      { id: "q2", texte: "Un bus le vendredi soir vers Pouzac ?", etat: "prete", fin: jour(13), votes: { accord: 0, hesite: 0, contre: 0 }, bord: 0 },
      { id: "q3", texte: "Des vélos en prêt pour les écoles ?", etat: "brouillon", fin: jour(20), votes: { accord: 0, hesite: 0, contre: 0 }, bord: 0 },
      { id: "q0", texte: "Faut-il un abri pour attendre le bus à Pouzac ?", etat: "close", fin: jour(-10), votes: { accord: 812, hesite: 140, contre: 96 }, bord: 233 },
    ],
    idees: [
      { id: "i1", type: "idee", titre: "Un abri vélo couvert à la gare de Bagnères", description: "Je prends le train tous les jours, mais il n'y a aucun endroit abrité pour mon vélo.", commune: "Bagnères-de-Bigorre", x: 850, y: 140, etat: "publiee", origine: "site", date: jour(-6), soutiens: 214, reponse: "Transmise à la communauté de communes, discutée le 21/11." },
      { id: "i2", type: "point-noir", titre: "Rue Massey trop sombre après 21 h", description: "Je fais un détour de 10 minutes pour éviter cette rue le soir.", commune: "Tarbes", x: 120, y: 455, etat: "publiee", origine: "bord", date: jour(-4), soutiens: 37, reponse: "" },
      { id: "i3", type: "idee", titre: "Des vélos en prêt pour les écoles", description: "Une flotte de vélos que les écoles pourraient emprunter pour les sorties.", commune: "Montgaillard", x: 480, y: 318, etat: "publiee", origine: "bord", date: jour(-3), soutiens: 142, reponse: "" },
      { id: "i4", type: "question", titre: "Le bus du soir passera-t-il à Soues ?", description: "Les horaires actuels s'arrêtent à 19 h 30.", commune: "Soues", x: 210, y: 430, etat: "publiee", origine: "telephone", date: jour(-2), soutiens: 18, reponse: "" },
      { id: "i5", type: "point-noir", titre: "Abords du parc sans trottoir", description: "Avec une poussette, on marche sur la route.", commune: "Séméac", x: 280, y: 392, etat: "publiee", origine: "site", date: jour(-2), soutiens: 29, reponse: "" },
      { id: "i6", type: "idee", titre: "Une navette le vendredi soir vers Pouzac", description: "Pour rentrer après le cinéma sans voiture.", commune: "Pouzac", x: 700, y: 230, etat: "attente", origine: "telephone", date: jour(-1), soutiens: 0, reponse: "" },
      { id: "i7", type: "idee", titre: "Des arceaux vélo devant la mairie", description: "Il n'y a nulle part où accrocher son vélo.", commune: "Montgaillard", x: 465, y: 340, etat: "attente", origine: "site", date: jour(0), soutiens: 0, reponse: "" },
      { id: "i8", type: "point-noir", titre: "Passage piéton effacé près de l'école", description: "Le marquage a disparu depuis l'été.", commune: "Pouzac", x: 680, y: 250, etat: "attente", origine: "bord", date: jour(0), soutiens: 0, reponse: "" },
    ],
    temoignages: [
      { id: "t1", qui: "Étudiante", lieu: "Tarbes", texte: "Le dernier bus part à 19 h. Après, je dépends de quelqu'un.", etat: "publie", date: jour(-8) },
      { id: "t2", qui: "Retraité", lieu: "Pouzac", texte: "Je ne conduis plus. Aller à Tarbes, c'est toute une organisation.", etat: "publie", date: jour(-7) },
      { id: "t3", qui: "Artisan", lieu: "Bagnères", texte: "Le vélo, oui, mais avec mes outils ?", etat: "publie", date: jour(-6) },
      { id: "t4", qui: "Parent", lieu: "Séméac", texte: "Je fais 4 allers-retours par jour pour l'école et le travail.", etat: "attente", date: jour(0) },
    ],
    messages: [
      { id: "m1", texte: "Bonjour, la Rosalie peut-elle passer à Soues un samedi matin ?", email: "", date: jour(-1), lu: false },
    ],
    decisions: [
      { id: "d1", titre: "Éclairage piéton jusqu'à 23 h", detail: "Rues Massey et du Parc, essai de 6 mois.", statut: "promis", echeance: "mars 2027", source: "1 264 avis" },
      { id: "d2", titre: "Piste cyclable Tarbes-Soues", detail: "Étude lancée par l'agglomération.", statut: "promis", echeance: "étude 2027", source: "214 soutiens" },
      { id: "d3", titre: "Navette du vendredi soir", detail: "Test sur 3 mois entre Tarbes et Pouzac.", statut: "test", echeance: "janv. 2027", source: "question du 2/11" },
      { id: "d4", titre: "Abri du soir au relais de Pouzac", detail: "Installé avec un éclairage solaire.", statut: "fait", echeance: "oct. 2026", source: "1 048 avis" },
      { id: "d5", titre: "Jetons papier sur la Rosalie", detail: "Pour voter sans téléphone.", statut: "fait", echeance: "sept. 2026", source: "atelier du 6/11" },
      { id: "d6", titre: "Un train direct vers Toulouse", detail: "Hors compétence locale, transmis à la Région.", statut: "discuter", echeance: "", source: "87 avis" },
      { id: "d7", titre: "Le coût du service du soir", detail: "Qui paie ? Débat prévu en décembre.", statut: "discuter", echeance: "", source: "élus" },
    ],
    etapes: [
      { id: "e1", lieu: "IUT de Tarbes", commune: "Soues", date: jour(-2), heure: "12:00", etat: "faite", avis: 38, venants: 0 },
      { id: "e2", lieu: "Place de la mairie", commune: "Montgaillard", date: jour(4), heure: "18:00", etat: "prochaine", avis: 0, venants: 23 },
      { id: "e3", lieu: "Relais de Pouzac", commune: "Pouzac", date: jour(11), heure: "17:30", etat: "prevue", avis: 0, venants: 6 },
      { id: "e4", lieu: "Esplanade des Thermes", commune: "Bagnères-de-Bigorre", date: jour(18), heure: "10:00", etat: "prevue", avis: 0, venants: 4 },
    ],
    tournee: { progression: 0.38, enDirect: false },
    equipe: [
      { nom: "Kenzo", role: "Modérateur · administrateur" },
      { nom: "Lisa", role: "Modératrice · réseaux" },
      { nom: "Milo", role: "Développeur" },
      { nom: "Gabriel", role: "Animateur Rosalie" },
      { nom: "Lino", role: "Animateur Rosalie · médias" },
    ],
    ameliorations: ameliorationsDeDepart(),
    parametres: { devoile: false, espagnol: true, sombre: true, votesAnonymes: true, suppressionEmails: true },
    journal: [],
  };
}

const Fusion = {
  tableauId(x) { return Array.isArray(x) && x.every(e => e && typeof e === "object" && "id" in e); },
  comparer(a, b, chemin, ops) {
    if (a === b) return ops;
    if (typeof a === "number" && typeof b === "number") { ops.push({ c: chemin, plus: b - a }); return ops; }
    if (this.tableauId(a) && this.tableauId(b)) {
      a.forEach(e => { if (!b.some(f => f.id === e.id)) ops.push({ c: chemin, retire: e.id }); });
      b.forEach((e, i) => {
        const ancien = a.find(f => f.id === e.id);
        if (!ancien) ops.push({ c: chemin, ajoute: e, devant: i === 0 && b.length > 1 });
        else this.comparer(ancien, e, [...chemin, { id: e.id }], ops);
      });
      const ordreA = a.filter(e => b.some(f => f.id === e.id)).map(e => e.id).join(), ordreB = b.filter(e => a.some(f => f.id === e.id)).map(e => e.id).join();
      if (ordreA !== ordreB) ops.push({ c: chemin, ordre: b.map(e => e.id) });
      return ops;
    }
    if (a && b && typeof a === "object" && typeof b === "object" && !Array.isArray(a) && !Array.isArray(b)) {
      new Set([...Object.keys(a), ...Object.keys(b)]).forEach(k => {
        if (!(k in b)) ops.push({ c: [...chemin, k], efface: true }); else this.comparer(a[k], b[k], [...chemin, k], ops);
      });
      return ops;
    }
    if (JSON.stringify(a) !== JSON.stringify(b)) ops.push({ c: chemin, pose: b });
    return ops;
  },
  viser(d, chemin) {
    let n = d;
    for (const pas of chemin) { if (n === undefined || n === null) return undefined; n = typeof pas === "object" ? n.find(e => e.id === pas.id) : n[pas]; }
    return n;
  },
  appliquer(d, ops) {
    ops.forEach(op => {
      try {
        if ("retire" in op) { const t = this.viser(d, op.c); const i = t.findIndex(e => e.id === op.retire); if (i >= 0) t.splice(i, 1); return; }
        if ("ajoute" in op) { const t = this.viser(d, op.c); if (!t.some(e => e.id === op.ajoute.id)) { if (op.devant) t.unshift(op.ajoute); else t.push(op.ajoute); } return; }
        if ("ordre" in op) { const t = this.viser(d, op.c); t.sort((x, y) => { const i = op.ordre.indexOf(x.id), j = op.ordre.indexOf(y.id); return (i < 0 ? 1e9 : i) - (j < 0 ? 1e9 : j); }); return; }
        const parent = this.viser(d, op.c.slice(0, -1)), cle = op.c[op.c.length - 1];
        if (parent === undefined || parent === null || typeof cle === "object") return;
        if ("plus" in op) parent[cle] = (typeof parent[cle] === "number" ? parent[cle] : 0) + op.plus;
        else if (op.efface) delete parent[cle];
        else parent[cle] = op.pose;
      } catch (e) {}
    });
    return d;
  },
};

const Donnees = {
  _cache: null,
  _rev: -1,
  _file: [],
  _envoi: false,
  _client: Math.random().toString(36).slice(2, 10),
  serveur: false, // Version de démonstration (GitHub Pages) : pas de serveur, les données restent dans ce navigateur (localStorage).
  enLigne: false,
  lire() {
    if (this._cache) return this._cache;
    let d = null;
    try { d = JSON.parse(localStorage.getItem(DONNEES_CLE)); } catch (e) { d = null; }
    if (!d || d.version !== DONNEES_VERSION) { d = donneesDeDepart(); this._cache = d; this._local(); }
    this._cache = completer(d);
    return this._cache;
  },
  _local() { try { localStorage.setItem(DONNEES_CLE, JSON.stringify(this._cache)); } catch (e) {} },
  _prevenir() { document.dispatchEvent(new CustomEvent("donnees-modifiees")); },
  enregistrer() {
    this._local();
    this._prevenir();
    if (this.serveur) { this._file.push({ remplace: JSON.parse(JSON.stringify(this._cache)) }); this._pomper(); }
  },
  modifier(fn) {
    const d = this.lire();
    const avant = this.serveur ? JSON.parse(JSON.stringify(d)) : null;
    fn(d);
    this._local();
    this._prevenir();
    if (this.serveur) { const ops = Fusion.comparer(avant, d, [], []); if (ops.length) { this._file.push({ ops }); this._pomper(); } }
    return d;
  },
  reinitialiser() { this._cache = donneesDeDepart(); this.enregistrer(); },
  nouvelId(prefixe) { return prefixe + Date.now().toString(36) + Math.random().toString(36).slice(2, 5); },
  questionActive() { return this.lire().questions.find(q => q.etat === "en-ligne") || null; },
  ajouterKm(n) { this.modifier(d => { d.km += n; }); },
  noter(action) { this.modifier(d => { d.journal.unshift({ date: new Date().toISOString(), action }); d.journal = d.journal.slice(0, 60); }); },
  async _demander(methode, corps) {
    const r = await fetch("/api/donnees" + (methode === "GET" ? `?rev=${this._rev}&c=${this._client}` : ""), { method: methode, cache: "no-store", headers: corps ? { "Content-Type": "application/json" } : {}, body: corps ? JSON.stringify(corps) : undefined });
    if (r.status !== 200 && r.status !== 409) throw new Error("serveur");
    return { code: r.status, ...(await r.json()) };
  },
  _adopter(rev, donnees) {
    this._rev = rev;
    this._cache = completer(donnees);
    this._local();
    this._prevenir();
  },
  async _pomper() {
    if (this._envoi || !this._file.length) return;
    this._envoi = true;
    try {
      for (let essai = 0; essai < 8 && this._file.length; essai++) {
        const lot = this._file.slice();
        this._rev = -1;
        const base = await this._demander("GET");
        let d = base.donnees && base.donnees.version === DONNEES_VERSION ? completer(base.donnees) : null;
        if (d) lot.forEach(x => { if (x.remplace) d = x.remplace; else Fusion.appliquer(d, x.ops); });
        else d = JSON.parse(JSON.stringify(this.lire()));
        const r = await this._demander("PUT", { rev: base.rev, donnees: d, force: !base.donnees || base.donnees.version !== DONNEES_VERSION });
        if (r.code === 200) {
          this._file = this._file.slice(lot.length);
          this.enLigne = true;
          if (this._file.length) this._rev = r.rev; else this._adopter(r.rev, d);
        }
      }
    } catch (e) { this.enLigne = false; }
    this._envoi = false;
  },
  async synchroniser() {
    if (!this.serveur || this._envoi) return;
    if (this._file.length) { this._pomper(); return; }
    try {
      const r = await this._demander("GET");
      this.enLigne = true;
      if (this._file.length || this._envoi) return;
      if (r.donnees === null || (r.donnees && r.donnees.version !== DONNEES_VERSION)) { this.lire(); this._file.push({ remplace: JSON.parse(JSON.stringify(this._cache)) }); this._pomper(); return; }
      if (r.donnees) this._adopter(r.rev, r.donnees);
    } catch (e) { this.enLigne = false; }
  },
};

if (Donnees.serveur) {
  Donnees.synchroniser();
  setInterval(() => Donnees.synchroniser(), 1500);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) Donnees.synchroniser(); });
}

window.addEventListener("storage", e => { if (e.key === DONNEES_CLE && !Donnees.serveur) { Donnees._cache = null; document.dispatchEvent(new CustomEvent("donnees-modifiees")); } });

const Perso = {
  lire(cle, defaut) { try { const v = localStorage.getItem("cycleup-perso-" + cle); return v === null ? defaut : JSON.parse(v); } catch (e) { return defaut; } },
  ecrire(cle, v) { try { localStorage.setItem("cycleup-perso-" + cle, JSON.stringify(v)); } catch (e) {} },
  mesIdees() { return this.lire("mes-idees", []); },
  noterIdee(id) { const l = this.lire("mes-idees", []); if (!l.includes(id)) { l.push(id); this.ecrire("mes-idees", l); } },
  tamponner(id) {
    const t = this.lire("tampons", {});
    if (t[id]) return false;
    t[id] = new Date().toISOString();
    this.ecrire("tampons", t);
    document.dispatchEvent(new CustomEvent("tampon", { detail: id }));
    return true;
  },
};

const Outils = {
  echapper(s) { return String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); },
  dateCourte(iso) { if (!iso) return ""; const d = new Date(iso + (iso.length === 10 ? "T12:00:00" : "")); return d.toLocaleDateString(LANGUE === "es" ? "es-ES" : "fr-FR", { day: "numeric", month: "short" }); },
  dateLongue(iso) { if (!iso) return ""; const d = new Date(iso + "T12:00:00"); return d.toLocaleDateString(LANGUE === "es" ? "es-ES" : "fr-FR", { weekday: "long", day: "numeric", month: "long" }); },
  nombre(n) { return Number(n).toLocaleString("fr-FR"); },
  km(n) { return String(n).padStart(6, "0").replace(/(\d{3})(\d{3})/, "$1 $2"); },
  telecharger(nom, contenu, type) {
    const blob = contenu instanceof Blob ? contenu : new Blob([contenu], { type: type || "text/plain;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = nom;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  },
  annoncer(texte) {
    let z = document.getElementById("annonce");
    if (!z) { z = document.createElement("div"); z.id = "annonce"; z.className = "toast"; z.setAttribute("role", "status"); document.body.appendChild(z); }
    z.textContent = texte;
    z.classList.add("visible");
    clearTimeout(z._t);
    z._t = setTimeout(() => z.classList.remove("visible"), 3500);
  },
  total(v) { return v.accord + v.hesite + v.contre; },
};
