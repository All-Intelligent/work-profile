/* Shared charts: overview of the tests, facets on one screen, mirror. On screen and in the PDF exports.
   Every chart only shows saved scores or estimates. Nothing is computed here beyond averages of facets */
const CH = (() => {
  /* sample means of the facets, Kajonius and Johnson (2019); same values as in detailed.html and profil.html */
  const MEAN = { N2: 11.51, N4: 11.69, N6: 10.07, E1: 14.48, E2: 12.36, E3: 14.56, E4: 12.84, E5: 12.52, E6: 15.35, O1: 14.60, O2: 14.67, O3: 15.20, O4: 12.28, O5: 14.50, A1: 13.43, A2: 16.63, A3: 16.72, A4: 15.10, A5: 12.34, A6: 15.03, C1: 16.32, C2: 13.23, C3: 16.32, C4: 16.06, C5: 14.07, C6: 13.68 };
  const X = {
    en: { trait: ['Stress', 'Extrav.', 'Openness', 'Agreeab.', 'Consc.'], ax: ['Assertive', 'Warm', 'Reserved', 'Distant'],
      disc: { D: 'Dominance', I: 'Influence', S: 'Steadiness', C: 'Conscient.' }, management: { A: 'Authoritarian', P: 'Participative', D: 'Delegative' }, decision: { R: 'Rational', I: 'Intuitive', D: 'Dependent', A: 'Avoidant', S: 'Spontaneous' },
      go: 'Take this test', miss: 'Not taken yet', out: 'Left out: answers all identical or check not passed.', avg: 'average', on: 'out of', you: 'You', grey: 'Grey: average range' },
    fr: { trait: ['Stress', 'Extrav.', 'Ouverture', 'Agréab.', 'Consc.'], ax: ['Affirmé', 'Chaleureux', 'Réservé', 'Distant'],
      disc: { D: 'Dominance', I: 'Influence', S: 'Stabilité', C: 'Conformité' }, management: { A: 'Autoritaire', P: 'Participatif', D: 'Délégatif' }, decision: { R: 'Rationnel', I: 'Intuitif', D: 'Dépendant', A: 'Évitant', S: 'Spontané' },
      go: 'Passer ce test', miss: 'Pas encore passé', out: 'Écarté : réponses identiques ou vérification non passée.', avg: 'moyenne', on: 'sur', you: 'Vous', grey: 'Gris : zone moyenne' } };
  const RANGE = { disc: [4, 20], management: [10, 50], decision: [5, 25] };
  const pos = v => (v - 4) / 16;
  const traits = fs => 'NEOAC'.split('').map(c => { const k = Object.keys(MEAN).filter(x => x[0] === c), m = f => k.reduce((a, x) => a + f(x), 0) / k.length; return [m(x => fs[x].s), m(x => MEAN[x])]; });
  const pt = (k, r) => [r * Math.sin(k * 2 * Math.PI / 5), -r * Math.cos(k * 2 * Math.PI / 5)];
  /* same place as on the interpersonal style page */
  const dot = (c, R) => { const s = Math.min(1, c.len / 2.5) / (c.len || 1) * R; return [c.war * s, -c.dom * s]; };
  const rows = (k, a, l) => Object.entries(X[l][k]).map(([c, n]) => [n, a.scores[c], (a.scores[c] - RANGE[k][0]) / (RANGE[k][1] - RANGE[k][0]), RANGE[k][1]]);
  const f1 = (n, l) => n.toLocaleString(l, { maximumFractionDigits: 1, minimumFractionDigits: 1 });

  const radar = (a, l) => {
    const t = traits(a.fs), P = f => t.map((x, k) => pt(k, 52 * f(x)).map(n => n.toFixed(1)).join()).join(' '), at = [[0, -58], [55, -23], [36, 57], [-36, 57], [-55, -23]], an = ['middle', 'start', 'middle', 'middle', 'end'];
    return `<svg viewBox="-104 -72 208 136" role="img" aria-label="${t.map((x, k) => X[l].trait[k] + ' ' + f1(x[0], l) + ' ' + X[l].on + ' 20, ' + X[l].avg + ' ' + f1(x[1], l)).join('; ')}"><polygon points="${P(() => 1)}" fill="var(--tint)"/><polygon points="${P(x => pos(x[1]))}" fill="none" stroke="var(--soft)" stroke-width="1.5" stroke-dasharray="4 3"/><polygon points="${P(x => pos(x[0]))}" fill="var(--acc)" fill-opacity=".25" stroke="var(--acc)" stroke-width="2"/>${t.map((x, k) => `<text x="${at[k][0]}" y="${at[k][1]}" text-anchor="${an[k]}">${X[l].trait[k]}</text>`).join('')}</svg>`;
  };
  const wheel = (a, l) => {
    const [x, y] = dot(a, 44), A = X[l].ax;
    return `<svg viewBox="-100 -72 232 136" role="img" aria-label="${A[0]} / ${A[2]}: ${f1(a.dom, l)}; ${A[1]} / ${A[3]}: ${f1(a.war, l)}"><circle r="44" fill="var(--tint)"/><path d="M-44 0H44M0 -44V44" stroke="var(--line)"/><path d="M0 0L${x.toFixed(1)} ${y.toFixed(1)}" stroke="var(--acc)" stroke-width="2"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="7" fill="var(--acc)" stroke="var(--card)" stroke-width="2"/><text y="-52" text-anchor="middle">${A[0]}</text><text x="50" y="4">${A[1]}</text><text y="60" text-anchor="middle">${A[2]}</text><text x="-50" y="4" text-anchor="end">${A[3]}</text></svg>`;
  };
  const bars = (k, a, l) => `<div class="obars">${rows(k, a, l).map(([n, v, p, m]) => `<span>${n}</span><i role="img" aria-label="${v} ${X[l].on} ${m}"><b style="width:${p * 100}%"></b></i>`).join('')}</div>`;
  /* name: title of each test; url: link of each test; bad: tests left out */
  const over = (A, bad, name, url, l) => `<div class="over">${['detailed', 'circle', 'disc', 'management', 'decision'].map(k => {
    const a = A[k], body = !a ? `<p><a href="${url[k]}">${X[l].go}</a></p>` : bad.includes(k) ? `<p class="soft">${X[l].out}</p>` : k === 'detailed' ? radar(a, l) : k === 'circle' ? wheel(a, l) : bars(k, a, l);
    return `<div class="oc o-${k}"><h3>${LOOK.draw(k)}<span>${name[k]}</span></h3>${body}</div>`; }).join('')}</div>`;

  /* 26 facets on one screen; each row opens its detail */
  const dots = (ds, lvl, l) => ds.map(d => `<div class="dg"><h3>${d.n}</h3>${d.fs.map(f => `<button type="button" data-f="${f.c}" aria-label="${f.n}: ${f.s} ${X[l].on} 20. ${lvl(f)}"><span>${f.n}</span><i><u style="left:${pos(f.m - f.sd / 2) * 100}%;width:${f.sd / 16 * 100}%"></u><b style="left:${pos(f.s) * 100}%"></b></i></button>`).join('')}</div>`).join('') + `<div class="dk"><span></span><span>4</span><span>${X[l].grey}</span><span>20</span></div>`;
  const openFacet = e => { const b = e.target.closest('[data-f]'); if (!b) return; const a = document.getElementById('f-' + b.dataset.f); a.closest('.dd').open = true; a.scrollIntoView({ block: 'start' }); a.querySelector('h3').focus({ preventScroll: true }); };

  /* PDF. Helvetica has no narrow spaces or curly quotes */
  const C = { ink: '#10202f', soft: '#435668', tint: '#dcecf1', line: '#9fb3c0', acc: '#0b6f83', red: '#cf1d13' };
  const fx = t => t.replace(/[\u202f\u2009\u00a0]/g, ' ').replace(/[\u2018\u2019]/g, "'").replace(/œ/g, 'oe').replace(/\u2212/g, '-');
  const txt = (d, t, x, y, z, b, c, align) => { d.setFont('helvetica', b ? 'bold' : 'normal'); d.setFontSize(z); d.setTextColor(c || C.ink); d.text(fx(t), x, y, { align: align || 'left' }); };
  const poly = (d, q, cx, cy, style, w, dash) => { d.setLineWidth(w || 1); d.setLineDashPattern(dash || [], 0); d.lines(q.slice(1).map((a, k) => [a[0] - q[k][0], a[1] - q[k][1]]), cx + q[0][0], cy + q[0][1], [1, 1], style, true); d.setLineDashPattern([], 0); };
  const bar = (d, x, y, w, p, h = 8) => { d.setFillColor(C.tint); d.rect(x, y, w, h, 'F'); d.setFillColor(C.acc); d.rect(x, y, Math.max(1, w * p), h, 'F'); };
  /* draws the overview from y, returns the next y */
  const pdfOver = (d, y, A, bad, name, l) => {
    const t = X[l], ok = k => A[k] && !bad.includes(k), col = [[44, y], [306, y]];
    const head = (k, x, yy) => { txt(d, name[k], x, yy, 12, true); if (!ok(k)) txt(d, A[k] ? t.out : t.miss, x, yy + 18, 9, false, C.soft); return ok(k); };
    if (head('detailed', ...col[0])) { const q = traits(A.detailed.fs), cx = 164, cy = y + 88, R = 58, P = f => q.map((x, k) => pt(k, R * f(x)));
      d.setFillColor(C.tint); poly(d, P(() => 1), cx, cy, 'F'); d.setDrawColor(C.soft); poly(d, P(x => pos(x[1])), cx, cy, 'S', 1, [3, 2]); d.setDrawColor(C.acc); poly(d, P(x => pos(x[0])), cx, cy, 'S', 2);
      q.forEach((x, k) => { const p = pt(k, R + 9); txt(d, t.trait[k] + ' ' + f1(x[0], l), cx + p[0], cy + p[1] + (k === 2 || k === 3 ? 8 : 2), 8.5, false, C.soft, ['center', 'left', 'left', 'right', 'right'][k]); }); }
    if (head('circle', ...col[1])) { const cx = 426, cy = y + 88, R = 52, [a, b] = dot(A.circle, R);
      d.setFillColor(C.tint); d.circle(cx, cy, R, 'F'); d.setDrawColor(C.line); d.setLineWidth(.7); d.line(cx - R, cy, cx + R, cy); d.line(cx, cy - R, cx, cy + R); d.setDrawColor(C.acc); d.setLineWidth(1.6); d.line(cx, cy, cx + a, cy + b); d.setFillColor(C.acc); d.circle(cx + a, cy + b, 4.5, 'F');
      txt(d, t.ax[0], cx, cy - R - 5, 8.5, false, C.soft, 'center'); txt(d, t.ax[2], cx, cy + R + 12, 8.5, false, C.soft, 'center'); txt(d, t.ax[1], cx + R + 6, cy + 3, 8.5, false, C.soft); txt(d, t.ax[3], cx - R - 6, cy + 3, 8.5, false, C.soft, 'right'); }
    const list = (k, x, yy, w) => { if (head(k, x, yy)) rows(k, A[k], l).forEach(([n, v, p, m], i) => { const z = yy + 20 + i * 18; txt(d, n, x, z, 9.5); bar(d, x + 76, z - 7, w - 116, p); txt(d, v + '/' + m, x + w, z, 9, false, C.soft, 'right'); }); };
    list('disc', 44, y + 184, 245); list('management', 306, y + 184, 245); list('decision', 44, y + 290, 507);
    return y + 406;
  };
  const pdfDots = (d, ds, y, title, note) => {
    txt(d, title, 44, y, 18, true); txt(d, note, 44, y + 16, 9, false, C.soft); y += 42;
    const x0 = 220, W = 331;
    ds.forEach(g => { txt(d, g.n, 44, y, 11, true); y += 18; g.fs.forEach(f => { txt(d, f.n, 44, y, 10); d.setFillColor(C.tint); d.rect(x0, y - 7, W, 7, 'F'); d.setFillColor(C.line); d.rect(x0 + W * pos(f.m - f.sd / 2), y - 7, W * f.sd / 16, 7, 'F'); d.setFillColor(C.red); d.circle(x0 + W * pos(f.s), y - 3.5, 4.5, 'F'); y += 18; }); y += 9; });
    txt(d, '4', x0, y, 8.5, false, C.soft); txt(d, '20', x0 + W, y, 8.5, false, C.soft, 'right');
    return y + 10;
  };
  /* mirror: one line per style, from 1 to 5. Hollow ring: estimate. Full dot: answers. r = [name, estimate, answers, label of the gap, sentence] */
  const at = v => (v - 1) / 4 * 100;
  const mirror = (r, a, b) => `<div class="mir"><p class="mk" aria-hidden="true"><span><b class="ring"></b>${a}</span><span><b class="full"></b>${b}</span></p>${r.map(([n, e, v, g, t]) => `<div class="mrow"><div class="hd"><strong>${n}</strong><span>${g}</span></div><div class="mt" role="img" aria-label="${n}. ${t}"><i></i>${[1, 2, 3, 4, 5].map(x => `<u style="left:${at(x)}%"></u>`).join('')}<s style="left:${at(Math.min(e, v))}%;width:${Math.abs(at(e) - at(v))}%"></s><b class="full" style="left:${at(v)}%"></b><b class="ring" style="left:${at(e)}%"></b></div><p class="soft">${t}</p></div>`).join('')}<div class="mn" aria-hidden="true">${[1, 2, 3, 4, 5].map(x => `<span>${x}</span>`).join('')}</div></div>`;
  const pdfMirror = (d, r, a, b, y) => { const x0 = 170, W = 270, X1 = v => x0 + W * (v - 1) / 4;
    const ring = (x, yy, R = 6.5) => { d.setDrawColor(C.ink); d.setLineWidth(1.6); d.circle(x, yy, R, 'S'); }, full = (x, yy) => { d.setFillColor(C.acc); d.circle(x, yy, 4, 'F'); };
    ring(x0 + 2, y - 3, 5); txt(d, a, x0 + 13, y, 9.5); full(x0 + 130, y - 3); txt(d, b, x0 + 139, y, 9.5); y += 26;
    r.forEach(([n, e, v, g]) => { txt(d, n, 44, y, 11, true); d.setDrawColor(C.line); d.setLineWidth(.8); d.line(x0, y - 4, x0 + W, y - 4); d.setFillColor(C.line); [1, 2, 3, 4, 5].forEach(k => d.circle(X1(k), y - 4, 1.6, 'F')); d.setLineWidth(3); if (e !== v) d.line(X1(e), y - 4, X1(v), y - 4); full(X1(v), y - 4); ring(X1(e), y - 4); txt(d, g, 551, y, 9.5, false, C.soft, 'right'); y += 26; });
    [1, 2, 3, 4, 5].forEach(k => txt(d, String(k), X1(k), y - 6, 8.5, false, C.soft, 'center')); return y + 12; };
  return { over, dots, openFacet, mirror, pdfOver, pdfDots, pdfMirror, bar, txt, C };
})();
