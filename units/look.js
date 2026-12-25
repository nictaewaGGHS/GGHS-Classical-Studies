/* "Look closer" photos (tools/unit-pages/build.py, lead / dot / shot lines): press a number or a note to zoom in on that detail,
   press a photo card's picture to see it bigger. Everything can be read without this file. */
(function () {
  'use strict';
  var ZOOM = 2.4;
  document.querySelectorAll('.lk').forEach(function (box) {
    var inner = box.querySelector('.lk-in'), img = inner.querySelector('img'), all = box.querySelector('.lk-all'), on = -1;
    function show(i) {
      on = i;
      box.classList.toggle('zoomed', i >= 0);
      all.hidden = i < 0;
      box.querySelectorAll('.lk-dot').forEach(function (d, k) { d.classList.toggle('on', k === i); d.setAttribute('aria-pressed', k === i); });
      box.querySelectorAll('.lk-notes li').forEach(function (li, k) { li.classList.toggle('on', k === i); });
      if (i < 0) { inner.style.transform = ''; inner.style.setProperty('--un', 1); return; }
      if (img.dataset.big) { var b = new Image(), s = img.dataset.big; delete img.dataset.big; b.onload = function () { img.src = s; }; b.src = s; }
      // Bring the detail to the middle, but never past the edge of the picture.
      var d = box.querySelectorAll('.lk-dot')[i], lim = (ZOOM - 1) * 100;
      var shift = function (p) { return -Math.min(lim, Math.max(0, parseFloat(p) * ZOOM - 50)); };
      inner.style.transformOrigin = '0 0';
      inner.style.transform = 'translate(' + shift(d.style.left) + '%,' + shift(d.style.top) + '%) scale(' + ZOOM + ')';
      inner.style.setProperty('--un', 1 / ZOOM);
    }
    box.addEventListener('click', function (e) {
      var b = e.target.closest('.lk-dot,.lk-go');
      if (b) {
        show(+b.dataset.i === on ? -1 : +b.dataset.i);
        var win = box.querySelector('.lk-win'), r = win.getBoundingClientRect();
        if (b.classList.contains('lk-go') && on >= 0 && (r.bottom < 120 || r.top > innerHeight - 80)) win.scrollIntoView({ block: 'center' });
      } else if (e.target.closest('.lk-all')) { show(-1); box.querySelector('.lk-dot').focus(); }
    });
    box.addEventListener('keydown', function (e) { if (e.key === 'Escape' && on >= 0) show(-1); });
  });

  var dlg;
  document.addEventListener('click', function (e) {
    var b = e.target.closest('.shot-pic');
    if (!b) return;
    if (!dlg) {
      dlg = document.createElement('dialog');
      dlg.className = 'lk-box';
      dlg.innerHTML = '<img alt=""><p><span></span><button type="button" class="btn">Close</button></p>';
      dlg.addEventListener('click', function (x) { if (x.target === dlg || x.target.closest('button')) dlg.close(); });
      document.body.appendChild(dlg);
    }
    var pic = dlg.querySelector('img'), small = b.querySelector('img');
    pic.src = b.dataset.big; pic.alt = small.alt;
    dlg.setAttribute('aria-label', small.alt);
    dlg.querySelector('span').textContent = small.alt;
    dlg.showModal();
  });

  // If a photo can't load, say so in its place, so the words still make sense.
  document.querySelectorAll('.lk-in img,.shot-pic img').forEach(function (i) {
    i.addEventListener('error', function () { i.style.display = 'none'; var p = document.createElement('span'); p.style.cssText = 'display:block;padding:40px 16px;color:#f3ecdc'; p.textContent = 'This photo didn’t load. The link below it still works.'; i.after(p); });
  });
})();
