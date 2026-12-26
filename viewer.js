/* Full-size photo viewer. Every .zoom button inside the same .strip or [data-set] is one set. */
(() => {
  const d = document.createElement('dialog');
  d.className = 'viewer';
  d.setAttribute('aria-label', 'Photo viewer');
  d.innerHTML = '<img alt=""><div><p aria-live="polite"></p><div><button type="button" data-v="-1">Previous</button><button type="button" data-v="1">Next</button><button type="button" data-v="0">Close</button></div></div>';
  document.body.append(d);
  const big = d.querySelector('img');
  let set = [];
  let at = 0;
  const show = (n) => {
    at = (n + set.length) % set.length;
    const img = set[at].querySelector('img.full') || set[at].querySelector('img');
    const cap = set[at].closest('figure')?.querySelector('figcaption')?.textContent || img.alt;
    big.src = img.src;
    big.alt = img.alt;
    d.querySelector('p').textContent = set.length > 1 ? `${cap} (${at + 1} of ${set.length})` : cap;
  };
  document.addEventListener('click', (e) => {
    const b = e.target.closest('.zoom');
    if (!b) return;
    const group = b.closest('.strip,[data-set]');
    set = group ? [...group.querySelectorAll('.zoom')] : [b];
    d.querySelectorAll('[data-v="1"],[data-v="-1"]').forEach((x) => { x.hidden = set.length < 2; });
    show(set.indexOf(b));
    d.showModal();
  });
  d.addEventListener('click', (e) => {
    const v = e.target.closest('[data-v]')?.dataset.v;
    if (v === '0') d.close();
    else if (v) show(at + Number(v));
  });
  d.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') show(at + 1);
    if (e.key === 'ArrowLeft') show(at - 1);
  });
  let x0 = null;
  big.addEventListener('touchstart', (e) => { x0 = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
  big.addEventListener('touchend', (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) show(at + (dx < 0 ? 1 : -1));
  });
})();
