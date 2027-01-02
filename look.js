/* Shared look: light or dark theme, one drawing and one short description per test. Loaded in <head>, before the page shows */
const LOOK = (() => {
  const H = document.documentElement, KEY = 'wp_theme';
  const dark = matchMedia('(prefers-color-scheme: dark)');
  const saved = () => { try { const x = localStorage.getItem(KEY); return x === 'light' || x === 'dark' ? x : null; } catch { return null; } };
  let now;
  const apply = () => {
    H.dataset.theme = now;
    let m = document.querySelector('meta[name=theme-color]');
    if (!m) { m = document.createElement('meta'); m.name = 'theme-color'; document.head.append(m); }
    m.content = now === 'dark' ? '#050812' : '#eef4f7';
  };
  /* no choice yet: follow the device */
  const init = () => { now = saved() || (dark.matches ? 'dark' : 'light'); apply(); };
  init();

  const DRAW = {
    detailed: '<path class="sh" d="M60 8L100 37L85 86H35L20 37Z"/><path d="M60 22L88 41L72 70L40 78L36 42Z" fill="#5fd6e8"/><path d="M60 22L88 41L60 52Z" fill="#bdeef6"/><path d="M60 52L40 78L36 42Z" fill="#2f9fb8"/>',
    management: '<path d="M14 84L40 26L66 84Z" fill="#5fd6e8"/><path d="M40 26L66 84H40Z" fill="#2f9fb8"/><path d="M50 84L82 12L112 84Z" fill="#ffc95c"/><path d="M82 12L112 84H82Z" fill="#d9922e"/><circle cx="26" cy="18" r="8" fill="#ff7a66"/>',
    circle: '<circle cx="46" cy="50" r="34" fill="#5fd6e8"/><circle cx="76" cy="50" r="34" fill="#ff7a66"/><path d="M61 19.500a34 34 0 0 1 0 61a34 34 0 0 1 0-61z" fill="#ffe2a6"/>',
    disc: '<path d="M58 48V12A38 38 0 0 0 22 48Z" fill="#58b8f0"/><path d="M62 48V12A38 38 0 0 1 98 48Z" fill="#ff7a66"/><path d="M58 52V88A38 38 0 0 1 22 52Z" fill="#6fd0a0"/><path d="M62 52V88A38 38 0 0 0 98 52Z" fill="#ffc95c"/><g font-family="system-ui,sans-serif" font-size="19" font-weight="700" fill="#10202f" text-anchor="middle"><text x="44" y="41">C</text><text x="76" y="41">D</text><text x="76" y="71">I</text><text x="44" y="71">S</text></g>',
    mirror: '<path d="M56 12V88L14 62V34Z" fill="#5fd6e8"/><path d="M56 12V50L14 34Z" fill="#bdeef6"/><path d="M64 12V88L106 62V34Z" fill="#ffc95c"/><path d="M64 12V50L106 34Z" fill="#ffe2a6"/>',
    decision: '<path d="M60 92V58L26 22" stroke="#2f9fb8" stroke-width="13" fill="none" stroke-linejoin="round"/><path d="M60 58L94 22" stroke="#ffc95c" stroke-width="13"/><circle cx="26" cy="20" r="12" fill="#5fd6e8"/><circle cx="94" cy="20" r="12" fill="#ff7a66"/>',
    situations: '<path d="M12 74Q28 40 44 62T76 50T108 20" stroke="#ff7a66" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M12 88H108" stroke="#2f9fb8" stroke-width="7" stroke-linecap="round"/><circle cx="108" cy="20" r="9" fill="#ffc95c"/>'
  };
  /* title, length, what it looks at, label of the list, list, reliability, link */
  const INFO = {
    en: {
      detailed: ['Detailed work profile', '104 statements', 'Your personality through five broad traits, from extraversion to sensitivity to stress, with 26 detailed facets compared with a published sample.', '', [], 'From a published, public-domain questionnaire (IPIP-NEO-120). This shortened version has not been validated.', 'detailed.html'],
      management: ['Management styles', '30 statements, about 4 minutes', 'When you lead: do you decide alone, with others, or hand over the decision?', 'The three styles', [['Authoritarian', 'you decide, say what to do and how, and check closely'], ['Participative', 'you ask for ideas and keep the final decision'], ['Delegative', 'you let others decide what to do and how']], 'Leadership Style Survey by Donald Clark. A training tool, not validated.', 'management.html?lang=en'],
      circle: ['Interpersonal style', '32 statements, about 4 minutes', 'How you are with other people, placed on a circle: from reserved to assertive, and from distant to warm. It describes eight styles.', '', [], 'From a published, studied, public-domain questionnaire (IPIP-IPC).', 'circle.html?lang=en'],
      disc: ['DISC', '16 statements, about 2 minutes', 'Dominance, Influence, Steadiness, Conscientiousness: four ways of behaving with others, whose initials give the name.', 'What DISC stands for', [['D, Dominance', 'pushing, competing, wanting influence'], ['I, Influence', 'enjoying lively groups, humour and being liked'], ['S, Steadiness', 'preferring cooperation and avoiding criticism'], ['C, Conscientiousness', 'being reserved, orderly and careful with details']], 'Popular, but with little scientific support. From the Open-Source Psychometrics Project.', 'disc.html?lang=en'],
      mirror: ['Mirror', '4 estimates, about 1 minute', 'Guess your DISC profile, then compare it with what your answers say. Best done before the DISC test.', '', [], 'An exercise written for this app, not validated. No score, and not part of the synthesis.', 'mirror.html?lang=en'],
      decision: ['Decision-making style', '25 statements, about 3 minutes', 'How you make important decisions.', 'The five styles', [['Rational', 'you check facts and compare options'], ['Intuitive', 'you trust your instincts'], ['Dependent', 'you seek advice and support'], ['Avoidant', 'you put the decision off'], ['Spontaneous', 'you decide in the moment']], 'Published and studied questionnaire (GDMS).', 'decision.html?lang=en'],
      situations: ['Under pressure: work situations', '3 situations, about 3 minutes', 'Rate yourself first, then choose what you would really do when things get tense. You compare the two yourself.', '', [], 'A reflection exercise written for this app. No score, not validated, and not part of the synthesis.', 'situations.html?lang=en']
    },
    fr: {
      detailed: ['Profil au travail', '104 phrases', 'Votre personnalité à travers cinq grands traits, de l\'extraversion à la sensibilité au stress, avec 26 facettes détaillées, comparées à un échantillon publié.', '', [], 'Tiré d\'un questionnaire publié du domaine public (IPIP-NEO-120). Traduction maison. Ni cette version raccourcie ni la traduction ne sont validées.', 'profil.html'],
      management: ['Styles de management', '30 phrases, environ 4 minutes', 'Quand vous dirigez : décidez-vous seul, avec les autres, ou leur laissez-vous la décision ?', 'Les trois styles', [['Autoritaire', 'vous décidez, dites quoi faire et comment, et contrôlez de près'], ['Participatif', 'vous demandez des idées et gardez la décision finale'], ['Délégatif', 'vous laissez les autres décider quoi faire et comment']], 'Leadership Style Survey de Donald Clark. Outil de formation, non validé. Traduction maison.', 'management.html?lang=fr'],
      circle: ['Style relationnel', '32 phrases, environ 4 minutes', 'Votre façon d\'être avec les autres, placée sur un cercle : de réservé à affirmé, et de distant à chaleureux. Il décrit huit styles.', '', [], 'Tiré d\'un questionnaire publié et étudié, du domaine public (IPIP-IPC). Traduction maison, non validée.', 'circle.html?lang=fr'],
      disc: ['DISC', '16 phrases, environ 2 minutes', 'Dominance, Influence, Stabilité, Conformité : quatre façons de se comporter avec les autres, dont les initiales donnent le nom.', 'Ce que veut dire DISC', [['D, Dominance', 'mettre la pression, rivaliser, vouloir de l\'influence'], ['I, Influence', 'aimer les groupes animés et l\'humour, et vouloir que les autres vous apprécient'], ['S, Stabilité', 'préférer la coopération et éviter de critiquer'], ['C, Conformité', 'garder une certaine réserve, aimer l\'ordre et les détails']], 'Populaire, mais peu étayé par la science. De l\'Open-Source Psychometrics Project. Traduction maison.', 'disc.html?lang=fr'],
      mirror: ['Miroir', '4 estimations, environ 1 minute', 'Devinez votre profil DISC, puis comparez-le à ce que disent vos réponses. À faire de préférence avant le DISC.', '', [], 'Exercice écrit pour cette appli, non validé. Sans score, et hors synthèse.', 'mirror.html?lang=fr'],
      decision: ['Style de décision', '25 phrases, environ 3 minutes', 'Votre façon de prendre des décisions importantes.', 'Les cinq styles', [['Rationnel', 'vous vérifiez les faits et comparez les options'], ['Intuitif', 'vous vous fiez à votre instinct'], ['Dépendant', 'vous cherchez conseil et soutien'], ['Évitant', 'vous repoussez la décision'], ['Spontané', 'vous décidez sur le moment']], 'Questionnaire publié et étudié (GDMS). Traduction maison, non validée.', 'decision.html?lang=fr'],
      situations: ['Sous pression : situations de travail', '3 situations, environ 3 minutes', 'Évaluez-vous d\'abord, puis choisissez ce que vous feriez vraiment quand la tension monte. Vous comparez les deux vous-même.', '', [], 'Exercice de réflexion écrit pour cette appli. Sans score, non validé, et hors synthèse.', 'situations.html?lang=fr']
    }
  };
  const W = { en: { dark: 'Dark', light: 'Light', to: { dark: 'Switch to the dark theme', light: 'Switch to the light theme' }, how: 'Instructions and details', start: 'Start' },
              fr: { dark: 'Sombre', light: 'Clair', to: { dark: 'Passer au thème sombre', light: 'Passer au thème clair' }, how: 'Consignes et précisions', start: 'Commencer' } };
  const draw = k => `<svg class="draw" viewBox="0 0 120 100" aria-hidden="true">${DRAW[k]}</svg>`;
  const list = x => `<dl class="keys">${x.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`;
  /* home page */
  const card = (k, l) => {
    const [t, n, d, kt, ks, s, u] = INFO[l][k];
    const keys = !ks.length ? '' : k === 'disc' ? `<h3>${kt}</h3>${list(ks)}` : `<details><summary>${kt}</summary>${list(ks)}</details>`;
    return `<article class="${l}" lang="${l}"><div class="ch">${draw(k)}<div><h2>${t}</h2><p class="s">${n}</p></div></div><p>${d}</p>${keys}<p class="s">${s}</p><a href="${u}">${W[l].start}</a></article>`;
  };
  /* before the first statement: what the test looks at, how to answer, privacy; the rest folded */
  const about = (k, l) => `<div class="about">${draw(k)}<p>${INFO[l][k][2]}</p></div>`;
  const intro = (k, l, a) => {
    const strong = a.filter(x => x.startsWith('<strong>')), rest = a.slice(1);
    const brief = x => (x.match(/^<strong>.*?<\/strong>[^.]*\./) || [x])[0];
    return about(k, l) + [a[0], ...strong.map(brief)].map(x => `<p>${x}</p>`).join('') + `<details><summary>${W[l].how}</summary>${rest.map(x => `<p>${x}</p>`).join('')}</details>`;
  };
  /* progress towards the synthesis: one part per test. A = saved scores. A result that is left out does not count */
  const ORDER = ['disc', 'circle', 'decision', 'management', 'detailed'];
  const usable = A => ORDER.filter(k => A[k] && !(k === 'detailed' ? A[k].bad : A[k].flat));
  const G = { en: { n: (a, b) => a + ' of ' + b + ' tests', none: 'Two tests open the synthesis.', one: 'One more test opens the synthesis.', some: 'The synthesis is open. Each test you add makes it more complete.', all: 'The synthesis is complete.', out: 'left out, take it again', ok: 'done', no: 'not taken yet', short: { detailed: 'Profile', circle: 'Relating', management: 'Manager', disc: 'DISC', decision: 'Decision' } },
              fr: { n: (a, b) => a + (a > 1 ? ' tests' : ' test') + ' sur ' + b, none: 'Deux tests ouvrent la synthèse.', one: 'Encore un test pour ouvrir la synthèse.', some: 'La synthèse est ouverte. Chaque test ajouté la complète.', all: 'La synthèse est complète.', out: 'écarté, à repasser', ok: 'passé', no: 'pas encore passé', short: { detailed: 'Profil', circle: 'Relation', management: 'Manager', disc: 'DISC', decision: 'Décision' } } };
  const gauge = (A, l) => { const g = G[l], u = usable(A), n = u.length, N = ORDER.length;
    return `<div class="gauge"><p><strong>${g.n(n, N)}</strong></p><div class="gbar" role="img" aria-label="${g.n(n, N)}"><b style="width:${n / N * 100}%"></b><i></i></div><ul>${ORDER.map(k => { const on = u.includes(k), out = !on && A[k]; return `<li class="${on ? 'on' : out ? 'out' : ''}"><a href="${INFO[l][k][6]}" aria-label="${INFO[l][k][0]}: ${on ? g.ok : out ? g.out : g.no}">${draw(k)}<span>${g.short[k]}</span></a></li>`; }).join('')}</ul><p class="gs">${n === 0 ? g.none : n === 1 ? g.one : n < N ? g.some : g.all}</p></div>`; };
  /* theme button, next to the language button when there is one */
  addEventListener('DOMContentLoaded', () => {
    const top = document.querySelector('.top'); if (!top) return;
    const b = document.createElement('button'), lang = document.getElementById('lang');
    b.id = 'theme'; b.type = 'button';
    const name = () => { const l = H.lang === 'fr' ? 'fr' : 'en', o = now === 'dark' ? 'light' : 'dark';
      b.innerHTML = (o === 'dark' ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.500A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500z" fill="currentColor"/></svg>' : '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="5" fill="currentColor"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>') + W[l][o];
      b.setAttribute('aria-label', W[l].to[o]); };
    b.onclick = () => { now = now === 'dark' ? 'light' : 'dark'; try { localStorage.setItem(KEY, now); } catch {} apply(); name(); };
    if (lang) lang.before(b); else top.append(b);
    name(); new MutationObserver(name).observe(H, { attributes: true, attributeFilter: ['lang'] });
    const sync = () => { init(); name(); };
    dark.addEventListener?.('change', sync); addEventListener('storage', sync); addEventListener('pageshow', sync);
  });
  return { gauge, usable, card, about, intro, draw, tests: ['detailed', 'management', 'circle', 'mirror', 'disc', 'decision', 'situations'] };
})();
