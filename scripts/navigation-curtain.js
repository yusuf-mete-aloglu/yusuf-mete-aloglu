// A short section transition. The route changes only once the tiles cover the page.
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let curtain, animations = [], running = false, pending, generation = 0;

  function clear() {
    animations.forEach(animation => animation.cancel());
    animations = [];
    curtain?.remove();
    curtain = undefined;
  }

  function cancel() {
    generation++;
    pending = undefined;
    clear();
    running = false;
  }

  function makeCurtain(label) {
    curtain = document.createElement('div');
    curtain.className = 'navigation-curtain';
    curtain.setAttribute('aria-hidden', 'true');
    const columns = Math.max(5, Math.min(16, Math.ceil(innerWidth / 105)));
    const rows = Math.max(4, Math.min(12, Math.ceil(innerHeight / 95)));
    curtain.style.setProperty('--columns', columns);
    curtain.style.setProperty('--rows', rows);
    const grid = document.createElement('div');
    grid.className = 'curtain-grid';
    for (let i = 0; i < columns * rows; i++) {
      const tile = document.createElement('i');
      const rank = ((i % columns) + Math.floor(i / columns)) / (columns + rows - 2);
      tile.dataset.rank = rank.toFixed(4);
      grid.append(tile);
    }
    const caption = document.createElement('div');
    caption.className = 'curtain-caption';
    const brand = document.createElement('span');
    brand.textContent = 'YMA / PORTFOLIO';
    const title = document.createElement('strong');
    title.textContent = label;
    caption.append(brand, title);
    curtain.append(grid, caption);
    document.body.append(curtain);
    return { tiles: [...grid.children], caption };
  }

  async function play(tiles, caption, covering) {
    animations.forEach(animation => animation.cancel());
    animations = tiles.map(tile => {
      const rank = Number(tile.dataset.rank);
      tile.style.transformOrigin = covering ? 'bottom' : 'top';
      return tile.animate(
        covering ? [{transform:'scaleY(0)'},{transform:'scaleY(1)'}]
          : [{transform:'scaleY(1)'},{transform:'scaleY(0)'}],
        {duration:260, delay:135 * (covering ? 1 - rank : rank), fill:'both', easing:'cubic-bezier(.65,0,.22,1)'}
      );
    });
    animations.push(caption.animate(
      covering ? [{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'translateY(0)'}]
        : [{opacity:1,transform:'translateY(0)'},{opacity:0,transform:'translateY(-8px)'}],
      {duration:covering?100:140,delay:covering?295:0,fill:'both',easing:'ease-out'}
    ));
    await Promise.all(animations.map(animation => animation.finished));
  }

  async function run(token) {
    running = true;
    try {
      while (pending && token === generation) {
        const next = pending;
        pending = undefined;
        const { tiles, caption } = makeCurtain(next.label);
        await play(tiles, caption, true);
        if (token !== generation) return;
        next.commit();
        await new Promise(resolve => setTimeout(resolve, 75));
        if (token !== generation) return;
        await play(tiles, caption, false);
        clear();
      }
    } catch (error) {
      if (error.name !== 'AbortError') console.error(error);
    } finally {
      if (token === generation) { clear(); running = false; }
    }
  }

  window.navigateWithCurtain = (label, commit) => {
    if (reduced.matches || !Element.prototype.animate) { commit(); return; }
    pending = { label, commit };
    if (!running) run(++generation);
  };
  window.addEventListener('popstate', cancel);
  const onMotionPreferenceChange = () => { if (reduced.matches) cancel(); };
  if (reduced.addEventListener) reduced.addEventListener('change', onMotionPreferenceChange);
  else reduced.addListener(onMotionPreferenceChange);
})();
