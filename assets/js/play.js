// Music only on a press. One audio per track, loaded on the press; every player of that track shows the same state.
(() => {
  const all = [...document.querySelectorAll('.player')], tracks = {}, calm = matchMedia('(prefers-reduced-motion: reduce)');
  const box = document.querySelector('.film'), film = box && box.querySelector('video');
  const show = src => all.filter(p => p.dataset.src === src).forEach(p => {
    const a = tracks[src], b = p.querySelector('button'), on = !a.paused, r = p.querySelector('input');
    p.classList.toggle('on', on);
    if (p.dataset.open) { p.querySelector('.now').hidden = false; p.querySelector('.tune')?.remove(); } // the line to drag stands where somebody pressed, the other signs only follow
    b.setAttribute('aria-label', on ? b.dataset.pause : b.dataset.play);
    if (a.duration && !r.matches(':active')) { r.value = 1000 * a.currentTime / a.duration; r.style.setProperty('--at', r.value / 10 + '%'); }
  });
  const step = a => { if (film && film.duration && Math.abs(film.currentTime - a.currentTime % film.duration) > .3) film.currentTime = a.currentTime % film.duration; };
  const lenses = (a, on, src) => {
    if (!film) return;
    if (!on || calm.matches || !src) { box.classList.remove('on'); film.pause(); return; }
    if (film.getAttribute('src') !== src) { film.src = src; film.onloadedmetadata = () => step(a); }
    step(a);
    film.play().then(() => box.classList.toggle('on', !a.paused)).catch(() => {});
  };
  // The player on the first screen follows the track that was started last.
  const top = p => {
    const h = document.querySelector('.hero .player');
    if (!h || h.dataset.src === p.dataset.src) return;
    ['src', 'film'].forEach(k => p.dataset[k] && (h.dataset[k] = p.dataset[k]));
    ['play', 'pause'].forEach(k => { h.querySelector('button').dataset[k] = p.querySelector('button').dataset[k]; });
    const to = h.querySelector('a'), from = p.querySelector('a'); to.textContent = from.textContent; to.href = from.href; const tune = h.querySelector('.tune'); if (tune) tune.lastChild.textContent = from.textContent; const y = h.querySelector('.yt'), z = p.querySelector('.yt'); if (y) y.hidden = !z;
  };
  const get = (src, p) => {
    if (tracks[src]) return tracks[src];
    const a = tracks[src] = new Audio(src);
    a.onplay = () => { top(p); Object.values(tracks).forEach(o => o !== a && o.pause()); show(src); lenses(a, true, p.dataset.film); };
    a.onpause = a.onended = () => { show(src); if (Object.values(tracks).every(o => o.paused)) lenses(a, false); };
    a.ontimeupdate = () => { show(src); if (!a.paused) step(a); };
    return a;
  };
  all.forEach(p => {
    const b = p.querySelector('button'), r = p.querySelector('input');
    b.hidden = false;
    b.onclick = () => { p.dataset.open = 1; const a = get(p.dataset.src, p); a.paused ? a.play() : a.pause(); };
    r.oninput = () => { const a = get(p.dataset.src, p); r.style.setProperty('--at', r.value / 10 + '%'); if (a.duration) a.currentTime = r.value / 1000 * a.duration; };
  });
})();
