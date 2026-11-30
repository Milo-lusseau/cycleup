const QUESTION_SOUTENANCE = { id: "qs", texte: "Prendriez-vous la Rosalie pour aller de Tarbes à Bagnères ?", texte_es: "¿Tomaría la Rosalie para ir de Tarbes a Bagnères?" };

const PITCH_PARTIES = [
  { n: 0, num: "0", titre: "Avant de commencer", qui: "", s: 0 },
  { n: 1, num: "1", titre: "Les commanditaires", qui: "Kenzo", s: 30 },
  { n: 2, num: "2", titre: "Le sujet", qui: "Kenzo", s: 35 },
  { n: 3, num: "3", titre: "Les buts : informer, collaborer, innover", qui: "Lisa", s: 55 },
  { n: 4, num: "4.1", titre: "Notre réponse · le plan de com", qui: "Gabriel", s: 50 },
  { n: 5, num: "4.2", titre: "Notre réponse · la charte graphique", qui: "Gabriel", s: 35 },
  { n: 6, num: "4.3", titre: "Notre réponse · le site : les interactions", qui: "Lino", s: 75 },
  { n: 7, num: "4.4", titre: "Notre réponse · le site : la data", qui: "Milo", s: 45 },
  { n: 8, num: "5", titre: "Conclusion", qui: "Lisa", s: 35 },
  { n: 9, num: "+", titre: "Annexes, si le jury pose la question", qui: "Toute l'équipe", s: 0, annexe: true },
];

const DIAPOS = [
  { id: "couverture", partie: 0, etape: 0, titre: "Couverture", notes: "Affichée pendant l'installation. Ouvrez cet écran en plein écran (touche F) sur le vidéoprojecteur, puis passez à la suite quand le jury est prêt." },
  { id: "commanditaires", partie: 1, etape: 1, titre: "Les commanditaires", notes: "KENZO · 30 s. « Bonjour, nous sommes le groupe 9 composé de Lisa, Milo, Gabriel, Lino et moi-même. Notre commanditaire, c'est l'UTTOP, l'Université de Technologie Tarbes Occitanie Pyrénées. Elle porte Cycle'Up Pyrénées, un projet européen de 2026 à 2029, financé par le programme Interreg POCTEFA avec des partenaires français et espagnols. Il concerne trois communes : Tarbes, Bagnères-de-Bigorre et Boltaña, en Aragon. »" },
  { id: "sujet", partie: 2, etape: 1, titre: "Le sujet", notes: "KENZO · 35 s. « Notre sujet, c'est d'animer le débat public sur les mobilités. Entre Tarbes et Bagnères, il y a 22 kilomètres, et hors des villes, la voiture fait la plupart des trajets. Cycle'Up veut développer le vélo et les vélis, ces petits véhicules électriques. Mais avant de proposer, il faut écouter. On nous a demandé trois livrables : un site de concertation, la Rosalie habillée et une campagne de communication. Lisa va vous dire ce qu'on cherchait à faire. »" },
  { id: "buts", partie: 3, etape: 1, titre: "Informer, collaborer, innover", notes: "LISA · 20 s. « Nos buts tiennent en trois verbes. Informer : expliquer le projet là où les gens passent. Collaborer : récolter l'avis de tout le monde, pas seulement des habitués. Innover : inventer une concertation qu'on n'a jamais vue. »" },
  { id: "zero", partie: 3, etape: 1, titre: "0 sur 6", notes: "LISA · 15 s. « Collaborer, c'est le plus dur : sur les six personnes que nous avons interrogées, aucune n'avait jamais donné son avis sur un projet de sa commune. L'une nous a dit : je ne donne plus mon avis, parce qu'après je suis harcelée. Avant de parler vélo, il faut donc donner confiance. »" },
  { id: "personas", partie: 3, etape: 1, titre: "Trois personas", notes: "LISA · 20 s. « Nous pensons à trois personnes. Léa, 24 ans, ne sort plus le soir parce que sa rue est mal éclairée. Martine et Gérard marchent entre deux villes et refusent de laisser leurs coordonnées. Hugo, 20 ans, veut voter en dix secondes entre deux cours. »" },
  { id: "rideau", partie: 4, etape: 1, titre: "C'est quoi notre réponse ?", imprimer: false, notes: "GABRIEL · 3 s. Silence, rideau fermé. « Alors, c'est quoi notre réponse ? » Passez : le rideau s'ouvre et le drap s'envole sur tous les écrans." },
  { id: "devoilement", partie: 4, etape: 2, titre: "La Rosalie se dévoile", notes: "GABRIEL · 15 s. « La voici : la Rosalie. Un véhicule à pédales de quatre places, qui vient jusque dans votre commune. Quatre places, quatre façons de participer : je vote, je signale, je propose, je raconte. C'est le cœur de notre plan de communication. »" },
  { id: "campagne", partie: 4, etape: 2, titre: "Une seule histoire partout", notes: "GABRIEL · 20 s. « On raconte une seule histoire, partout. Avant la tournée, l'affiche « Qui roule là ? ». Pendant, « Prochain arrêt : Rosalie », avec son QR code. Après, le flyer « Destination 2040 », qui rapporte les résultats. »" },
  { id: "mockups", partie: 4, etape: 2, titre: "La Rosalie s'invite partout", notes: "GABRIEL · 12 s. « Et pour que l'histoire continue chez les gens : t-shirts de l'équipage, tote bags et mugs pour les relais, avec un seul slogan : chaque avis fait avancer la Rosalie. »" },
  { id: "charte", partie: 5, etape: 2, titre: "La charte graphique", notes: "GABRIEL · 25 s. « Notre charte s'inspire de la signalétique de montagne : des panneaux qu'on lit de loin. Six couleurs, chacune avec un rôle : le vert sapin pour la marque, le jaune col pour les actions, le rouge brique pour les alertes. Trois polices : Anton pour les titres, Space Mono pour les kilomètres, et Atkinson Hyperlegible, dessinée pour les personnes malvoyantes. »" },
  { id: "maquette", partie: 5, etape: 2, titre: "Du papier à l'écran", notes: "GABRIEL · 10 s. « Du zoning papier au site final, trois choses n'ont jamais bougé : la route, le compteur et la Rosalie. Lino va vous montrer le site, en direct. »" },
  { id: "site", partie: 6, etape: 2, titre: "Les interactions du site", notes: "LINO · 15 s. « Notre troisième réponse, c'est le site. Tout s'y fait en un geste : voter, signaler, proposer, régler l'affichage. Plutôt que des captures, on vous le montre en direct. » Passez : le site s'ouvre en plein écran." },
  { id: "demo", partie: 6, etape: 2, titre: "Le site en direct", notes: "LINO · 60 s. Le site s'ouvre en plein écran. 1. Accueil (10 s) : « La Rosalie roule sur la route du trajet : chaque avis la fait avancer d'un kilomètre. » 2. Cliquez « Donner mon avis », choisissez un jeton (15 s) : « Un geste, sans compte : le compteur vient de passer d'un kilomètre. » 3. Menu « La carte » (10 s) : « Ici on signale une rue sombre ou une idée, au bon endroit. » 4. Menu « La Rosalie », « Soulever le drap », faites-la tourner (15 s) : « Le modèle 3D de Lino : on clique sur le toit ou un siège pour proposer une idée, et son compteur affiche les vrais kilomètres. » 5. Réglages en haut à droite (10 s) : thème sombre, version simplifiée, espagnol. « Milo, et ces données, on en fait quoi ? » Cliquez « Diapo suivante » en bas à droite." },
  { id: "data", partie: 7, etape: 2, titre: "La data du site", notes: "MILO · 45 s. « L'avis que Lino vient de donner est déjà une donnée. Le site collecte les votes et leur canal, les points noirs sur la carte, les idées et les kilomètres. Les résultats sont calculés à poids égal : en ligne, à bord de la Rosalie et au téléphone, chaque canal compte pour un tiers, pour que les personnes sans internet pèsent autant que les autres. Il ne collecte jamais ni nom, ni e-mail, ni traceur. Et on montre ce que deviennent les avis : promis, en test, fait, avec une date. C'est notre réponse à « les élus font semblant ». Lisa, pour conclure. »" },
  { id: "bilan", partie: 8, etape: 4, titre: "Le bilan", notes: "LISA · 25 s. « Pour conclure : l'enquête a changé notre sujet. On ne demande plus « aimez-vous le vélo ? », mais « qu'est-ce qui vous empêche de vous déplacer ? ». Si c'était à refaire, nous irions plus tôt interroger hors de Tarbes, à Boltaña et dans les villages. Prochaine étape : une vraie tournée test, de Tarbes à Bagnères. »" },
  { id: "merci", partie: 8, etape: 5, titre: "Merci", notes: "LISA · 10 s. « Chaque avis fait avancer la Rosalie : c'est tout le sens de notre projet. Merci ! Avez-vous des questions ? »" },
  { id: "enseignements", partie: 9, etape: 5, titre: "Annexe · Ce que disent les habitants", notes: "Annexe : à montrer si le jury demande d'où viennent nos choix. Quatre enseignements de l'enquête, un exemple chacun." },
  { id: "benchmark", partie: 9, etape: 5, titre: "Annexe · Benchmark et décisions", notes: "Annexe : trois sites analysés avec la grille, ce qu'on a gardé, ce qu'on a changé grâce à l'enquête." },
  { id: "tests", partie: 9, etape: 5, titre: "Annexe · Comment on a testé", notes: "Annexe : 3 étudiants ont testé le site, filmés, en parlant à voix haute, sans aide. Le vote, la version simplifiée, l'espagnol et le thème : 3 sur 3. Ce qui coince : la carte (prise pour une image) et le badge du carnet. Et les 3 donnent un avis positif à la fin." },
  { id: "corrections", partie: 9, etape: 5, titre: "Annexe · Ce qu'on a corrigé", notes: "Annexe : la remarque la plus forte vient du testeur 3 : l'en-tête était trop chargé. On a corrigé ce qu'on pouvait avant le rendu : menu sur une ligne, mot « Carnet » sur le badge, consigne sur la carte. Il reste une préconisation : regrouper toutes les façons de participer sur une seule page." },
];

const PITCH_DEFAUT = {
  version: 2,
  duree: 6,
  sus: null,
  sessions: 3,
  reussite: null,
  positifs: "3/3",
  citation: "Le site a l'air hyper complet, mais il y a beaucoup trop d'informations dans le header.",
  taches: [
    { tache: "Donner son avis", score: "3/3" },
    { tache: "Version simplifiée", score: "3/3" },
    { tache: "Passer en espagnol", score: "3/3" },
    { tache: "Changer le thème", score: "3/3" },
    { tache: "Utiliser la carte", score: "1/2" },
    { tache: "Comprendre le carnet", score: "1/3" },
  ],
  problemes: [
    { probleme: "En-tête trop chargé : « dès que tu arrives, ça te perd »", testeurs: "1", gravite: "gênant", correction: "Menu sur une ligne, réglages en icônes avec infobulle", fait: true },
    { probleme: "Le badge « 0/6 » du carnet n'est pas compris", testeurs: "2", gravite: "gênant", correction: "Le mot « Carnet » écrit dans le badge", fait: true },
    { probleme: "La carte semble décorative", testeurs: "1", gravite: "gênant", correction: "Consigne « La carte est interactive : touchez un rond… »", fait: true },
    { probleme: "Bouton thème et bouton pause ambigus", testeurs: "1", gravite: "mineur", correction: "« Passer en clair / sombre » et infobulles", fait: true },
    { probleme: "Trop d'entrées pour participer", testeurs: "1", gravite: "gênant", correction: "Préconisation : une seule page « Participer »", fait: false },
  ],
  marche: [
    "L'enquête a changé notre sujet : on ne demande plus « aimez-vous le vélo ? », mais « qu'est-ce qui vous empêche de vous déplacer ? »",
    "Une seule histoire partout : la Rosalie, du flyer jusqu'au site",
    "Un site complet qui fonctionne même sans internet, avec son espace équipe",
  ],
  autrement: [
    "Interroger hors de Tarbes : villages, Boltaña, personnes à mobilité réduite",
    "Faire tester une maquette papier dès la première semaine",
    "Valider l'habillage de la Rosalie plus tôt pour lancer la communication",
  ],
  suite: "Prochaine étape : une vraie tournée test, de Tarbes à Bagnères.",
};

function pitchReglages(d) {
  const brut = (d && d.pitch) || {};
  const p = brut.version === PITCH_DEFAUT.version ? brut : Object.fromEntries(Object.entries(brut).filter(([k]) => !["sus", "sessions", "reussite", "citation", "problemes", "taches", "positifs"].includes(k)));
  const r = { ...PITCH_DEFAUT };
  Object.keys(PITCH_DEFAUT).forEach(k => { if (p[k] !== undefined && p[k] !== null && p[k] !== "") r[k] = p[k]; });
  if (p.sus === 0) r.sus = 0;
  return r;
}

function pitchBudget(partie, duree) { return Math.round(PITCH_PARTIES[partie].s * (duree || 6) / 6); }

function appliquerEtape(d, n) {
  const s = d.soutenance;
  if (n > 0 && !s.debut) s.debut = new Date().toISOString();
  if (n === 1) d.parametres.devoile = false;
  if (n >= 2) d.parametres.devoile = true;
  let qs = d.questions.find(q => q.id === QUESTION_SOUTENANCE.id);
  if (n === 3) {
    if (!qs) { qs = { ...QUESTION_SOUTENANCE, etat: "prete", fin: new Date(Date.now() + 86400000).toISOString().slice(0, 10), votes: { accord: 0, hesite: 0, contre: 0 }, bord: 0, canaux: { site: { accord: 0, hesite: 0, contre: 0 }, bord: { accord: 0, hesite: 0, contre: 0 }, telephone: { accord: 0, hesite: 0, contre: 0 } } }; d.questions.push(qs); }
    const active = d.questions.find(q => q.etat === "en-ligne" && q.id !== qs.id);
    if (active) { s.avant = active.id; active.etat = "prete"; }
    qs.etat = "en-ligne"; s.questionId = qs.id;
    if (!s.kmVote) s.kmVote = d.km;
  }
  if (n >= 4 && qs) qs.etat = "close";
  if (n <= 2 && qs && qs.etat === "en-ligne") { qs.etat = "prete"; const av = d.questions.find(q => q.id === s.avant); if (av) av.etat = "en-ligne"; }
  if (n === 0) { const av = d.questions.find(q => q.id === s.avant); if (av && !d.questions.some(q => q.etat === "en-ligne")) av.etat = "en-ligne"; s.debut = null; s.kmVote = null; }
  s.etape = n; s.depuis = Date.now();
}

function allerDiapo(n) {
  n = Math.max(0, Math.min(DIAPOS.length - 1, n));
  Donnees.modifier(d => {
    const s = d.soutenance, cible = DIAPOS[n];
    const avant = DIAPOS[s.diapo || 0];
    if (cible.etape !== s.etape) appliquerEtape(d, cible.etape);
    if (!avant || avant.partie !== cible.partie) s.debutPartie = Date.now();
    if (n === 0) { s.debut = null; s.debutPartie = null; }
    s.diapo = n;
  });
}
