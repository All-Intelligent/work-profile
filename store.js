/* Keeps computed scores (never the answers), the list of completed tests and the text of "Working with me" on this device,
   for the combined synthesis. Nothing is sent. All of it stays in localStorage until "Reset". */
const WP = (() => {
  const K = ['wp_detailed', 'wp_circle', 'wp_management', 'wp_disc', 'wp_decision'];
  const get = k => { try { const x = JSON.parse(localStorage.getItem(k)); return x && x.v === 1 ? x : null; } catch { return null; } };
  const drop = k => { try { localStorage.removeItem(k); } catch {} };
  const load = () => ({ detailed: get(K[0]), circle: get(K[1]), management: get(K[2]), disc: get(K[3]), decision: get(K[4]) });
  const count = () => Object.values(load()).filter(Boolean).length;
  /* scores saved by the previous version, in the tab only */
  try { K.forEach(k => { const x = sessionStorage.getItem(k); if (x && !localStorage.getItem(k)) localStorage.setItem(k, x); sessionStorage.removeItem(k); }); } catch {}
  const DONE = 'wp_done';
  const done = () => { let a = []; try { const x = JSON.parse(localStorage.getItem(DONE)); if (x && x.v === 1 && Array.isArray(x.done)) a = x.done; } catch {} return K.filter(k => a.includes(k) || get(k)); };
  /* "Working with me": only what the person wrote or added */
  const MAN = 'wp_manual';
  const notes = () => { try { const x = JSON.parse(localStorage.getItem(MAN)); return x && x.v === 1 && x.t ? x.t : {}; } catch { return {}; } };
  const saveNotes = t => { try { if (Object.values(t).some(Boolean)) localStorage.setItem(MAN, JSON.stringify({ v: 1, t })); else localStorage.removeItem(MAN); return true; } catch { return false; } };
  /* Speed check: average time to the first answer of each statement. Times stay in memory; only yes or no is saved */
  const FAST = { en: 'You answered quickly: under 1.5 seconds per statement on average. If you did not read everything, take this result with care, or start again.', fr: 'Vous avez répondu vite : moins de 1,5 seconde par phrase en moyenne. Si vous n\'avez pas tout lu, prenez ce résultat avec prudence, ou recommencez.' };
  const timer = () => {
    let at = 0, on = -1, T = {};
    return {
      see: i => { if (i !== on) { on = i; at = performance.now(); } },
      pick: i => { if (!(i in T) && i === on) T[i] = Math.min(performance.now() - at, 10000); },
      reset: () => { on = -1; T = {}; },
      fast: n => { const v = Object.values(T); return v.length === n && v.reduce((a, b) => a + b, 0) / n < 1500; }
    };
  };
  /* set when the last result could not be saved (storage full or blocked) */
  let lost = false;
  const LOST = { en: 'This result could not be saved on this device, so the synthesis cannot use it. Export it before you leave this page.', fr: 'Ce résultat n\'a pas pu être enregistré sur cet appareil : la synthèse ne pourra pas l\'utiliser. Exportez-le avant de quitter cette page.' };
  /* "Mirror": the person's own estimate, from 1 to 5 per DISC style, and whether the DISC result already existed, and their own notes */
  const MIR = 'wp_mirror';
  const mirror = { get: () => get(MIR), drop: () => drop(MIR), save: x => { try { localStorage.setItem(MIR, JSON.stringify({ v: 1, ...x })); return true; } catch { return false; } } };
  return {
    mirror, timer, FAST, load, count, drop, done, notes, saveNotes,
    clear: () => { K.forEach(drop); drop(MIR); try { localStorage.removeItem(DONE); localStorage.removeItem(MAN); } catch {} },
    save: (k, x) => {
      lost = false;
      try { localStorage.setItem(k, JSON.stringify({ v: 1, ...x })); } catch { lost = true; }
      try { localStorage.setItem(DONE, JSON.stringify({ v: 1, done: [...new Set([...done(), k])] })); } catch {}
    },
    /* adds the link to the synthesis under a result, once two tests are done */
    link: (box, lang) => {
      let w = box.parentNode.querySelector('.lost');
      if (!lost) { if (w) w.remove(); }
      else { if (!w) { w = document.createElement('p'); w.className = 'lost'; w.setAttribute('role', 'status'); w.style.cssText = 'margin-top:12px;font-weight:700'; box.after(w); } w.textContent = LOST[lang]; }
      let a = box.querySelector('.syn');
      if (count() < 2) { if (a) a.remove(); return; }
      if (!a) { a = document.createElement('a'); a.className = 'syn'; a.style.cssText = 'display:inline-flex;align-items:center;min-height:44px;color:inherit;font-weight:600;text-underline-offset:3px'; box.append(a); }
      a.href = 'synthesis.html?lang=' + lang; a.textContent = lang === 'fr' ? 'Voir la synthèse des tests' : 'See the combined synthesis';
    }
  };
})();
