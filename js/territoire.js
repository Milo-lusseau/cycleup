const Territoire = {
  fond() {
    const villes = Object.entries(COMMUNES).map(([n, p]) =>
      `<g class="ville"><circle cx="${p.x}" cy="${p.y}" r="9" fill="#F3EDE0" stroke="#17201B" stroke-width="3"/><text x="${p.x > 800 ? p.x - 14 : p.x + 14}" y="${p.y + 24}" text-anchor="${p.x > 800 ? "end" : "start"}" font-family="Atkinson Hyperlegible, Arial" font-weight="700" font-size="17" fill="#17201B" paint-order="stroke" stroke="#DCE6DA" stroke-width="5">${n}</text></g>`).join("");
    return `
      <rect width="1000" height="560" fill="#DCE6DA"/>
      <path d="M0 150 L80 70 L150 120 L250 30 L340 100 L430 40 L520 110 L620 20 L720 90 L800 30 L900 80 L1000 40 L1000 0 L0 0Z" fill="#9DB8C9" opacity=".8"/>
      <path d="M520 0 L600 60 L680 10 L760 70 L840 20 L930 60 L1000 20 L1000 0Z" fill="#F3EDE0" opacity=".9"/>
      <path d="M0 210 C120 170 200 200 300 160 S 520 160 620 110 S 860 60 1000 90 L1000 0 L0 0Z" fill="#5E8A72" opacity=".35"/>
      <path d="M40 560 C 120 470, 200 470, 290 430 S 420 380, 520 360 S 700 300, 760 250 S 900 160, 980 150" fill="none" stroke="#9DB8C9" stroke-width="12" opacity=".9"/>
      <text x="560" y="392" font-family="Space Mono, monospace" font-size="13" fill="#3A5D72" transform="rotate(-14 560 392)">l'Adour</text>
      <path d="${ROUTE_D}" fill="none" stroke="#17201B" stroke-width="22" stroke-linecap="round"/>
      <path d="${ROUTE_D}" fill="none" stroke="#3A3F3B" stroke-width="16" stroke-linecap="round"/>
      <path d="${ROUTE_D}" fill="none" stroke="#F3EDE0" stroke-width="2.5" stroke-dasharray="14 12"/>
      ${villes}
      <g font-family="Space Mono, monospace" font-size="12" fill="#17201B"><text x="20" y="545">N ↑ · échelle indicative · Tarbes → Bagnères ≈ 22 km</text></g>`;
  },
  rosalie(x, y, echelle) {
    const e = echelle || 1;
    return `<g class="rosalie-carte" transform="translate(${x} ${y}) scale(${e})">
      <ellipse cx="0" cy="22" rx="34" ry="7" fill="#17201B" opacity=".25"/>
      <line x1="-27" y1="-30" x2="-27" y2="-46" stroke="#D0201A" stroke-width="2"/><path d="M-27 -46 l12 4 l-12 4z" fill="#E9CF2C" stroke="#17201B" stroke-width="1"/>
      <rect x="-30" y="-30" width="60" height="7" fill="#F7F3EE" stroke="#17201B" stroke-width="2"/>
      <g fill="#F2C51C"><rect x="-26" y="-30" width="6" height="7"/><rect x="-14" y="-30" width="6" height="7"/><rect x="-2" y="-30" width="6" height="7"/><rect x="10" y="-30" width="6" height="7"/><rect x="22" y="-30" width="6" height="7"/></g>
      <line x1="-24" y1="-23" x2="-24" y2="4" stroke="#7C1E14" stroke-width="3"/><line x1="24" y1="-23" x2="24" y2="4" stroke="#7C1E14" stroke-width="3"/>
      <rect x="-10" y="-14" width="8" height="14" rx="1" fill="#EBD27A" stroke="#17201B" stroke-width="1"/><rect x="4" y="-14" width="8" height="14" rx="1" fill="#EBD27A" stroke="#17201B" stroke-width="1"/>
      <rect x="-32" y="0" width="64" height="12" rx="2" fill="#E7E3DB" stroke="#7C1E14" stroke-width="2.5"/>
      <circle cx="-18" cy="16" r="8" fill="#F3EDE0" stroke="#1A1A1A" stroke-width="3"/><circle cx="18" cy="16" r="8" fill="#F3EDE0" stroke="#1A1A1A" stroke-width="3"/>
    </g>`;
  },
  point(svg, t) {
    const p = svg.querySelector("[data-route-mesure]");
    const l = p.getTotalLength();
    return p.getPointAtLength(Math.max(0, Math.min(1, t)) * l);
  },
  progressionVersCommune(svg, commune) {
    const c = COMMUNES[commune];
    if (!c) return 0;
    const p = svg.querySelector("[data-route-mesure]"), l = p.getTotalLength();
    let meilleur = 0, dist = Infinity;
    for (let i = 0; i <= 200; i++) { const q = p.getPointAtLength(l * i / 200), d = (q.x - c.x) ** 2 + (q.y - c.y) ** 2; if (d < dist) { dist = d; meilleur = i / 200; } }
    return meilleur;
  },
  svg(contenu, titre) {
    return `<svg viewBox="0 0 1000 560" role="img" aria-label="${titre}"><title>${titre}</title>${this.fond()}<path data-route-mesure d="${ROUTE_D}" fill="none" stroke="none"/>${contenu || ""}<g data-calque></g></svg>`;
  },
};
