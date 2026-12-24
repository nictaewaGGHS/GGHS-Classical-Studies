/* Pop-ups on the map pictures: click a place to see what happened there. Clicking anywhere else still zooms the picture.
   The words and the positions are in units/<id>/map-pops.js (see tools/unit-pages/map-pops.py). */
(() => {
  const M = window.MAP_POPS; if (!M) return;
  const css = document.createElement('style');
  css.textContent = `.mp{position:relative;display:block;width:fit-content;max-width:100%;margin:0 auto}.mp>img{display:block}
.mp .sp{position:absolute;padding:0;border:0;background:none;cursor:pointer;border-radius:8px}
.mp .sp.dot{width:34px;height:34px;margin:-17px 0 0 -17px;border-radius:50%;z-index:1}
.mp .sp:hover,.mp .sp.hot{background:rgba(207,122,60,.28)}.mp .sp.dot:hover,.mp .sp.dot.hot,.mp .sp.dot.open{box-shadow:0 0 0 3px #b9532a}
.mp .sp:focus-visible{outline:3px solid #cf7a3c;outline-offset:1px}
.mp .mpop{position:absolute;z-index:5;width:max-content;max-width:min(320px,100%);box-sizing:border-box;padding:12px 42px 12px 16px;background:#fffaf2;color:#140e0b;border:3px solid #140e0b;border-radius:12px;box-shadow:0 4px 14px rgba(20,14,11,.3);font:17px/1.4 Arial,sans-serif;text-align:left}
.mp .mpop b{display:block;font:400 22px/1.2 Georgia,serif}.mp .mpop p{margin:5px 0 0;font:inherit;max-width:none}.mp .mpop a{color:#8a4a1a;font-weight:700;white-space:nowrap}
.mp .mpop::after{content:"";position:absolute;left:var(--tip,50%);bottom:-11px;width:16px;height:16px;margin-left:-8px;background:#fffaf2;border:solid #140e0b;border-width:0 3px 3px 0;transform:rotate(45deg)}
.mp .mpop.under::after{bottom:auto;top:-11px;border-width:3px 0 0 3px}
.mp .mpop .x{position:absolute;right:4px;top:4px;width:34px;height:34px;border:0;border-radius:8px;background:none;font:700 24px/1 Arial,sans-serif;color:#140e0b;cursor:pointer}
.mpask,.mpmem{display:block;font-weight:700}.mpmem{margin-top:4px;color:#8a4a1a;font-style:normal}`;
  document.head.append(css);
  const make = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  let shut = null;
  const setUp = (img, spots) => {
    const box = make('span', 'mp'); img.before(box); box.append(img);
    const show = (s, dot) => {
      if (shut) shut();
      const [n, x, y] = s, [u, t] = M.words[n], pop = make('span', 'mpop'), p = make('p', '', t + ' '), close = make('button', 'x', '×');
      pop.setAttribute('role', 'status'); close.type = 'button'; close.setAttribute('aria-label', 'Close');
      const here = u && location.pathname.replace(/index\.html$/, '').endsWith('/' + u.split('#')[0]);
      if (u) { const a = make('a', '', here ? 'Read that part' : 'Read the page'); a.href = here ? '#' + u.split('#')[1] : '../' + u; p.append(a); }
      pop.append(close, make('b', '', n), p); box.append(pop); dot.classList.add('open');
      const W = box.clientWidth, H = box.clientHeight, px = x * W / 100, py = y * H / 100, w = pop.offsetWidth, h = pop.offsetHeight;
      const up = py - h - 24 > (py > H / 2 ? -100 : -20), left = Math.max(0, Math.min(W - w, px - w / 2));
      pop.classList.toggle('under', !up); pop.style.left = left + 'px'; pop.style.top = (up ? py - h - 24 : py + 24) + 'px';
      pop.style.setProperty('--tip', Math.max(20, Math.min(w - 20, px - left)) + 'px');
      const key = e => { if (e.key === 'Escape') { shut(); dot.focus(); } }, away = e => { if (!pop.contains(e.target) && !e.target.closest('.sp')) shut(); };
      shut = () => { pop.remove(); dot.classList.remove('open'); document.removeEventListener('keydown', key); document.removeEventListener('pointerdown', away); shut = null; };
      close.addEventListener('click', () => { shut(); dot.focus(); }); pop.addEventListener('click', e => e.stopPropagation());
      document.addEventListener('keydown', key); document.addEventListener('pointerdown', away);
    };
    spots.forEach(s => {
      const [n, x, y, l, t, r, b] = s, dot = make('button', 'sp dot'), name = make('button', 'sp');
      dot.style.cssText = `left:${x}%;top:${y}%`; name.style.cssText = `left:${l}%;top:${t}%;width:${r - l}%;height:${b - t}%`;
      dot.setAttribute('aria-label', n + ': what happened here?'); name.tabIndex = -1; name.setAttribute('aria-hidden', 'true');
      [dot, name].forEach(e => { e.type = 'button'; e.addEventListener('click', ev => { ev.stopPropagation(); show(s, dot); }); e.addEventListener('mouseenter', () => [dot, name].forEach(o => o.classList.add('hot'))); e.addEventListener('mouseleave', () => [dot, name].forEach(o => o.classList.remove('hot'))); box.append(e); });
    });
    const fig = box.closest('figure'), cap = fig && fig.querySelector('figcaption');
    if (cap) cap.prepend(make('span', 'mpask', 'Click a place to see what happened there.'));
    // units with a map memory task (maps/memory.txt): a link to it, with only the places up to this page
    const at = location.pathname.match(/\/units\/([^/]+)\/([^/]+)\//);
    if (M.memory && cap && at) { const a = make('a', 'mpmem', 'Put the places back from memory'); a.href = `../../../maps/memory/?unit=${at[1]}&to=${at[2]}`; a.target = '_top'; cap.append(a); }
  };
  document.querySelectorAll('figure img').forEach(i => { const f = (i.getAttribute('src') || '').split('/').pop().split('?')[0]; if (M.spots[f]) setUp(i, M.spots[f]); });
})();
