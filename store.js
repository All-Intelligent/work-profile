/* Keeps computed scores (never the answers) in this browser tab, for the combined synthesis. Nothing is sent.
   sessionStorage is emptied when the tab or the app is closed; "Erase" empties it at once. */
const WP = (() => {
  const K = ['wp_detailed', 'wp_circle', 'wp_management', 'wp_disc', 'wp_decision', 'wp_situations'];
  const get = k => { try { const x = JSON.parse(sessionStorage.getItem(k)); return x && x.v === 1 ? x : null; } catch { return null; } };
  const drop = k => { try { sessionStorage.removeItem(k); } catch {} };
  const load = () => ({ detailed: get(K[0]), circle: get(K[1]), management: get(K[2]), disc: get(K[3]), decision: get(K[4]), situations: get(K[5]) });
  const count = () => Object.values(load()).filter(Boolean).length;
  return {
    load, count, drop, clear: () => K.forEach(drop),
    save: (k, x) => { try { sessionStorage.setItem(k, JSON.stringify({ v: 1, ...x })); } catch {} },
    /* adds the link to the synthesis under a result, once two tests are done */
    link: (box, lang) => {
      let a = box.querySelector('.syn');
      if (count() < 2) { if (a) a.remove(); return; }
      if (!a) { a = document.createElement('a'); a.className = 'syn'; a.style.cssText = 'display:inline-flex;align-items:center;min-height:44px;color:inherit;font-weight:600;text-underline-offset:3px'; box.append(a); }
      a.href = 'synthesis.html?lang=' + lang; a.textContent = lang === 'fr' ? 'Voir la synthèse des tests' : 'See the combined synthesis';
    }
  };
})();
