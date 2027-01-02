/* Help and tutorial. Both open over the page, so that opening them during a test does not lose the answers */
{
  const H = document.documentElement, KEY = 'wp_tour', $ = i => document.getElementById(i), L = () => H.lang === 'fr' ? 'fr' : 'en';
  const page = location.pathname.split('/').pop().replace('.html', '') || 'index', home = page === 'index';
  const X = {
    en: { help: 'Help', tour: 'Tutorial', close: 'Close', back: 'Back', next: 'Next', end: 'Done', again: 'See the tutorial', step: (a, b) => 'Step ' + a + ' of ' + b,
      cardH: 'First time here?', cardP: 'Five short steps to see how it works. About a minute.', cardGo: 'Start the tutorial', cardNo: 'No thanks',
      H: [
        ['start', 'Where do I start?', ['If you have 3 minutes: the mirror, then DISC. You guess your profile first, then compare.', 'If you have 10 minutes: add one or two short tests, such as interpersonal style and decision-making style.', 'The work profile is the most complete: 104 statements. Take it when you have a quiet moment.', 'The synthesis opens once you have taken two tests.']],
        ['answer', 'How do I answer?', ['Tap the line, or slide along it. The handle only appears once you have answered, so that it does not suggest anything.', 'Then tap "Next". "Back" lets you change the previous answer.', 'On a computer, keys 1 to 5 answer directly.', 'Answer as you usually are, not as you would like to be. No answer is right or wrong.', 'Finish a test in one go: closing the page erases the answers in progress.']],
        ['voice', 'Listen and answer by voice', ['"Listen" reads each statement aloud, with a voice installed on your device.', '"Microphone" lets you say a number, "next", "back" or "repeat".', 'Both are off at the start. Tap the button again to turn one off.', 'With the microphone, your browser may send the sound to its maker\'s service to recognise it.']],
        ['read', 'How do I read my results?', ['Start with "In short", next to the wolf.', 'In the work profile, the red mark is you and the grey area is the average of a sample of US volunteers. Being outside it is a difference, not a fault.', 'In the mirror, the ring is your estimate and the dot your answers.', 'In the synthesis, each drawing is a test, placed on the side it points to. "Both sides" is common: it often depends on the situation.', 'Each result ends with its limits. They are worth reading.']],
        ['share', 'Keep or share a result', ['"Export (PDF)" saves a file on your device. "Copy as text" lets you paste it elsewhere.', 'Nobody receives your results unless you send them yourself.', 'You can share only the "Working with me" guide, from the synthesis.', 'Think before sharing the more personal parts, such as reactions under tension.']],
        ['data', 'Where does my data go?', ['Your answers are not kept. Your scores, your mirror notes and your guide stay on this device.', 'Anyone who opens the app on this device can see them.', '"Reset", on the home page, erases everything.', 'This app is for reflection. It must not be used to hire, assess or promote.']],
        ['fix', 'Something is not working', ['The app looks out of date: close it completely, then open it again with a connection.', 'The PDF does not export: use "Copy as text".', 'A result has disappeared: private browsing, or clearing the browser\'s data, erases scores.', 'No voice, or no microphone: some browsers do not offer them. You can still tap your answers.', 'The app works offline once it has been opened with a connection.']]
      ],
      T: [
        ['Welcome', 'This app helps you think about how you work. There is no grade, no good or bad profile, and nobody sees your results unless you share them.'],
        ['Answer with a tap', 'Tap the line, or slide along it. Try it here, this one does not count.'],
        ['Where to start', 'The mirror first, then DISC: about 3 minutes. After that, take the tests you like. Two are enough to open the synthesis.'],
        ['Read a result', 'In the mirror, the ring is what you thought and the dot is what your answers say. A gap is something to think about, not a mistake.'],
        ['Your data stays with you', 'Your scores stay on this device, and "Reset" erases them. One exception: if you turn on the microphone, your browser may send the sound to its maker\'s service.']],
      demo: 'I like my coffee very hot.', far: 'Not at all', near: 'Completely', tap: 'Tap the line', ok: v => 'You answered ' + v + '. In a test, you would then tap "Next".', ex: 'Example', me: 'My estimate', ans: 'My answers', go: 'Open the mirror', path: ['Mirror', 'DISC', 'Synthesis'] },
    fr: { help: 'Aide', tour: 'Tutoriel', close: 'Fermer', back: 'Retour', next: 'Suivant', end: 'Terminer', again: 'Voir le tutoriel', step: (a, b) => 'Étape ' + a + ' sur ' + b,
      cardH: 'Première visite ?', cardP: 'Cinq petites étapes pour comprendre comment ça marche. Environ une minute.', cardGo: 'Commencer le tutoriel', cardNo: 'Non merci',
      H: [
        ['start', 'Par où commencer ?', ['Vous avez 3 minutes : le miroir, puis le DISC. Vous devinez d\'abord votre profil, puis vous comparez.', 'Vous avez 10 minutes : ajoutez un ou deux tests courts, comme le style relationnel et le style de décision.', 'Le profil au travail est le plus complet : 104 phrases. Gardez-le pour un moment calme.', 'La synthèse s\'ouvre dès que vous avez passé deux tests.']],
        ['answer', 'Comment répondre ?', ['Touchez la ligne, ou glissez dessus. Le repère n\'apparaît qu\'après votre réponse, pour ne rien suggérer.', 'Touchez ensuite « Suivant ». « Retour » permet de changer la réponse précédente.', 'Sur un ordinateur, les touches 1 à 5 répondent directement.', 'Répondez comme vous êtes d\'habitude, pas comme vous aimeriez être. Aucune réponse n\'est bonne ou mauvaise.', 'Terminez un test en une fois : fermer la page efface les réponses en cours.']],
        ['voice', 'Écouter et répondre à la voix', ['« Lecture » lit chaque phrase, avec une voix installée sur votre appareil.', '« Micro » permet de dire un chiffre, « suivant », « retour » ou « répéter ».', 'Les deux sont désactivés au départ. Touchez de nouveau le bouton pour en couper un.', 'Avec le micro, votre navigateur peut envoyer le son au service de son éditeur pour le reconnaître.']],
        ['read', 'Comment lire mes résultats ?', ['Commencez par « En bref », à côté du loup.', 'Dans le profil au travail, le repère rouge, c\'est vous, et la zone grise est la moyenne d\'un groupe de volontaires américains. Être en dehors est une différence, pas un défaut.', 'Dans le miroir, le cercle est votre estimation et le point vos réponses.', 'Dans la synthèse, chaque dessin est un test, placé du côté où il penche. « Des deux côtés » est courant : cela peut dépendre de la situation.', 'Chaque résultat se termine par ses limites. Elles valent la lecture.']],
        ['share', 'Garder ou partager un résultat', ['« Exporter (PDF) » enregistre un fichier sur votre appareil. « Copier le texte » permet de le coller ailleurs.', 'Personne ne reçoit vos résultats, sauf si vous les envoyez vous-même.', 'Vous pouvez partager seulement le guide « Travailler avec moi », depuis la synthèse.', 'Réfléchissez avant de partager les parties plus personnelles, comme les réactions sous tension.']],
        ['data', 'Où vont mes données ?', ['Vos réponses ne sont pas conservées. Vos scores, vos notes du miroir et votre guide restent sur cet appareil.', 'Toute personne qui ouvre l\'appli sur cet appareil peut les voir.', '« Réinitialiser », sur la page d\'accueil, efface tout.', 'Cette appli sert à réfléchir. Elle ne doit pas servir à recruter, évaluer ou promouvoir.']],
        ['fix', 'Quelque chose ne marche pas', ['L\'appli semble ancienne : fermez-la complètement, puis rouvrez-la avec du réseau.', 'Le PDF ne s\'exporte pas : utilisez « Copier le texte ».', 'Un résultat a disparu : la navigation privée, ou l\'effacement des données du navigateur, supprime les scores.', 'Pas de voix ou pas de micro : certains navigateurs ne les proposent pas. Vous pouvez toujours toucher vos réponses.', 'L\'appli marche sans réseau une fois qu\'elle a été ouverte avec une connexion.']]
      ],
      T: [
        ['Bienvenue', 'Cette appli vous aide à réfléchir à votre façon de travailler. Il n\'y a ni note, ni bon ou mauvais profil, et personne ne voit vos résultats, sauf si vous les partagez.'],
        ['Répondre d\'un geste', 'Touchez la ligne, ou glissez dessus. Essayez ici, cette phrase ne compte pas.'],
        ['Par où commencer', 'Le miroir d\'abord, puis le DISC : environ 3 minutes. Ensuite, passez les tests qui vous tentent. Deux suffisent pour ouvrir la synthèse.'],
        ['Lire un résultat', 'Dans le miroir, le cercle montre ce que vous pensiez et le point ce que disent vos réponses. Un écart donne à réfléchir, ce n\'est pas une erreur.'],
        ['Vos données restent chez vous', 'Vos scores restent sur cet appareil, et « Réinitialiser » les efface. Une seule exception : si vous activez le micro, votre navigateur peut envoyer le son au service de son éditeur.']],
      demo: 'J\'aime mon café très chaud.', far: 'Pas du tout', near: 'Tout à fait', tap: 'Touchez la ligne', ok: v => 'Vous avez répondu ' + v + '. Dans un test, vous toucheriez ensuite « Suivant ».', ex: 'Exemple', me: 'Mon estimation', ans: 'Mes réponses', go: 'Ouvrir le miroir', path: ['Miroir', 'DISC', 'Synthèse'] } };
  for (const q of X.en.H) if (q[0] === 'read') q[2][3] = q[2][3].replace('it often depends', 'it may depend');

  const d = document.createElement('dialog'); d.className = 'hd-dlg'; d.setAttribute('aria-labelledby', 'hp-t');
  d.innerHTML = '<div class="hp-top"><h2 id="hp-t" tabindex="-1"></h2><button type="button" id="hp-x"></button></div><div id="hp-b"></div>';
  let mode = '', k = 0;
  const seen = () => { try { return localStorage.getItem(KEY) === '1'; } catch { return true; } };
  const mark = () => { try { localStorage.setItem(KEY, '1'); } catch {} const c = $('hp-card'); if (c) c.hidden = true; };
  const show = () => { document.dispatchEvent(new Event('wp-pause')); if (!d.open) d.showModal(); d.scrollTop = 0; $('hp-t').focus({ preventScroll: true }); };
  const SEC = { mirror: 'answer', synthesis: 'read', index: 'start' };
  const help = () => { mode = 'help'; const x = X[L()], now = $('res') && !$('res').hidden ? 'read' : SEC[page] || 'answer';
    $('hp-t').textContent = x.help; $('hp-x').textContent = x.close;
    $('hp-b').innerHTML = `<p><button type="button" id="hp-tour">${x.again}</button></p>` + x.H.map(([i, t, a]) => `<details${i === now ? ' open' : ''}><summary>${t}</summary><ul>${a.map(s => `<li>${s}</li>`).join('')}</ul></details>`).join('');
    $('hp-tour').onclick = () => tour(0); show(); };
  const pics = [
    () => '<span class="tw"></span>',
    x => `<div class="td"><strong id="hp-q">${x.demo}</strong><div class="tl" id="hp-l"><input type="range" id="hp-r" min="1" max="5" step="1" value="3" aria-labelledby="hp-q"></div><div class="tn" aria-hidden="true">${[1, 2, 3, 4, 5].map(n => `<span>${n}</span>`).join('')}</div><div class="te" aria-hidden="true"><span>${x.far}</span><span>${x.near}</span></div><p id="hp-m" role="status">${x.tap}</p></div>`,
    x => `<div class="tp">${[LOOK.draw('mirror'), LOOK.draw('disc'), '<span class="tw"></span>'].map((g, i) => `<div>${g}<strong>${i + 1}.\u00a0${x.path[i]}</strong></div>`).join('')}</div>`,
    x => `<div class="td"><p class="soft">${x.ex}</p><div class="ts" role="img" aria-label="${x.me}: 2. ${x.ans}: 4."><i></i><s></s><b class="ring"></b><b class="full"></b></div><p class="tk2"><span><b class="ring"></b>${x.me}</span><span><b class="full"></b>${x.ans}</span></p></div>`,
    () => '<svg class="tv" viewBox="0 0 120 100" aria-hidden="true"><path d="M34 46V32a26 26 0 0 1 52 0v14" fill="none" stroke="#2f9fb8" stroke-width="11"/><rect x="22" y="44" width="76" height="50" rx="9" fill="#ffc95c"/><path d="M60 44h29a9 9 0 0 1 9 9v32a9 9 0 0 1-9 9H60z" fill="#d9922e"/><circle cx="60" cy="65" r="8" fill="#10202f"/><path d="M56 68h8l3 15H53z" fill="#10202f"/></svg>'];
  const tour = n => { mode = 'tour'; k = n; const x = X[L()], [t, p] = x.T[k], last = k === x.T.length - 1;
    $('hp-t').textContent = t; $('hp-x').textContent = x.close;
    $('hp-b').innerHTML = `<p class="soft">${x.step(k + 1, x.T.length)}</p><div class="tg">${pics[k](x)}</div><p class="tx">${p}</p><div class="tb"><button type="button" id="hp-p"${k ? '' : ' hidden'}>${x.back}</button><span></span>${last && home ? `<a class="tgo" href="mirror.html?lang=${L()}">${x.go}</a>` : `<button type="button" class="main" id="hp-n">${last ? x.end : x.next}</button>`}</div>`;
    $('hp-p').onclick = () => tour(k - 1); if ($('hp-n')) $('hp-n').onclick = () => last ? d.close() : tour(k + 1);
    const a = d.querySelector('.tgo'); if (a) a.onclick = mark;
    if (k === 1) { const r = $('hp-r'), f = () => { $('hp-l').classList.add('on'); $('hp-m').textContent = x.ok(r.value); }; r.oninput = r.onclick = f; }
    show(); };
  const redraw = () => { b.setAttribute('aria-label', X[L()].help); b.title = X[L()].help; if (b2) b2.setAttribute('aria-label', X[L()].help); card(); };
  const card = () => { const c = $('hp-card'); if (!c) return; const x = X[L()]; c.hidden = seen(); c.innerHTML = `<div class="ch"><span class="tw"></span><div><h2>${x.cardH}</h2><p>${x.cardP}</p></div></div><div class="hp-cb"><button type="button" class="main">${x.cardGo}</button><button type="button">${x.cardNo}</button></div>`; const [g, n] = c.querySelectorAll('button'); g.onclick = () => tour(0); n.onclick = mark; };

  document.body.append(d);
  $('hp-x').onclick = () => d.close();
  d.addEventListener('click', e => { if (e.target === d) d.close(); });
  d.addEventListener('close', () => { if (mode === 'tour') mark(); });
  /* the tests listen to keys 1 to 5: not while this window is open */
  d.addEventListener('keydown', e => e.stopPropagation());
  const mk = () => { const e = document.createElement('button'); e.type = 'button'; e.className = 'hp-q'; e.textContent = '?'; e.onclick = help; return e; };
  const b = mk(), top = document.querySelector('.top'); let b2 = null;
  if (top) top.append(b);
  /* the work profile hides its top bar after the first statement */
  if ($('side')) { const v = document.querySelector('.voice .vb'); if (v) { b2 = mk(); v.append(b2); } }
  if (home) { const c = document.createElement('section'); c.id = 'hp-card'; c.hidden = true; document.querySelector('header').after(c); }
  redraw(); new MutationObserver(redraw).observe(H, { attributes: true, attributeFilter: ['lang'] });
}
