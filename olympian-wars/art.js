/* Olympian Wars: pictures the teacher has put on the cards, for everyone. They live on the Google server, which gives them only to people
   signed in with a school account, and only the teacher can change them. Nothing here is part of the site's own files.
   Each computer keeps a copy, so the game never waits: a card shows the copy, or the normal picture, until something newer arrives. */
(root => {
  const KEY = 'olympian_wars_art', HERE = document.currentScript.src.replace(/art\.js.*$/, ''), SIZE = 354;
  const good = s => typeof s === 'string' && /^data:image\/jpeg;base64,[A-Za-z0-9+/]+=*$/.test(s), hooks = [];
  let kept = { teacher: '', art: {} };   // art: { artemis: { v: version, by: 'the artist', img: 'data:…' } }; teacher: whose computer may see the tools (the server decides who may really save)
  try { const o = JSON.parse(localStorage.getItem(KEY)); if (o && o.art) { kept.teacher = o.teacher || ''; OW.IDS.forEach(g => { const a = o.art[g]; if (a && good(a.img)) kept.art[g] = { v: a.v, by: String(a.by || ''), img: a.img }; }); } } catch (e) { /* no copy yet */ }
  const src = id => kept.art[id] ? kept.art[id].img : `${HERE}img/${id}.webp`, by = id => kept.art[id] ? kept.art[id].by : '';
  const teacher = () => !!(root.SP && SP.who && kept.teacher && SP.who() === kept.teacher);
  // Any picture marked data-art, and any credit marked data-by, follows a change straight away.
  function changed() {
    try { localStorage.setItem(KEY, JSON.stringify(kept)); } catch (e) { /* too full: it lasts until the page closes */ }
    document.querySelectorAll('img[data-art]').forEach(i => { const s = src(i.dataset.art); if (i.getAttribute('src') !== s) i.src = s; });
    document.querySelectorAll('[data-by]').forEach(b => { b.textContent = by(b.dataset.by); });
    hooks.forEach(f => f());
  }
  // The server sends every card's version, and the picture itself only when this computer has a different one.
  function take(j) {
    const art = {}; Object.keys(j.art || {}).forEach(g => { const a = j.art[g], old = kept.art[g]; if (!OW.IDS.includes(g)) return;
      if (good(a.img)) art[g] = { v: a.v, by: String(a.by || ''), img: a.img }; else if (old && old.v === a.v) art[g] = old; });
    kept = { teacher: j.teacher ? SP.who() : '', art }; changed();
  }
  const have = () => { const h = {}; Object.keys(kept.art).forEach(g => { h[g] = kept.art[g].v; }); return h; };
  let asked = '';
  function sync() {   // in the background, once for each sign-in: if it fails, the cards stay as they are
    const t = root.SP && SP.token(); if (!t || t === asked) return; asked = t;
    SP.call('cardart', { have: have() }).then(take).catch(() => { asked = ''; });
  }
  const send = async (action, data) => take(await SP.call(action, Object.assign({ have: have() }, data)));
  function start() { if (!root.SP) return; SP.ready.push(sync); sync(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();

  const CSS = `.owe{box-sizing:border-box;width:min(700px,94vw);max-height:94vh;overflow:auto;background:#02171d;color:#eafffb;border:2px solid #35e0d2;border-radius:14px;padding:18px 24px;font:17px/1.4 Arial,sans-serif}.owe::backdrop{background:#000b}.owe h2{margin:0 0 10px;font-size:24px;color:#35e0d2}.owe .in{display:flex;flex-wrap:wrap;gap:22px}.owe canvas{width:300px;height:300px;box-sizing:border-box;border:4px solid #35e0d2;border-radius:24px;cursor:move;touch-action:none}.owe canvas:focus-visible{outline:3px solid #ffce54;outline-offset:3px}.owe .r{flex:1;min-width:240px}.owe p{margin:0 0 14px}.owe label{font-weight:700;display:block}.owe input{display:block;width:100%;box-sizing:border-box;margin-top:6px}.owe input[type=text]{font:17px Arial;padding:8px;border-radius:8px;border:2px solid #7a6a5a;background:#fff;color:#140e0b}.owe .in{margin-bottom:16px}.owe button{font:700 17px Arial;padding:11px 24px;border-radius:9px;border:2px solid #35e0d2;background:#35e0d2;color:#01181c;cursor:pointer;margin-right:10px}.owe button.alt{background:#042a33;color:#eafffb}.owe button:disabled{opacity:.5}.owe [role=status]{min-height:24px;margin:12px 0 0;font-weight:700;color:#ffce54}`;
  // Opens one picture to be moved and sized, then saved for everyone. told is called with a line for the settings page.
  function edit(god, file, told) {
    const name = OW.GODS[god].name;
    if (!file || !/^image\//.test(file.type)) return told('That is not a picture file. Save the picture to your computer first, then drag it onto the card');
    const url = URL.createObjectURL(file), im = new Image();
    im.onerror = () => { URL.revokeObjectURL(url); told('This browser can’t open that picture. Try a JPG or PNG'); };
    im.onload = () => {
      const d = document.createElement('dialog'); d.className = 'owe'; d.setAttribute('aria-label', 'Picture for ' + name);
      d.innerHTML = `<style>${CSS}</style><h2>Picture for ${name}</h2><div class="in"><canvas width="${SIZE}" height="${SIZE}" tabindex="0" aria-label="Drag to move the picture, or use the arrow keys"></canvas><div class="r"><p>Drag the picture to move it.</p><p><label>Size <input type="range" min="1" max="5" step="0.02" value="1"></label></p><p><label>Art by (you can leave this empty) <input type="text" maxlength="40"></label></p><p>Everyone who is signed in will see it, so use a picture that is free to use or that you have permission for.</p></div></div><button type="button" data-save>Save for everyone</button><button type="button" class="alt" data-cancel>Cancel</button><p role="status"></p>`;
      document.body.append(d);
      const q = s => d.querySelector(s), cv = q('canvas'), cx = cv.getContext('2d'), msg = q('[role=status]'); let x = .5, y = .4, zoom = 1, from = null, busy = false;
      const least = Math.min(im.naturalWidth, im.naturalHeight), fit = (v, half) => Math.min(1 - half, Math.max(half, v));
      const draw = () => { const side = least / zoom; x = fit(x, side / im.naturalWidth / 2); y = fit(y, side / im.naturalHeight / 2); cx.fillStyle = '#02171d'; cx.fillRect(0, 0, SIZE, SIZE); cx.imageSmoothingQuality = 'high'; cx.drawImage(im, x * im.naturalWidth - side / 2, y * im.naturalHeight - side / 2, side, side, 0, 0, SIZE, SIZE); };
      cv.addEventListener('pointerdown', e => { from = [e.clientX, e.clientY, x, y]; cv.setPointerCapture(e.pointerId); });
      cv.addEventListener('pointermove', e => { if (!from) return; const k = least / zoom / cv.clientWidth; x = from[2] - (e.clientX - from[0]) * k / im.naturalWidth; y = from[3] - (e.clientY - from[1]) * k / im.naturalHeight; draw(); });
      ['pointerup', 'pointercancel'].forEach(n => cv.addEventListener(n, () => { from = null; }));
      cv.addEventListener('keydown', e => { const m = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!m) return; e.preventDefault(); x += m[0] * .02 / zoom; y += m[1] * .02 / zoom; draw(); });
      q('[type=range]').addEventListener('input', e => { zoom = +e.target.value; draw(); });
      d.addEventListener('close', () => { URL.revokeObjectURL(url); d.remove(); });
      d.addEventListener('cancel', e => { if (busy) e.preventDefault(); });
      q('[data-cancel]').addEventListener('click', () => d.close());
      q('[data-save]').addEventListener('click', async () => {
        const buttons = d.querySelectorAll('button'); busy = true; buttons.forEach(b => { b.disabled = true; }); msg.textContent = 'Saving…';
        try { await send('cardartsave', { god, img: cv.toDataURL('image/jpeg', .86), by: q('[type=text]').value.trim() }); d.close(); told(`${name}’s new picture is saved for everyone`); }
        catch (e) { msg.textContent = e.message; buttons.forEach(b => { b.disabled = false; }); }
        busy = false;
      });
      draw(); d.showModal();
    };
    im.src = url;
  }
  const remove = god => send('cardartremove', { god });
  root.OWArt = { src, by, teacher, mine: id => !!kept.art[id], edit, remove, on: f => hooks.push(f) };
})(window);
