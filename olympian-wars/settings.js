/* Olympian Wars: the settings, and the one form that changes them (used on the teacher page and by the Settings button in the game).
   Saved in this browser only. In the class version the teacher's laptop is the dealer, so it should read these and use them for everyone. */
(root => {
  const KEY = 'olympian_wars_settings';
  const LIST = [
    { id: 'timer', name: 'Timer', kind: 'tick', normal: true, note: 'Turn it off to let everyone take as long as they like.' },
    { id: 'turn', name: 'Seconds for a turn', normal: 30, min: 10, max: 180, note: 'Then the player just collects 1 obol.' },
    { id: 'answer', name: 'Seconds to answer', normal: 10, min: 5, max: 90, note: 'To accept, block or call a bluff. Then it counts as Accept.' },
    { id: 'pause', name: 'Seconds between moves', normal: 2, min: 1, max: 8, note: 'How long each result stays up so everyone can read it.' },
    { id: 'players', name: 'Players at a table', normal: 4, min: 3, max: 6, next: 1, note: 'From 3 to 6. Four is about 25 turns.' },
    { id: 'obols', name: 'Obols to start with', normal: 4, min: 1, max: 10, next: 1, note: 'Zeus costs 3 and Divine Wrath costs 5.' },
    { id: 'hadesOnce', name: 'Hades only once a game', kind: 'tick', normal: false, next: 1, note: 'Each player can bring back one god, not more.' }
  ];
  let mem = null;   // used if the browser will not save
  const tidy = (s, v) => s.kind === 'tick' ? (typeof v === 'boolean' ? v : s.normal) : Number.isFinite(+v) && v !== '' && v !== null && v !== undefined ? Math.min(s.max, Math.max(s.min, Math.round(+v))) : s.normal;
  function read() { let v = mem; try { v = JSON.parse(localStorage.getItem(KEY)) || mem; } catch (e) { /* use mem */ } const o = {}; LIST.forEach(s => { o[s.id] = tidy(s, (v || {})[s.id]); }); return o; }
  function save(v) { mem = v; try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) { /* kept in mem */ } }
  const CSS = '.ows{border-collapse:collapse;width:auto;max-width:760px}.ows td{padding:9px 12px 9px 0;border-bottom:1px solid #8886;vertical-align:middle;text-align:left}.ows label{font-weight:700}.ows small{display:block;font-size:15px;opacity:.85}.ows input[type=number]{width:84px;font:700 19px Arial;padding:7px;border-radius:8px;border:2px solid #7a6a5a;background:#fff;color:#140e0b}.ows input[type=checkbox]{width:26px;height:26px}';
  // Draws the form in el. Every change saves straight away.
  function form(el, btn, changed) {
    const v = read(), wrap = document.createElement('div');
    wrap.innerHTML = `<style>${CSS}</style><table class="ows">${LIST.map(s => `<tr><td>${s.kind === 'tick' ? `<input type="checkbox" id="ows-${s.id}" ${v[s.id] ? 'checked' : ''}>` : `<input type="number" id="ows-${s.id}" min="${s.min}" max="${s.max}" value="${v[s.id]}">`}</td><td><label for="ows-${s.id}">${s.name}</label><small>${s.note}${s.next ? ' Starts with the next new game.' : ''}</small></td></tr>`).join('')}</table><p><button type="button" class="${btn}" data-normal>Back to normal</button> <span role="status" data-said></span></p>`;
    el.append(wrap);
    const said = t => { wrap.querySelector('[data-said]').textContent = t; if (changed) changed(); };
    wrap.addEventListener('change', e => {
      const s = LIST.find(x => 'ows-' + x.id === e.target.id); if (!s) return;
      const now = read(), typed = e.target.value; now[s.id] = tidy(s, s.kind === 'tick' ? e.target.checked : typed); save(now);
      if (s.kind !== 'tick') e.target.value = now[s.id];
      said(s.kind !== 'tick' && +typed !== now[s.id] ? `Saved as ${now[s.id]} (it can be ${s.min} to ${s.max})` : 'Saved');
    });
    wrap.querySelector('[data-normal]').addEventListener('click', () => { const o = {}; LIST.forEach(s => { o[s.id] = s.normal; const i = wrap.querySelector('#ows-' + s.id); if (s.kind === 'tick') i.checked = s.normal; else i.value = s.normal; }); save(o); said('Back to normal'); });
  }
  root.OWSettings = { LIST, read, save, form };
})(window);
