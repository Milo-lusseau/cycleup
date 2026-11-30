const Rosalie3D = (() => {
  let promesse = null;

  function charger() {
    if (promesse) return promesse;
    promesse = new Promise((ok, ko) => {
      const brut = Uint8Array.from(atob(window.ROSALIE_GLB), c => c.charCodeAt(0));
      const chargeur = new GLTFLoader();
      chargeur.setMeshoptDecoder(MeshoptDecoder);
      MeshoptDecoder.ready.then(() => chargeur.parse(brut.buffer, "", ok, ko)).catch(ko);
    });
    return promesse;
  }

  const IMPRESSIONS = {
    "impr-flanc-fr": [1900, 600], "impr-flanc-es": [1900, 600],
    "impr-ardoise-fr": [660, 406], "impr-ardoise-es": [660, 406],
    "impr-compteur": [940, 346], "impr-plaque": [1050, 360],
  };

  function lignes(x, texte, largeur) {
    const mots = String(texte).split(" "), out = [];
    let l = "";
    mots.forEach(m => { const t = l ? l + " " + m : m; if (x.measureText(t).width > largeur && l) { out.push(l); l = m; } else l = t; });
    if (l) out.push(l);
    return out;
  }

  function infos() {
    const D = typeof Donnees !== "undefined" ? Donnees : null;
    const q = D && D.questionActive ? D.questionActive() : null;
    const km = D && D.lire ? D.lire().km : 0;
    const es = q && (q.texte_es || (typeof QUESTIONS_ES !== "undefined" && QUESTIONS_ES[q.id]));
    return { fr: q ? q.texte : "Qu'est-ce qui vous empêche de vous déplacer ?", es: es || "¿Qué le impide desplazarse?", km };
  }

  function dessinerImpression(nom, toile, d) {
    const [w, h] = IMPRESSIONS[nom];
    toile.width = w; toile.height = h;
    const x = toile.getContext("2d");
    const i = d || infos();
    x.clearRect(0, 0, w, h);
    x.textBaseline = "alphabetic";
    if (nom.startsWith("impr-flanc")) {
      const es = nom.endsWith("es");
      const cx = w / 2 - 230;
      x.textAlign = "center";
      x.fillStyle = "#1F4D3A"; x.font = "206px Anton, 'Arial Narrow', sans-serif";
      x.fillText(es ? "¡SUBA A BORDO!" : "MONTEZ À BORD !", cx, 250);
      x.fillStyle = "#C8462B"; x.font = "700 70px 'Atkinson Hyperlegible', Arial, sans-serif";
      x.fillText(es ? "Cada opinión hace avanzar la Rosalie" : "Chaque avis fait avancer la Rosalie", cx, 372);
      x.fillStyle = "#17201B"; x.font = "700 50px 'Space Mono', monospace";
      x.fillText(es ? "cycleup.fr/es  ·  1 opinión = 1 km" : "cycleup.fr  ·  1 avis = 1 km", cx, 476);
      ["#5E8A72", "#F2B705", "#C8462B"].forEach((c, k) => { x.beginPath(); x.arc(cx - 70 + k * 70, 548, 24, 0, 7); x.fillStyle = c; x.fill(); x.lineWidth = 6; x.strokeStyle = "#17201B"; x.stroke(); });
      const qn = es ? 25 : 25, qm = es ? "1111111011001101101111111100000100101101000100000110111010011110000010111011011101011101101101011101101110101001101110101110110000010101000000010000011111111010101010101111111000000001101101000000000010001011111000010111110010010100011010111010011010111101101010101111111110011001001101010111000001101101101001001000111101111101001001110010110001001000001110101001010101111000001000110101011001110110110101100001011011111110000000000110010111000100001111111011111110101010000100000100001010010001110010111010110011001111111111011101000100111011100111101110100110000011100101010000010001010110011111101111111011010111001000111" : "1111111001101010101111111100000100100010100100000110111010100110001010111011011101011101001001011101101110101111010010101110110000010110011110010000011111111010101010101111111000000001100010010000000010111110000000100011111001010110111101000010100010100100101000100100011101101110001101000110110000010110111000000001111010111101111011010111010010101010101110011001111011110111010010111001101110110001100111100110101111111010000000000100000001000110001111111000011000101010111100000101001001010001100010111010110100011111101011011101011001110011011111101110101110011000000110110000010000011011101110011111111011101010001111111", qt = 400, qx = w - qt - 70, qy = 60, c = qt / (qn + 4);
      x.fillStyle = "#FFFFFF"; x.fillRect(qx, qy, qt, qt);
      x.fillStyle = "#17201B";
      for (let k = 0; k < qn * qn; k++) if (qm[k] === "1") x.fillRect(qx + (2 + k % qn) * c, qy + (2 + Math.floor(k / qn)) * c, Math.ceil(c), Math.ceil(c));
      x.lineWidth = 8; x.strokeStyle = "#17201B"; x.strokeRect(qx, qy, qt, qt);
      x.font = "700 40px 'Space Mono', monospace"; x.fillText(es ? "ESCANEE" : "SCANNEZ", qx + qt / 2, qy + qt + 62);
      return toile;
    }
    if (nom.startsWith("impr-ardoise")) {
      const es = nom.endsWith("es");
      x.fillStyle = "#1E2420"; x.fillRect(0, 0, w, h);
      for (let k = 0; k < 900; k++) { x.fillStyle = `rgba(243,237,224,${Math.random() * .05})`; x.fillRect(Math.random() * w, Math.random() * h, 2 + Math.random() * 6, 1 + Math.random() * 2); }
      x.textAlign = "left";
      x.fillStyle = "#F2B705"; x.font = "700 32px 'Space Mono', monospace";
      x.fillText(es ? "LA PREGUNTA DEL DÍA" : "LA QUESTION DU JOUR", 34, 62);
      x.fillStyle = "#F3EDE0";
      let taille = 52, ls;
      do { x.font = `700 ${taille}px 'Atkinson Hyperlegible', Arial, sans-serif`; ls = lignes(x, es ? i.es : i.fr, w - 68); taille -= 2; } while (ls.length * (taille + 12) > 250 && taille > 26);
      ls.forEach((l, k) => x.fillText(l, 34, 130 + k * (taille + 14)));
      x.fillStyle = "rgba(243,237,224,.7)"; x.font = "700 24px 'Space Mono', monospace";
      x.fillText(es ? "Responda con una ficha · o en línea" : "Répondez avec un jeton · ou en ligne", 34, h - 28);
      return toile;
    }
    if (nom === "impr-compteur") {
      x.fillStyle = "#0E0E0E"; x.fillRect(0, 0, w, h);
      x.textAlign = "center";
      x.fillStyle = "#F3EDE0"; x.font = "700 34px 'Space Mono', monospace"; x.fillText("1 AVIS = 1 KM", w / 2, 58);
      const n = String(Math.max(0, Math.round(i.km))).padStart(6, "0");
      x.fillStyle = "#F2B705"; x.font = "700 178px 'Space Mono', monospace";
      x.fillText(n.slice(0, 3) + " " + n.slice(3), w / 2 - 60, 262);
      x.font = "700 70px 'Space Mono', monospace"; x.fillText("KM", w - 110, 262);
      return toile;
    }
    x.fillStyle = "#0E0E0E"; x.fillRect(0, 0, w, h);
    x.strokeStyle = "#F2B705"; x.lineWidth = 14; x.strokeRect(14, 14, w - 28, h - 28);
    x.textAlign = "center"; x.fillStyle = "#F2B705"; x.font = "190px Anton, 'Arial Narrow', sans-serif";
    x.fillText("CYCL'UP", w / 2 - 110, 250);
    x.fillStyle = "#C8462B"; x.fillRect(w - 300, 120, 220, 120);
    x.fillStyle = "#F3EDE0"; x.font = "700 78px 'Space Mono', monospace"; x.fillText("2040", w - 190, 210);
    return toile;
  }

  function appliquerImpressions(vue) {
    const vivantes = [];
    vue.maillages.forEach(m => {
      const nom = m.material && m.material.name;
      if (!IMPRESSIONS[nom]) return;
      const toile = dessinerImpression(nom, document.createElement("canvas"));
      const t = new THREE.CanvasTexture(toile);
      t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.flipY = false;
      m.material.map = t; m.material.color.set(0xffffff); m.material.needsUpdate = true;
      m.userData.mOrig = m.material;
      if (nom.startsWith("impr-ardoise") || nom === "impr-compteur") vivantes.push([nom, toile, t]);
    });
    const maj = () => { vivantes.forEach(([nom, toile, t]) => { dessinerImpression(nom, toile); t.needsUpdate = true; }); vue.rendreUneFois(); };
    if (vivantes.length) { document.addEventListener("donnees-modifiees", maj); if (document.fonts) document.fonts.ready.then(maj); }
  }

  function textureOmbre() {
    const c = document.createElement("canvas"); c.width = c.height = 256;
    const x = c.getContext("2d"), g = x.createRadialGradient(128, 128, 10, 128, 128, 128);
    g.addColorStop(0, "rgba(23,32,27,.55)"); g.addColorStop(.55, "rgba(23,32,27,.18)"); g.addColorStop(1, "rgba(23,32,27,0)");
    x.fillStyle = g; x.fillRect(0, 0, 256, 256);
    return new THREE.CanvasTexture(c);
  }

  function eclatable(m) {
    m.userData.uEclate = { value: 0 };
    m.onBeforeCompile = sh => {
      sh.uniforms.uEclate = m.userData.uEclate;
      sh.vertexShader = sh.vertexShader
        .replace("#include <common>", "#include <common>\nattribute vec3 centre;\nuniform float uEclate;")
        .replace("#include <begin_vertex>", "vec3 transformed = vec3(position) + centre * uEclate;");
    };
    m.customProgramCacheKey = () => "eclate";
    return m;
  }

  function enFlottants(geo) {
    const neuf = new THREE.BufferGeometry();
    ["position", "normal", "uv"].forEach(nom => {
      const at = geo.getAttribute(nom);
      if (!at) return;
      const t = at.itemSize, out = new Float32Array(at.count * t), lire = ["getX", "getY", "getZ", "getW"];
      for (let i = 0; i < at.count; i++) for (let k = 0; k < t; k++) out[i * t + k] = at[lire[k]](i);
      neuf.setAttribute(nom, new THREE.BufferAttribute(out, t));
    });
    const c = geo.getAttribute("_centre");
    const cen = new Float32Array(c.count * 3);
    for (let i = 0; i < c.count; i++) { cen[i * 3] = c.getX(i) * 32; cen[i * 3 + 1] = c.getY(i) * 32; cen[i * 3 + 2] = c.getZ(i) * 32; }
    neuf.setAttribute("centre", new THREE.BufferAttribute(cen, 3));
    neuf.setIndex(geo.index);
    return neuf;
  }

  class Vue {
    constructor(conteneur, options) {
      this.o = Object.assign({ fond: "studio", tourne: true, distance: 1, hauteur: .32, zoom: true, sol: true, cadrage: 2.15 }, options || {});
      this.el = conteneur;
      this.ecouteurs = {};
      this.epingles = [];
      this.eclate = 0; this.eclateCible = 0;
      this.yaw = .75; this.pitch = .2; this.dist = 1; this.vYaw = 0; this.vPitch = 0;
      this.pret = false; this.actif = true;
    }
    on(nom, fn) { (this.ecouteurs[nom] = this.ecouteurs[nom] || []).push(fn); return this; }
    emettre(nom, d) { (this.ecouteurs[nom] || []).forEach(f => f(d)); }

    static possible() {
      try { const c = document.createElement("canvas"); return !!(window.WebGLRenderingContext && (c.getContext("webgl2") || c.getContext("webgl"))) && !!window.THREE && !!window.GLTFLoader && !!window.MeshoptDecoder && !!window.ROSALIE_GLB; } catch (e) { return false; }
    }

    async demarrer() {
      const gltf = await charger();
      const el = this.el;
      const rendu = this.rendu = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
      rendu.setPixelRatio(Math.min(1.75, window.devicePixelRatio || 1));
      rendu.outputColorSpace = THREE.SRGBColorSpace;
      rendu.toneMapping = THREE.NoToneMapping;
      rendu.domElement.className = "r3d__toile";
      el.appendChild(rendu.domElement);
      const scene = this.scene = new THREE.Scene();
      const cam = this.cam = new THREE.PerspectiveCamera(30, 1, .1, 400);

      scene.add(new THREE.HemisphereLight(0xFFFBF2, 0x8C8577, 1.35));
      const soleil = new THREE.DirectionalLight(0xFFF6E6, 1.7); soleil.position.set(30, 50, 25); scene.add(soleil);
      const contre = new THREE.DirectionalLight(0xDCE6EE, .7); contre.position.set(-30, 18, -35); scene.add(contre);
      this.lumieres = { soleil, contre };

      const racine = this.racine = new THREE.Group();
      racine.rotation.x = -Math.PI / 2;
      scene.add(racine);
      this.bornes = { mn: [Infinity, Infinity, Infinity], mx: [-Infinity, -Infinity, -Infinity] };
      this.maillages = [];
      gltf.scene.updateMatrixWorld(true);
      const sources = [];
      gltf.scene.traverse(o => { if (o.isMesh) sources.push(o); });
      sources.forEach(o => {
        let cat = o.userData.categorie, p = o;
        while (!cat && p) { cat = p.userData && p.userData.categorie; p = p.parent; }
        const geo = enFlottants(o.geometry);
        geo.applyMatrix4(o.matrixWorld);
        geo.computeBoundingBox();
        const bb = geo.boundingBox;
        ["x", "y", "z"].forEach((k, i) => { this.bornes.mn[i] = Math.min(this.bornes.mn[i], bb.min[k]); this.bornes.mx[i] = Math.max(this.bornes.mx[i], bb.max[k]); });
        const mat = eclatable(o.material.clone());
        if (mat.map) mat.map.anisotropy = 4;
        const me = new THREE.Mesh(geo, mat);
        me.userData.categorie = cat || "chassis";
        me.userData.mOrig = mat;
        racine.add(me); this.maillages.push(me);
        o.geometry.dispose();
      });
      appliquerImpressions(this);
      this.taille = Math.max(this.bornes.mx[0] - this.bornes.mn[0], this.bornes.mx[1] - this.bornes.mn[1], this.bornes.mx[2] - this.bornes.mn[2]);
      this.sol = -this.bornes.mx[2] < 0 ? this.bornes.mn[2] : this.bornes.mn[2];
      const ombre = new THREE.Mesh(new THREE.PlaneGeometry(this.taille * 1.15, this.taille * .8), new THREE.MeshBasicMaterial({ map: textureOmbre(), transparent: true, depthWrite: false }));
      ombre.rotation.x = -Math.PI / 2; ombre.position.y = this.bornes.mn[2] - .02;
      scene.add(ombre); this.ombre = ombre;
      const anneau = new THREE.Mesh(new THREE.RingGeometry(this.taille * .52, this.taille * .535, 96), new THREE.MeshBasicMaterial({ color: 0xF2B705, transparent: true, opacity: .55, depthWrite: false }));
      anneau.rotation.x = -Math.PI / 2; anneau.position.y = this.bornes.mn[2] - .01; scene.add(anneau); this.anneau = anneau;
      if (!this.o.sol) { ombre.visible = false; anneau.visible = false; }

      this.rayon = new THREE.Raycaster();
      this.brancher();
      this.redimensionner();
      this.ro = new ResizeObserver(() => this.redimensionner()); this.ro.observe(el);
      this.io = new IntersectionObserver(es => { this.visible = es[0].isIntersecting; if (this.visible) this.boucle(); }, { threshold: .01 });
      this.io.observe(el);
      this.pret = true;
      this.mode(this.o.fond);
      el.classList.add("r3d--pret");
      this.emettre("pret");
      this.boucle();
      return this;
    }

    mode(nom) {
      this.modeActuel = nom;
      const plan = nom === "plan";
      this.el.classList.toggle("r3d--plan", plan);
      this.maillages.forEach(m => {
        const c = m.userData.categorie;
        if (plan) {
          if (!m.userData.mPlan) m.userData.mPlan = this.materiauPlan();
          m.material = m.userData.mPlan;
        } else m.material = m.userData.mOrig;
      });
      this.ombre.visible = !plan && this.o.sol; this.anneau.visible = this.o.sol; this.anneau.material.color.set(plan ? 0x9DB8C9 : 0xF2B705);
      this.rendreUneFois();
    }
    materiauPlan() {
      const m = new THREE.ShaderMaterial({
        uniforms: { uEclate: { value: this.eclate } },
        vertexShader: "attribute vec3 centre; uniform float uEclate; varying vec3 vN; varying vec3 vV; void main(){ vec3 p = position + centre * uEclate; vec4 mv = modelViewMatrix * vec4(p,1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }",
        fragmentShader: "varying vec3 vN; varying vec3 vV; void main(){ float f = pow(1.0 - abs(dot(vN, vV)), 2.2); vec3 c = mix(vec3(0.12,0.27,0.36), vec3(0.93,0.97,1.0), f); gl_FragColor = vec4(c, 0.18 + f * 0.82); }",
        transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
      });
      m.userData.uEclate = m.uniforms.uEclate;
      return m;
    }
    eclater(k) { this.eclateCible = Math.max(0, Math.min(1, k)); this.rendreUneFois(); }

    brancher() {
      const el = this.rendu.domElement;
      let glisse = null, pointeurs = new Map(), pinch = 0, bouge = 0;
      el.style.touchAction = "pan-y";
      el.addEventListener("pointerdown", e => {
        pointeurs.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (pointeurs.size === 2) { const [a, b] = [...pointeurs.values()]; pinch = Math.hypot(a.x - b.x, a.y - b.y); }
        glisse = { x: e.clientX, y: e.clientY, t: performance.now() }; bouge = 0;
        this.interagi();
      });
      window.addEventListener("pointermove", e => {
        if (!pointeurs.has(e.pointerId)) { this.survol(e); return; }
        const avant = pointeurs.get(e.pointerId); pointeurs.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (pointeurs.size === 2 && this.o.zoom) {
          const [a, b] = [...pointeurs.values()], d = Math.hypot(a.x - b.x, a.y - b.y);
          if (pinch) this.dist = Math.max(.55, Math.min(1.6, this.dist * pinch / d)); pinch = d; return;
        }
        const dx = e.clientX - avant.x, dy = e.clientY - avant.y; bouge += Math.abs(dx) + Math.abs(dy);
        if (e.pointerType === "touch" && Math.abs(dy) > Math.abs(dx) * 1.4 && bouge < 12) return;
        this.vYaw = -dx * .006; this.vPitch = dy * .004;
        this.yaw += this.vYaw; this.pitch = Math.max(-.05, Math.min(1.2, this.pitch + this.vPitch));
        this.rendreUneFois();
      });
      const fin = e => {
        if (!pointeurs.has(e.pointerId)) return;
        pointeurs.delete(e.pointerId); pinch = 0;
        if (glisse && bouge < 6 && performance.now() - glisse.t < 450) this.clic(e);
        glisse = null;
      };
      window.addEventListener("pointerup", fin); window.addEventListener("pointercancel", fin);
      if (this.o.zoom) el.addEventListener("wheel", e => { if (!e.ctrlKey && !this.el.matches(":hover")) return; e.preventDefault(); this.dist = Math.max(.55, Math.min(1.6, this.dist * (1 + e.deltaY * .0012))); this.interagi(); this.rendreUneFois(); }, { passive: false });
      this.el.tabIndex = this.el.tabIndex >= 0 ? this.el.tabIndex : 0;
      this.el.addEventListener("keydown", e => {
        const k = { ArrowLeft: [-.18, 0], ArrowRight: [.18, 0], ArrowUp: [0, -.1], ArrowDown: [0, .1] }[e.key];
        if (k) { e.preventDefault(); this.yaw += k[0]; this.pitch = Math.max(-.05, Math.min(1.2, this.pitch + k[1])); this.interagi(); this.rendreUneFois(); }
        if (e.key === "+" || e.key === "=") { this.dist = Math.max(.55, this.dist * .9); this.rendreUneFois(); }
        if (e.key === "-") { this.dist = Math.min(1.6, this.dist * 1.1); this.rendreUneFois(); }
      });
    }
    interagi() { this.derniere = performance.now(); this.boucle(); }
    viser(e) {
      const r = this.rendu.domElement.getBoundingClientRect();
      const p = new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      this.rayon.setFromCamera(p, this.cam);
      if (this.eclate > .02) return null;
      const t = this.rayon.intersectObjects(this.maillages, false)[0];
      if (!t) return null;
      const local = this.racine.worldToLocal(t.point.clone());
      return { point: [local.x, local.y, local.z], categorie: t.object.userData.categorie, normale: t.face ? [t.face.normal.x, t.face.normal.y, t.face.normal.z] : [0, 0, 1] };
    }
    survol(e) {
      if (!this.ecouteurs.survol || e.pointerType === "touch") return;
      const r = this.rendu.domElement.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) { if (this.dernierSurvol) { this.dernierSurvol = null; this.emettre("survol", null); } return; }
      cancelAnimationFrame(this._sv); this._sv = requestAnimationFrame(() => { const h = this.viser(e); this.dernierSurvol = h; this.emettre("survol", h && Object.assign(h, { x: e.clientX - r.left, y: e.clientY - r.top })); });
    }
    clic(e) { const h = this.viser(e); this.emettre("clic", h); }

    vers(point, duree) {
      const v = new THREE.Vector3(...point); this.racine.localToWorld(v);
      const cible = Math.atan2(v.x, v.z);
      const depart = this.yaw, t0 = performance.now(), d = duree || 900;
      let delta = ((cible - depart + Math.PI) % (2 * Math.PI)) - Math.PI; if (delta < -Math.PI) delta += 2 * Math.PI;
      this.interagi();
      const pas = t => { const k = Math.min(1, (t - t0) / d), e = 1 - Math.pow(1 - k, 3); this.yaw = depart + delta * e; this.rendreUneFois(); if (k < 1) requestAnimationFrame(pas); };
      requestAnimationFrame(pas);
    }

    redimensionner() {
      if (!this.rendu) return;
      const w = this.el.clientWidth, h = this.el.clientHeight;
      if (!w || !h) return;
      this.rendu.setSize(w, h, false);
      this.cam.aspect = w / h; this.cam.updateProjectionMatrix();
      this.rendreUneFois();
    }
    rendreUneFois() { this.besoin = true; this.boucle(); }
    boucle() {
      if (this._boucle || !this.pret || !this.actif) return;
      this._boucle = true;
      const pas = t => {
        if (!this.rendu) { this._boucle = false; return; }
        const calme = document.documentElement.classList.contains("sans-animation") || matchMedia("(prefers-reduced-motion: reduce)").matches;
        const auto = this.o.tourne && !calme && (!this.derniere || t - this.derniere > 4000);
        if (auto) this.yaw += .0022;
        this.yaw += this.vYaw *= .92; this.pitch = Math.max(-.05, Math.min(1.2, this.pitch + (this.vPitch *= .85)));
        const de = this.eclateCible - this.eclate;
        if (Math.abs(de) > .001) { this.eclate += de * .12; this.besoin = true; } else this.eclate = this.eclateCible;
        const bouge = auto || Math.abs(this.vYaw) > .0002 || Math.abs(this.vPitch) > .0002 || this.besoin || Math.abs(de) > .001;
        if (bouge && this.visible !== false && !document.hidden) this.dessiner();
        this.besoin = false;
        if ((bouge || this.epingles.length) && this.visible !== false && !document.hidden && this.actif) requestAnimationFrame(pas); else this._boucle = false;
      };
      requestAnimationFrame(pas);
    }
    dessiner() {
      if (!this.rendu) return;
      const R = this.taille * (this.o.cadrage + this.eclate * .7) * this.dist, h = this.taille * this.o.hauteur;
      this.cam.position.set(Math.sin(this.yaw) * Math.cos(this.pitch) * R, Math.sin(this.pitch) * R + h * .25, Math.cos(this.yaw) * Math.cos(this.pitch) * R);
      this.cam.lookAt(0, (this.bornes.mx[2] + this.bornes.mn[2]) * .5 - this.taille * .03, 0);
      this.maillages.forEach(m => { m.material.userData.uEclate.value = this.eclate; });
      this.rendu.render(this.scene, this.cam);
      this.emettre("image", this);
    }
    projeter(point) {
      const v = new THREE.Vector3(...point); this.racine.localToWorld(v);
      const n = v.clone().sub(this.cam.position).normalize(), versCam = this.cam.position.clone().sub(v).normalize();
      v.project(this.cam);
      const w = this.el.clientWidth, h = this.el.clientHeight;
      const local = new THREE.Vector3(...point).applyMatrix4(this.racine.matrixWorld);
      const devant = local.clone().sub(new THREE.Vector3(0, local.y, 0)).normalize().dot(versCam.setY(0).normalize()) > -.15;
      return { x: (v.x + 1) / 2 * w, y: (1 - v.y) / 2 * h, devant, dedans: v.z < 1 };
    }
    liberer() {
      this.actif = false; this.pret = false;
      if (this.ro) this.ro.disconnect();
      if (this.io) this.io.disconnect();
      if (this.maillages) this.maillages.forEach(m => m.geometry.dispose());
      if (this.rendu) { this.rendu.dispose(); this.rendu.forceContextLoss(); this.rendu.domElement.remove(); this.rendu = null; }
    }
    image(largeur, hauteur) {
      const w0 = this.el.clientWidth, h0 = this.el.clientHeight;
      this.rendu.setSize(largeur, hauteur, false); this.cam.aspect = largeur / hauteur; this.cam.updateProjectionMatrix();
      this.dessiner();
      const url = this.rendu.domElement.toDataURL("image/png");
      this.rendu.setSize(w0, h0, false); this.cam.aspect = w0 / h0; this.cam.updateProjectionMatrix(); this.dessiner();
      return url;
    }
  }

  return { Vue, possible: () => Vue.possible(), impression: (nom, d) => dessinerImpression(nom, document.createElement("canvas"), d), IMPRESSIONS };
})();
window.Rosalie3D = Rosalie3D;
