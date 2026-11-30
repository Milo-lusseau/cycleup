const Pitch = (() => {
  const E = s => Outils.echapper(s);
  let base = "";

  const UTTOP = ["#47D995", "#F5D736", "#586CDC", "#FE99D4"];
  const EQUIPE = [
    { nom: "Kenzo", role: "Coordination, communication, tests" },
    { nom: "Lisa", role: "Coordination, communication, tests" },
    { nom: "Milo", role: "Intégration HTML, CSS et JavaScript" },
    { nom: "Gabriel", role: "Maquette mobile, supports, mockups" },
    { nom: "Lino", role: "Rosalie 3D, making of" },
  ];

  function img(nom, alt, cls) { return `<img src="${base}img/pitch/${nom}" alt="${E(alt)}"${cls ? ` class="${cls}"` : ""}>`; }
  function montagnes(couleur, opacite) {
    let lignes = "";
    for (let k = 0; k < 9; k++) {
      const y = 760 + k * 34, a = 120 - k * 9;
      let d = `M0 ${y}`;
      for (let x = 0; x <= 1920; x += 60) d += ` L${x} ${(y - a * Math.abs(Math.sin(x / 260 + k * .7)) - a * .6 * Math.abs(Math.sin(x / 97 + k))).toFixed(0)}`;
      lignes += `<path d="${d}" fill="none" stroke="${couleur}" stroke-width="1.4" opacity="${(opacite * (1 - k / 11)).toFixed(2)}"/>`;
    }
    return `<svg class="diapo__montagnes" viewBox="0 0 1920 1080" preserveAspectRatio="none" aria-hidden="true">${lignes}</svg>`;
  }
  function eclats(variante) {
    const v = variante || 0;
    return `<span class="eclat eclat--a" style="background:${UTTOP[v % 4]}"></span><span class="eclat eclat--b" style="background:${UTTOP[(v + 2) % 4]}"></span>`;
  }
  function route(n) {
    const parties = PITCH_PARTIES.slice(1).filter(p => !p.annexe), partie = Math.min(DIAPOS[n].partie, parties.length);
    const dans = DIAPOS.filter(x => x.partie === DIAPOS[n].partie), rang = dans.indexOf(DIAPOS[n]);
    const k = partie === 0 ? 0 : PITCH_PARTIES[DIAPOS[n].partie].annexe ? 1 : (partie - 1 + (rang + 1) / (dans.length + 1)) / parties.length;
    return `<div class="route" aria-hidden="true"><div class="route__fait" style="width:${(k * 100).toFixed(1)}%"></div>${parties.map((p, i) => `<span class="route__borne${p.n <= partie ? " route__borne--passee" : ""}${p.num.length > 1 ? " route__borne--sous" : ""}" style="left:${(i / parties.length * 100).toFixed(1)}%">${p.num}</span>`).join("")}<span class="route__jeton" style="left:${(k * 100).toFixed(1)}%"></span></div>`;
  }
  function pied(n, clair) {
    return `<footer class="diapo__pied${clair ? " diapo__pied--clair" : ""}"><span class="diapo__num">${String(n).padStart(2, "0")}</span><span class="diapo__marque">Cycle'Up · SAÉ 301 · Groupe 9</span>${route(n)}<img class="diapo__uttop" src="${base}img/pitch/${clair ? "uttop-blanc" : "uttop"}.png" alt="Université de Technologie Tarbes Occitanie Pyrénées"></footer>`;
  }
  function cadre(n, contenu, opts) {
    const o = opts || {}, p = PITCH_PARTIES[DIAPOS[n].partie];
    return `<section class="diapo diapo--std ${o.cls || ""}" data-diapo="${DIAPOS[n].id}">
      <aside class="diapo__bande"><span class="diapo__partie${p.num.length > 1 ? " diapo__partie--sous" : ""}" data-a>${p.num}</span><p class="diapo__ptitre" data-a>${E(p.titre)}</p><p class="diapo__qui" data-a><span>Présenté par</span>${E(p.qui)}</p>${eclats(p.n)}</aside>
      <div class="diapo__corps">${contenu}</div>${pied(n)}</section>`;
  }
  function tete(sur, titre) { return `<p class="diapo__sur" data-a>${E(sur)}</p><h2 class="diapo__titre" data-a>${titre}</h2>`; }

  const R = {
    couverture(n, d) {
      return `<section class="diapo diapo--couverture" data-diapo="couverture">${montagnes("#7FB3D5", .55)}
        <div class="couv__gauche">${img("uttop-blanc.png", "Université de Technologie Tarbes Occitanie Pyrénées", "couv__uttop")}<p>BUT MMI · 2<sup>e</sup> année<br>SAÉ 301 · Design UX/UI</p></div>
        <div class="couv__droite"><img class="couv__logo" src="${base}img/logo-cycleup-clair.svg" alt="Cycle'Up" data-a>
          <h1 data-a>Chaque avis fait avancer la Rosalie</h1>
          <p class="couv__sous" data-a>Un dispositif pour animer le débat public sur nos mobilités, entre Tarbes et Bagnères-de-Bigorre</p>
          <p class="couv__equipe" data-a><strong>Groupe 9</strong> · ${EQUIPE.map(m => m.nom).join(" · ")}</p>
          <p class="couv__date" data-a>Vendredi 13 novembre 2026</p></div>
        ${eclats(0)}<span class="eclat eclat--c"></span></section>`;
    },
    rideau(n) {
      return `<section class="diapo diapo--nuit diapo--rideau" data-diapo="rideau"><div class="rideau rideau--g"></div><div class="rideau rideau--d"></div>
        <div class="rideau__texte"><p class="diapo__sur" data-a>Partie 4 · Notre réponse</p><h1 data-a><span>C'est quoi</span><span>notre réponse ?</span></h1><img src="${base}img/logo-cycleup-clair.svg" alt="Cycle'Up" data-a></div></section>`;
    },
    devoilement(n, d, o) {
      const statique = img("rosalie-3d.png", "La Rosalie, modèle 3D de Lino", "devoile__img");
      return `<section class="diapo diapo--nuit diapo--devoile" data-diapo="devoilement"><div class="devoile__r3d" data-pitch-3d>${statique}</div>
        ${o.statique ? "" : `<div class="rideau rideau--g rideau--ouvre"></div><div class="rideau rideau--d rideau--ouvre"></div>`}
        <div class="devoile__texte"><p class="diapo__sur" data-a>Voici</p><h1 data-a>La Rosalie</h1>
          <p class="devoile__phrase" data-a>Cycle'Up fait parler les habitants de leurs trajets, là où ils passent : sur la route, à bord de la Rosalie et en ligne.</p>
          <ul class="devoile__puces" data-a><li><strong>4</strong>places</li><li><strong>4</strong>façons de participer</li><li><strong>22</strong>km de Tarbes à Bagnères</li></ul></div>
        <p class="devoile__credit" data-a>Modèle 3D de Lino · version finale · 1 473 pièces</p>${pied(n, true)}</section>`;
    },
    commanditaires(n) {
      const C = [
        ["UTTOP", "Université de Technologie Tarbes Occitanie Pyrénées : elle porte le projet et nous le confie.", "uttop"],
        ["Interreg POCTEFA", "Le programme européen de coopération entre la France, l'Espagne et l'Andorre : il finance.", "eu"],
        ["Cycle'Up Pyrénées", "Le projet de recherche 2026-2029 : développer le vélo et les « vélis », petits véhicules électriques.", "cu"],
      ];
      return cadre(n, `${tete("Qui nous commande ce travail ?", "Un projet européen,<br>trois communes")}
        <div class="cmd">
          <ul class="cmd__liste">${C.map((c, i) => `<li data-a><span class="cmd__pastille cmd__pastille--${c[2]}">${c[2] === "uttop" ? img("uttop.png", "UTTOP") : c[2] === "eu" ? "<b>EU</b>" : `<img src="${base}img/logo-cycleup.svg" alt="">`}</span><div><strong>${c[0]}</strong><p>${E(c[1])}</p></div></li>`).join("")}</ul>
          <div class="cmd__terr" data-a>
            <p class="carte-terr"><span>Tarbes</span><i></i><span>Bagnères</span><i></i><span>Boltaña</span></p>
            <ul class="cmd__chiffres"><li><strong>44 399</strong>habitants à Tarbes</li><li><strong>7 114</strong>à Bagnères-de-Bigorre</li><li><strong>≈ 1 100</strong>à Boltaña, en Aragon</li><li><strong>22 km</strong>entre Tarbes et Bagnères</li></ul>
          </div>
        </div>
        <p class="source" data-a>Sources : Insee, INE · état de l'art du groupe 9.</p>`);
    },
    sujet(n) {
      return cadre(n, `${tete("Le sujet", "Animer le débat public<br>sur nos mobilités")}
        <div class="equipe">
          <div class="equipe__brief" data-a>
            <p class="gros">Cycle'Up est un projet de recherche France–Espagne. Notre mission : un dispositif qui donne envie aux habitants de parler de leurs déplacements.</p>
            <p class="carte-terr"><span>Tarbes</span><i></i><span>Bagnères-de-Bigorre</span><i></i><span>Boltaña</span></p>
            <ul class="livrables"><li><b>1</b>Un site de concertation</li><li><b>2</b>La Rosalie habillée</li><li><b>3</b>Une campagne de communication</li></ul>
          </div>
          <ul class="equipe__liste">${EQUIPE.map((m, i) => `<li data-a><span class="equipe__init" style="background:${["#F2B705", "#C8462B", "#1F4D3A", "#9DB8C9", "#586CDC"][i]}">${m.nom[0]}</span><div><strong>${m.nom}</strong><span>${m.role}</span></div></li>`).join("")}</ul>
        </div>`);
    },
    buts(n) {
      const B = [
        ["Informer", "#1F4D3A", "Expliquer le projet et les mobilités possibles, là où les gens passent.", ["Affiches, flyer, réseaux", "La Rosalie qui s'arrête dans la commune", "Le site : comprendre en 1 minute"], "2 000", "visiteurs le premier mois"],
        ["Collaborer", "#C8462B", "Récolter les avis de tout le monde, pas seulement des habitués.", ["Vote en un geste, sans compte", "En ligne, à bord, au téléphone", "Résultats à poids égal"], "500", "contributions, dont 1/3 hors ligne"],
        ["Innover", "#586CDC", "Un dispositif qu'on n'a jamais vu : la concertation qui roule.", ["La Rosalie, média roulant", "Le site qui avance avec chaque avis", "La Rosalie 3D qu'on annote"], "300", "personnes rencontrées à bord"],
      ];
      return cadre(n, `${tete("Les buts", "Informer, collaborer, innover")}
        <div class="buts">${B.map((b, i) => `<article class="but" data-a style="--c:${b[1]}"><p class="but__num">${i + 1}</p><h3>${b[0]}</h3><p class="but__phrase">${E(b[2])}</p><ul>${b[3].map(x => `<li>${E(x)}</li>`).join("")}</ul><p class="but__cible"><strong>${b[4]}</strong>${E(b[5])}</p></article>`).join("")}</div>
        <p class="source" data-a>Cibles indicatives tirées de notre plan de communication.</p>`);
    },
    personas(n) {
      const P = [
        { nom: "Léa, 24 ans", type: "Cible 1", tag: "La piétonne qui rentre trop tôt", cit: "À partir de 18 h, je ne vais même plus faire les courses.", besoin: "Signaler en 10 secondes une rue où elle ne se sent pas en sécurité, sans donner son nom.", c: "#C8462B" },
        { nom: "Martine et Gérard, 68 et 71 ans", type: "Cible 2", tag: "Les marcheurs entre deux villes", cit: "Je ne donne plus mon avis, parce qu'après je suis harcelée.", besoin: "Donner leur avis sans laisser de coordonnées : à bord de la Rosalie ou par téléphone.", c: "#1F4D3A" },
        { nom: "Hugo, 20 ans", type: "Secondaire", tag: "Le pendulaire à moto", cit: "Le covoiturage, c'est incroyable vu le prix de l'essence… mais les gens que je connais n'en font pas.", besoin: "Un vote ultra-rapide entre deux cours, et la preuve que d'autres font le même trajet.", c: "#586CDC" },
      ];
      return cadre(n, `${tete("Pour qui ?", "Trois personnes, trois freins")}
        <div class="personas">${P.map(p => `<article class="persona" data-a style="--c:${p.c}"><p class="persona__type">${p.type}</p><h3>${p.nom}</h3><p class="persona__tag">« ${p.tag} »</p><blockquote>${E(p.cit)}</blockquote><p class="persona__besoin"><span>Ce que Cycle'Up lui offre</span>${E(p.besoin)}</p></article>`).join("")}</div>
        <p class="source" data-a>Construits à partir de 5 entretiens semi-directifs (6 personnes), menés à Tarbes les 4 et 5 novembre.</p>`);
    },
    zero(n) {
      return cadre(n, `<div class="zero">
        <div class="zero__chiffre" data-a><span>0</span><small>sur 6</small></div>
        <div class="zero__texte"><p class="diapo__sur" data-a>L'enquête</p><h2 class="diapo__titre" data-a>n'avait jamais donné son avis</h2>
          <p class="gros" data-a>sur un projet de sa commune. Et chacun a sa raison :</p>
          <ul class="citations"><li data-a>« Je ne donne plus mon avis, parce qu'après je suis harcelée. »</li><li data-a>« Les élus font semblant de dire oui… mais on attend toujours. »</li><li data-a>« Non, je n'ai jamais rien proposé. »</li></ul>
          <p class="conclusion" data-a>Avant de parler vélo, le site doit d'abord donner confiance.</p></div></div>`);
    },
    enseignements(n) {
      const T = [
        ["La peur avant la distance", "Léa habite à 5 minutes de tout, mais prend sa voiture le soir : la rue est mal éclairée."],
        ["La liberté avant tout", "3 personnes sur 6 refusent le covoiturage, même pour économiser : « j'aime être libre »."],
        ["La météo décide", "Orage à moto, froid du matin, nuit d'hiver : les choix changent avec la saison et l'heure."],
        ["Un canal par personne", "Téléphone, sur place, réseaux sociaux, site : personne ne veut donner son avis de la même façon."],
      ];
      return cadre(n, `${tete("Interviews et état de l'art", "Ce que disent les habitants")}
        <div class="tuiles4">${T.map((t, i) => `<div class="tuile4" data-a><span>${i + 1}</span><h3>${t[0]}</h3><p>${t[1]}</p></div>`).join("")}</div>
        <div class="chiffres-terr" data-a><p><strong>44 399</strong>habitants à Tarbes</p><p><strong>7 114</strong>à Bagnères-de-Bigorre</p><p><strong>22 km</strong>entre les deux</p><p><strong>80 %</strong>des trajets en voiture hors des villes</p></div>
        <p class="source" data-a>Sources : Insee 2023, INE 2025, enquête nationale mobilité (SDES, chiffre national 2019).</p>`);
    },
    benchmark(n) {
      const S = [["TLP Mobilités", "Tarbes-Lourdes", 15], ["TBM", "Bordeaux", 16.5], ["Île-de-France Mobilités", "Paris", 17]];
      const D = [["Peur du démarchage", "Vote anonyme : ni nom, ni e-mail, ni rappel"], ["« Ils font semblant »", "Page Résultats : promis, en test, fait, avec une date"], ["Un canal par personne", "En ligne, à bord, au téléphone : chacun compte pour un tiers"], ["La peur le soir", "« Point noir » sur la carte, pour signaler une rue"]];
      return cadre(n, `${tete("Benchmark", "Ce qu'on a gardé, ce qu'on a changé")}
        <div class="bench">
          <div class="bench__sites" data-a><h3>3 sites notés avec la grille</h3>${S.map(s => `<div class="bench__site"><p><strong>${s[0]}</strong><span>${s[1]}</span></p><div class="barre"><i style="width:${s[2] / 20 * 100}%"></i></div><b>${String(s[2]).replace(".", ",")}/20</b></div>`).join("")}
            <p class="bench__garde"><strong>On garde</strong> l'action dès l'accueil, les étapes illustrées, la carte.</p><p class="bench__evite"><strong>On évite</strong> les rubriques à rallonge et les pages trop denses.</p></div>
          <div class="bench__decisions" data-a><h3>L'enquête change le site</h3><ul>${D.map(x => `<li><span>${x[0]}</span><i>→</i><strong>${x[1]}</strong></li>`).join("")}</ul></div>
        </div>`);
    },
    maquette(n) {
      return cadre(n, `${tete("Maquettage", "Du papier à l'écran")}
        <div class="etapes-maq">
          <figure data-a>${img("zoning.jpg", "Zoning papier de la page d'accueil")}<figcaption><b>1</b>Zoning papier</figcaption></figure><span class="fleche" data-a>→</span>
          <figure data-a>${img("maquette.jpg", "Maquette UI de la page d'accueil")}<figcaption><b>2</b>Maquette UI · semaine 1</figcaption></figure><span class="fleche" data-a>→</span>
          <figure data-a class="maq-final">${img("accueil.jpg", "Page d'accueil du site final")}<figcaption><b>3</b>Le site · semaine 2</figcaption></figure>
          <figure data-a class="maq-tel">${img("mobile-accueil.jpg", "Page d'accueil sur téléphone")}</figure>
        </div>
        <p class="conclusion" data-a>Ce qui n'a jamais bougé : la route, le compteur kilométrique et la Rosalie.</p>`);
    },
    charte(n) {
      const C = [["Crème papier", "#F3EDE0", "Fonds"], ["Vert sapin", "#1F4D3A", "Marque, titres"], ["Jaune col", "#F2B705", "Actions"], ["Rouge brique", "#C8462B", "Alertes"], ["Bleu brume", "#9DB8C9", "Ciel, calme"], ["Encre", "#17201B", "Texte"]];
      return cadre(n, `${tete("Identité visuelle", "La signalétique de montagne")}
        <div class="charte">
          <div class="charte__logo" data-a><img src="${base}img/logo-cycleup.svg" alt="Logo Cycle'Up"><p>Le vélo dessine les lettres « CY », l'apostrophe reprend le jaune col.</p></div>
          <div class="charte__droite">
            <ul class="nuances" data-a>${C.map(c => `<li><span style="background:${c[1]}"></span><strong>${c[0]}</strong><code>${c[1]}</code><em>${c[2]}</em></li>`).join("")}</ul>
            <div class="polices" data-a><p class="p-anton">ANTON<span>Titres et panneaux</span></p><p class="p-atk">Atkinson Hyperlegible<span>Texte courant · conçue pour les personnes malvoyantes</span></p><p class="p-mono">003 412 km<span>Space Mono · chiffres et bornes</span></p></div>
            <p class="panneau-ex" data-a>Contour encre 3 px, ombre décalée sans flou : comme un panneau découpé.</p>
          </div></div>`);
    },
    campagne(n) {
      return cadre(n, `${tete("La Rosalie personnalisée", "Une seule histoire partout")}
        <div class="campagne">
          <div class="campagne__rosalie" data-a>${img("rosalie-3d.png", "La Rosalie, modèle 3D de l'équipe")}<p>Le modèle 3D de l'équipe, au cœur de chaque support</p></div>
          <ol class="temps">
            <li data-a><span>Avant</span><strong>« Qui roule là ? »</strong>${img("affiche.jpg", "Affiche A3 La Rosalie arrive")}<em>Affiche A3</em></li>
            <li data-a><span>Pendant</span><strong>« Montez à bord »</strong>${img("prochain-arret.jpg", "Affiche Prochain arrêt Rosalie")}<em>Prochain arrêt : Rosalie</em></li>
            <li data-a><span>Après</span><strong>« Destination 2040 »</strong>${img("flyer.jpg", "Flyer billet pour 2040")}<em>Flyer billet pour 2040</em></li>
          </ol></div>`);
    },
    mockups(n) {
      const M = [["mockup-tshirt-ver2.jpg", "T-shirt de l'équipage"], ["mockup-totebag.jpg", "Tote bag des étapes"], ["mockup-mugs.jpg", "Mugs pour les relais"], ["relais.jpg", "Le relais de la Rosalie"]];
      return cadre(n, `${tete("Mockups de mise en situation", "La Rosalie s'invite partout")}
        <div class="mock">${M.map(m => `<figure data-a>${img(m[0], m[1])}<figcaption>${E(m[1])}</figcaption></figure>`).join("")}</div>
        <p class="conclusion" data-a>Un seul slogan, sur tous les supports : « Chaque avis fait avancer la Rosalie ».</p>`);
    },
    data(n, d) {
      const avis = d.questions.reduce((t, q) => t + Outils.total(q.votes), 0);
      const points = d.idees.filter(i => i.etat === "publiee").length;
      const C = [
        ["On collecte", ["Les votes et leur canal : en ligne, à bord, au téléphone", "Les points noirs placés sur la carte", "Les idées et les propositions sur la Rosalie", "Les kilomètres du compteur commun"]],
        ["On en fait", ["Des résultats à poids égal entre les trois canaux", "Une carte des rues à améliorer", "Un suivi public : promis, en test, fait, avec une date", "Des exports CSV pour les élus et les partenaires"]],
        ["On ne collecte jamais", ["Ni nom, ni e-mail, ni compte", "Ni traceur publicitaire", "Les noms cités dans un avis sont anonymisés par l'équipe", "Tout fonctionne aussi hors ligne"]],
      ];
      return cadre(n, `${tete("Le site · la data", "Chaque avis devient une donnée utile")}
        <div class="data">${C.map((c, i) => `<article class="data__col data__col--${i}" data-a><h3>${c[0]}</h3><ul>${c[1].map(x => `<li>${E(x)}</li>`).join("")}</ul></article>`).join("")}</div>
        <ul class="data__direct" data-a><li><strong>${Outils.nombre(avis)}</strong>avis</li><li><strong>${Outils.nombre(points)}</strong>idées et signalements publiés</li><li><strong>${Outils.nombre(d.km)}</strong>km au compteur</li><li><strong>3</strong>canaux à poids égal</li></ul>`);
    },
    tests(n, d) {
      const r = pitchReglages(d), sus = r.sus === null || r.sus === undefined ? null : Number(r.sus);
      const mention = sus === null ? "" : sus >= 80 ? "excellent" : sus >= 68 ? "au-dessus de la moyenne" : sus >= 51 ? "correct" : "à améliorer";
      return cadre(n, `${tete("Tests utilisateurs", "On a fait tester le site")}
        <div class="tests">
          <div class="tests__protocole" data-a>
            <p class="tests__sessions"><strong>${E(r.sessions)}</strong> sessions filmées<span>3 étudiants · 2 à 3 min chacun · à voix haute, sans aide</span></p>
            <h3>Ce qu'ils ont réussi</h3>
            <ul class="tests__taches">${(r.taches || []).map(t => `<li><span>${E(t.tache)}</span><b>${E(t.score)}</b></li>`).join("")}</ul>
            ${r.reussite !== null ? `<p class="tests__reussite"><strong>${E(r.reussite)} %</strong> des scénarios réussis sans aide</p>` : ""}
          </div>
          ${sus === null ? `<div class="sus" data-a>
            <h3>Leur avis à la fin</h3>
            <p class="sus__score">${E(r.positifs || "")}<small> positifs</small></p>
            <p class="sus__mention">« Franchement bon site »</p>
            <p class="source">La Rosalie en 3D, citée spontanément par les 3 testeurs. Vidéos : « 07 · Test 1 à 3 ».</p>
          </div>` : `<div class="sus" data-a>
            <h3>Score SUS</h3>
            <p class="sus__score">${Math.round(sus)}<small>/100</small></p>
            <p class="sus__mention">${mention}</p>
            <div class="sus__echelle"><i style="left:51%"></i><i style="left:68%"></i><i style="left:80%"></i><b style="left:${Math.max(0, Math.min(100, sus))}%"></b></div>
            <p class="sus__legende"><span style="left:51%">51</span><span style="left:68%">68</span><span style="left:80%">80</span></p>
            <p class="source">10 questions notées de 1 à 5, ramenées sur 100. Moyenne habituelle : 68.</p>
          </div>`}
        </div>`);
    },
    corrections(n, d) {
      const r = pitchReglages(d);
      return cadre(n, `${tete("Analyse des tests", "Ce qu'on a corrigé")}
        <table class="corr" data-a><thead><tr><th>Problème repéré</th><th>Gravité</th><th>Correction</th><th></th></tr></thead><tbody>
        ${r.problemes.slice(0, r.citation ? 4 : 5).map(p => `<tr><td>${E(p.probleme)}${p.testeurs ? `<small>${E(p.testeurs)} testeur${Number(p.testeurs) > 1 ? "s" : ""}</small>` : ""}</td><td><span class="grav grav--${E((p.gravite || "").normalize("NFD").replace(/[^a-z]/gi, "").toLowerCase())}">${E(p.gravite)}</span></td><td>${E(p.correction)}</td><td class="corr__fait">${p.fait ? "✓" : "…"}</td></tr>`).join("")}
        </tbody></table>
        ${r.citation ? `<blockquote class="verbatim" data-a>« ${E(r.citation)} »<span>testeur 3</span></blockquote>` : ""}`);
    },
    site(n) {
      const A = ["Voter en un geste, sans compte", "Signaler une rue sur la carte", "Cliquer sur la Rosalie 3D pour proposer", "Suivre la Rosalie en direct", "Thème clair / sombre, pause des animations", "Version simplifiée et espagnole", "Responsive, du téléphone au vidéoprojecteur", "Espace équipe et mode soutenance"];
      return cadre(n, `${tete("Le site · les interactions", "Participer en un geste")}
        <div class="site">
          <div class="site__ecrans">
            <figure class="nav" data-a><div class="nav__barre"><i></i><i></i><i></i></div>${img("accueil.jpg", "Accueil")}</figure>
            <figure class="pt" data-a>${img("balance.jpg", "Donner mon avis : la balance à poids égal")}<figcaption>Donner mon avis</figcaption></figure>
            <figure class="pt" data-a>${img("carte.jpg", "La carte des idées")}<figcaption>La carte</figcaption></figure>
            <figure class="pt" data-a>${img("garage.jpg", "La Rosalie en 3D")}<figcaption>La Rosalie 3D</figcaption></figure>
            <figure class="tel" data-a>${img("mobile-avis.jpg", "Donner son avis sur téléphone")}</figure>
          </div>
          <ul class="attendus" data-a>${A.map(a => `<li>${a}</li>`).join("")}</ul>
        </div>`);
    },
    demo(n) {
      return cadre(n, `${tete("Le site · en direct", "On vous le montre en vrai")}
        <div class="demo"><figure class="nav demo__ecran" data-a><div class="nav__barre"><i></i><i></i><i></i></div>${img("accueil.jpg", "Le site Cycle'Up")}</figure>
          <ol class="demo__etapes" data-a><li>L'accueil : la Rosalie avance d'1 km par avis</li><li>Donner son avis en un geste</li><li>Signaler une rue sur la carte</li><li>Faire tourner la Rosalie 3D</li><li>Thème, version simplifiée, espagnol</li></ol></div>`);
    },
    vote(n, d, o) {
      const q = d.questions.find(x => x.id === QUESTION_SOUTENANCE.id) || QUESTION_SOUTENANCE;
      return `<section class="diapo diapo--nuit diapo--vote" data-diapo="vote">
        <div class="vote__gauche"><p class="diapo__sur" data-a>Démo en direct · à vous !</p><h2 data-a>${E(q.texte)}</h2>
          <div class="urnes-p" data-urnes-p data-a>${[["accord", "Oui"], ["hesite", "J'hésite"], ["contre", "Non"]].map(([k, l]) => `<div class="urne-p urne-p--${k}" data-u="${k}"><div class="urne-p__verre"><div class="urne-p__niveau"></div><p class="urne-p__pc">0 %</p></div><p>${l} <b>0</b></p></div>`).join("")}</div>
          <p class="vote__total" data-a><strong data-vt>0</strong> votes · la Rosalie avance d'1 km par avis</p></div>
        <aside class="vote__qr" data-a><div class="vote__code" data-pitch-qr>${o.statique ? `<p>QR code affiché en direct pendant la soutenance</p>` : ""}</div><p class="vote__adresse" data-pitch-adresse></p><ol><li>Scannez</li><li>Choisissez un jeton</li><li>Regardez l'écran</li></ol></aside>
        ${pied(n, true)}</section>`;
    },
    verdict(n, d) {
      const q = d.questions.find(x => x.id === QUESTION_SOUTENANCE.id);
      const v = q ? q.votes : { accord: 0, hesite: 0, contre: 0 }, t = Outils.total(v), e = q ? poidsEgal(q) : { accord: 0 };
      const brut = t ? Math.round(v.accord / t * 100) : 0, egal = Math.round(e.accord || 0);
      const km = d.soutenance && d.soutenance.kmVote ? Math.max(0, d.km - d.soutenance.kmVote) : t;
      return `<section class="diapo diapo--nuit diapo--verdict" data-diapo="verdict"><div class="jetons-pluie" data-pluie></div>
        <p class="diapo__sur" data-a>Le verdict de la salle · ${Outils.nombre(t)} vote${t > 1 ? "s" : ""}</p><h2 data-a>${E((q || QUESTION_SOUTENANCE).texte)}</h2>
        ${t ? `<p class="verdict__pc" data-a><strong data-compte="${brut}">${brut} %</strong><span>disent oui</span></p>` : `<p class="verdict__pc" data-a><strong>?</strong><span>Le résultat s'affiche ici en direct, dès les premiers votes</span></p>`}
        <div class="verdict__comparer" data-a><p><span>Tous les avis</span><strong>${brut} %</strong></p><p><span>À poids égal</span><strong>${egal} %</strong><em>en ligne, à bord et au téléphone comptent chacun pour un tiers</em></p></div>
        <p class="verdict__km" data-a>Pendant ce pitch, la Rosalie a avancé de <strong>${Outils.nombre(km)} km</strong>.</p>${pied(n, true)}</section>`;
    },
    bilan(n, d) {
      const r = pitchReglages(d);
      return cadre(n, `${tete("Bilan de la SAÉ", "Ce qu'on retient")}
        <div class="bilan"><div class="bilan__col bilan__col--ok" data-a><h3>Ce qui a marché</h3><ul>${r.marche.map(x => `<li>${E(x)}</li>`).join("")}</ul></div>
          <div class="bilan__col bilan__col--autre" data-a><h3>Ce qu'on referait autrement</h3><ul>${r.autrement.map(x => `<li>${E(x)}</li>`).join("")}</ul></div></div>
        <p class="conclusion" data-a>${E(r.suite)}</p>`);
    },
    merci(n, d) {
      const avis = d.questions.reduce((t, q) => t + Outils.total(q.votes), 0);
      const idees = d.idees.filter(i => i.etat === "publiee").length + (d.ameliorations || []).filter(a => a.etat !== "attente" && a.etat !== "refusee").length;
      return `<section class="diapo diapo--nuit diapo--merci" data-diapo="merci">${montagnes("#9DB8C9", .35)}<div class="jetons-pluie" data-pluie></div>
        <h1 data-a>Merci !</h1>
        <ul class="merci__chiffres" data-a><li><strong data-compte="${d.km}">${Outils.nombre(d.km)}</strong><span>km parcourus ensemble</span></li><li><strong data-compte="${avis}">${Outils.nombre(avis)}</strong><span>avis donnés</span></li><li><strong data-compte="${idees}">${Outils.nombre(idees)}</strong><span>idées publiées</span></li></ul>
        <p class="merci__equipe" data-a>${EQUIPE.map(m => m.nom).join(" · ")}</p>
        <p class="merci__q" data-a>Des questions ?</p>${pied(n, true)}</section>`;
    },
  };

  function rendre(n, d, o) { return R[DIAPOS[n].id](n, d, o || {}); }

  return {
    set base(b) { base = b; },
    get base() { return base; },
    rendre,
    monter(zone, n, d, o) {
      zone.innerHTML = `<div class="pitch-scene">${rendre(n, d, o)}</div>`;
      const sc = zone.firstChild;
      const ajuster = () => { const k = Math.min(zone.clientWidth / 1920, zone.clientHeight / 1080); sc.style.transform = `translate(-50%,-50%) scale(${k})`; };
      ajuster();
      return { scene: sc, ajuster };
    },
    montagnes,
  };
})();
