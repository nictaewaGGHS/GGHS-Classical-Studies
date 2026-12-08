/* Sliding tabs: a dark pill slides under the selected button in every .tabs row (works on rows drawn later too). */
(() => {
  const place = t => {
    const b = t.querySelector('button[aria-selected=true]');
    let p = t.querySelector(':scope > .pill');
    if (!b || t.offsetParent === null) { if (p) p.style.width = '0'; return; }
    if (!p) { p = document.createElement('span'); p.className = 'pill'; p.setAttribute('aria-hidden', 'true'); t.prepend(p); t.classList.add('slid'); }
    p.style.width = b.offsetWidth + 'px'; p.style.height = b.offsetHeight + 'px';
    p.style.top = b.offsetTop + 'px'; p.style.transform = `translateX(${b.offsetLeft}px)`;
    p.style.background = getComputedStyle(b).getPropertyValue('--pill') || '';
    if (b.offsetLeft < t.scrollLeft || b.offsetLeft + b.offsetWidth > t.scrollLeft + t.clientWidth) t.scrollTo({ left: b.offsetLeft - 20, behavior: 'smooth' });
  };
  let q = 0;
  const all = () => { q = 0; document.querySelectorAll('.tabs').forEach(place); };
  const soon = () => { if (!q) q = requestAnimationFrame(all); };
  new MutationObserver(ms => { if (ms.some(m => m.type === 'attributes' || [...m.addedNodes].some(n => !(n.classList && n.classList.contains('pill'))))) soon(); })
    .observe(document.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ['aria-selected', 'hidden'] });
  addEventListener('resize', soon); addEventListener('load', soon); document.fonts && document.fonts.ready.then(soon);
  soon();
})();
