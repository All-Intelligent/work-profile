/* Optional voice: read the statements aloud, answer by speaking. Both are off until the person turns them on.
   Reading only uses voices installed on the device. Speech recognition is done by the browser, which may send the audio to its maker's service:
   the page says so and asks before opening the microphone. This app never records, stores or receives audio */
{
  const $ = i => document.getElementById(i), H = document.documentElement, KEY = 'wp_voice', SR = window.SpeechRecognition || window.webkitSpeechRecognition, TTS = window.speechSynthesis;
  const X = {
    en: { read: 'Read aloud', talk: 'Answer by voice', again: 'Repeat', r: 'Listen', m: 'Microphone', on: 'on', off: 'off', code: 'en-US', yes: 'Turn on the microphone', no: 'Cancel',
      warnNet: 'Your browser does the speech recognition, and may send the sound to its maker\'s service (Google for Chrome, for example). Nothing else leaves your device, and this app keeps no recording. In a shared space, others can hear your answers.',
      warnLoc: 'Speech recognition runs on your device, and this app keeps no recording. In a shared space, others can hear your answers.',
      hint: n => 'Say a number from 1 to ' + n + ', "next", "back" or "repeat".', listen: 'Listening…', got: v => 'Heard: ' + v + '. Say "back" to correct it.', miss: 'Not understood.', pause: 'The microphone is paused.', go: 'Speak',
      deny: 'The microphone is blocked. Allow it in the browser settings to answer by voice.', fail: 'Voice answers do not work here right now. You can still tap your answers.', novoice: 'No English voice is installed on this device, so the statements cannot be read aloud.' },
    fr: { read: 'Lire à voix haute', talk: 'Répondre à la voix', again: 'Répéter', r: 'Lecture', m: 'Micro', on: 'oui', off: 'non', code: 'fr-FR', yes: 'Activer le micro', no: 'Annuler',
      warnNet: 'C\'est votre navigateur qui reconnaît la voix, et il peut envoyer le son au service de son éditeur (Google pour Chrome, par exemple). Rien d\'autre ne quitte votre appareil, et l\'appli ne garde aucun enregistrement. Dans un lieu partagé, on peut entendre vos réponses.',
      warnLoc: 'La reconnaissance de la voix se fait sur votre appareil, et l\'appli ne garde aucun enregistrement. Dans un lieu partagé, on peut entendre vos réponses.',
      hint: n => 'Dites un chiffre de 1 à ' + n + ', « suivant », « retour » ou « répéter ».', listen: 'Je vous écoute…', got: v => 'Compris : ' + v + '. Dites « retour » pour corriger.', miss: 'Je n\'ai pas compris.', pause: 'Le micro est en pause.', go: 'Parler',
      deny: 'Le micro est bloqué. Autorisez-le dans les réglages du navigateur pour répondre à la voix.', fail: 'La réponse à la voix ne marche pas ici pour le moment. Vous pouvez toujours toucher vos réponses.', novoice: 'Aucune voix française n\'est installée sur cet appareil : les phrases ne peuvent pas être lues.' } };
  const IC = { r: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 8.500a5 5 0 0 1 0 7M18.500 6a8.500 8.500 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    m: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M6 11a6 6 0 0 0 12 0M12 17v4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>' };
  const WORDS = {
    en: [/\b(1|one|won)\b/, /\b(2|two|too)\b/, /\b(3|three)\b/, /\b(4|four)\b/, /\b(5|five)\b/, /\b(next|continue)\b/, /\b(back|previous)\b/, /\b(repeat|again)\b/],
    fr: [/(^|\s)(1|un|une)(?=\s|$)/, /(^|\s)(2|deux)(?=\s|$)/, /(^|\s)(3|trois)(?=\s|$)/, /(^|\s)(4|quatre)(?=\s|$)/, /(^|\s)(5|cinq)(?=\s|$)/, /suivant|continue/, /retour|précédent|corrige/, /répète|répéter|repete/] };
  const L = () => H.lang === 'fr' ? 'fr' : 'en', t = () => X[L()];
  const set = { read: false, talk: false };
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (s) { set.read = s.read === true; set.talk = s.talk === true; } } catch {}
  const keep = () => { try { if (set.read || set.talk) localStorage.setItem(KEY, JSON.stringify(set)); else localStorage.removeItem(KEY); } catch {} };
  if (!SR) set.talk = false; if (!TTS) set.read = false;

  const box = document.createElement('div'); box.className = 'voice';
  box.innerHTML = '<div class="vb"><button type="button" id="v-read"></button><button type="button" id="v-talk"></button><button type="button" id="v-again"></button></div><div id="v-ask" hidden><p></p><div class="vb"><button type="button" class="main" id="v-yes"></button><button type="button" id="v-no"></button></div></div><p id="v-msg" class="soft" role="status"></p>';
  $('n').before(box);
  $('v-read').hidden = !TTS; $('v-talk').hidden = !SR; box.hidden = !TTS && !SR;
  const say = s => { $('v-msg').textContent = s; };

  const open = () => !$('test').hidden && !!document.getElementById('item').textContent && ($('rng') || $('opts').dataset.choices === '1' || choices().length);
  /* numbered options: only the work situations page has them */
  function choices() { return /situations/.test(location.pathname) && !$('rng') ? [...$('opts').querySelectorAll('button')] : []; }
  const text = () => { const a = [], c = $('ctx'); if (c && !c.hidden) a.push(c.textContent); a.push($('item').textContent); if ($('def')) a.push($('def').textContent); choices().forEach((b, k) => a.push((k + 1) + '. ' + b.textContent)); return a; };

  const voice = () => { const l = L(), v = TTS.getVoices().filter(x => x.localService && x.lang.toLowerCase().replace('_', '-').startsWith(l)); return v.find(x => x.lang.replace('_', '-') === t().code) || v[0]; };
  let turn = 0, rec = null, quiet = 0, hold = 0, allowed = false, local = false, busy = false;
  const stopTalk = () => { const r = rec; rec = null; if (r) { r.onend = r.onresult = r.onerror = null; try { r.abort(); } catch {} } };
  const stop = () => { turn++; clearTimeout(hold); busy = false; if (TTS) TTS.cancel(); stopTalk(); };

  const read = then => {
    const my = turn, v = voice();
    if (!v) { say(t().novoice); then(); return; }
    const parts = text(); busy = true;
    const next = k => { if (my !== turn) return; if (k >= parts.length) { busy = false; then(); return; }
      const u = new SpeechSynthesisUtterance(parts[k]); u.voice = v; u.lang = v.lang; let done = false; const end = () => { if (!done) { done = true; next(k + 1); } }; u.onend = end; u.onerror = end; TTS.speak(u); };
    next(0);
  };
  const listen = () => {
    if (!set.talk || !allowed || !open() || document.hidden) return; stopTalk();
    const my = turn, r = rec = new SR(), c = choices(), n = c.length || 5; let heard = false;
    r.lang = t().code; r.maxAlternatives = 5; r.interimResults = false; r.continuous = false; if (local) { try { r.processLocally = true; } catch {} }
    r.onresult = e => { if (my !== turn) return; heard = true; quiet = 0;
      const alt = [...e.results[e.results.length - 1]].map(x => x.transcript.toLowerCase().replace(/[.,!?]/g, ' ').trim());
      let k = -1; for (const a of alt) { const hits = WORDS[L()].map((w, i) => w.test(a) ? i : -1).filter(i => i >= 0); if (hits.length === 1) { k = hits[0]; break; } }
      if (k < 0 || (k < 5 && k >= n)) { say(t().miss + ' ' + t().hint(n)); setTimeout(() => my === turn && listen(), 300); return; }
      if (k === 7) { start(true); return; }
      if (k === 6) { if (!$('prev').disabled) { $('prev').click(); } else start(true); return; }
      if (k === 5) { if (!$('next').disabled) $('next').click(); else { say(t().hint(n)); setTimeout(() => my === turn && listen(), 300); } return; }
      if (c.length) c[k].click(); else { const q = $('rng'); q.value = k + 1; q.dispatchEvent(new Event('input', { bubbles: true })); }
      say(t().got(k + 1)); clearTimeout(hold); hold = setTimeout(() => { if (my === turn && !$('next').disabled) $('next').click(); }, 1300); };
    r.onerror = e => { if (my !== turn) return; if (e.error === 'not-allowed' || e.error === 'service-not-allowed') { heard = true; off(t().deny); } else if (e.error !== 'no-speech' && e.error !== 'aborted') { heard = true; off(t().fail); } };
    /* phones play a sound each time the microphone opens: after two silences, wait for a tap */
    r.onend = () => { if (my !== turn || heard) return; if (++quiet < 2) listen(); else { rec = null; say(t().pause); paint(); } };
    try { r.start(); say(t().listen + ' ' + t().hint(n)); } catch { off(t().fail); }
    paint();
  };
  const off = m => { set.talk = false; allowed = false; keep(); stop(); paint(); say(m); };
  const start = force => { stop(); quiet = 0; if (!open()) return; if (set.read || force) { if (TTS && (set.read || voice())) { read(listen); return; } } listen(); };

  function paint() {
    const x = t(), c = L() === 'fr' ? '\u00a0: ' : ': ', b = (i, icon, short, long, on) => { const e = $(i); e.setAttribute('aria-pressed', on); e.setAttribute('aria-label', long); e.innerHTML = icon + '<span>' + short + c + (on ? x.on : x.off) + '</span>'; };
    b('v-read', IC.r, x.r, x.read, set.read); b('v-talk', IC.m, x.m, x.talk, set.talk);
    const idle = set.talk && allowed && !rec && !busy; $('v-again').hidden = !set.read && !idle; $('v-again').textContent = idle && !set.read ? x.go : x.again;
    $('v-yes').textContent = x.yes; $('v-no').textContent = x.no; $('v-ask').querySelector('p').textContent = local ? x.warnLoc : x.warnNet;
  }
  const ask = async () => { try { local = typeof SR.available === 'function' && await SR.available({ langs: [t().code], processLocally: true }) === 'available'; } catch { local = false; } paint(); $('v-ask').hidden = false; $('v-yes').focus(); };
  $('v-read').onclick = () => { set.read = !set.read; keep(); say(''); paint(); if (set.read) start(); else { stop(); if (set.talk) listen(); } paint(); };
  $('v-talk').onclick = () => { if (set.talk && allowed) { set.talk = false; allowed = false; keep(); stop(); say(''); paint(); if (set.read) start(); } else if ($('v-ask').hidden) ask(); else $('v-ask').hidden = true; };
  $('v-yes').onclick = () => { $('v-ask').hidden = true; set.talk = allowed = true; keep(); start(); paint(); };
  $('v-no').onclick = () => { $('v-ask').hidden = true; set.talk = false; keep(); paint(); };
  $('v-again').onclick = () => { start(set.read); paint(); };

  /* a new statement, or the end of the test */
  let last = '', wait = 0;
  const moved = () => { clearTimeout(wait); wait = setTimeout(() => { const on = open(), k = on ? L() + text().join('|') : ''; if (k === last) return; last = k; stop(); paint(); if (!on) { say(''); return; } if ((set.read || (set.talk && allowed)) && !document.hidden) start(); }, 120); };
  new MutationObserver(moved).observe($('item'), { childList: true, characterData: true, subtree: true });
  new MutationObserver(moved).observe($('test'), { attributes: true, attributeFilter: ['hidden'] });
  new MutationObserver(() => { $('v-ask').hidden = true; paint(); }).observe(H, { attributes: true, attributeFilter: ['lang'] });
  /* touching an answer by hand stops the microphone's pending step */
  $('opts').addEventListener('pointerdown', () => { clearTimeout(hold); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) { stop(); paint(); } });
  addEventListener('pagehide', stop);
  document.addEventListener('wp-pause', () => { stop(); paint(); });
  /* browsers only allow sound after a first touch; the microphone is asked for again on each page */
  if (set.talk) { allowed = true; }
  last = open() ? L() + text().join('|') : ''; paint();
  if (set.read || set.talk) { const go = e => { removeEventListener('click', go); if (!e.target.closest?.('.voice')) start(); }; if (navigator.userActivation?.hasBeenActive) start(); else addEventListener('click', go); }
  if (TTS) TTS.addEventListener?.('voiceschanged', paint);
}
