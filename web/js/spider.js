(function () {
  const w = document.getElementById('options-wrapper');
  function line(x1, y1, x2, y2, cls, delay) {
    const d = document.createElement('i');
    const len = Math.hypot(x2 - x1, y2 - y1);
    d.className = cls;
    d.style.cssText = `left:${x1}px;top:${y1}px;width:${len}px;--a:${Math.atan2(y2 - y1, x2 - x1)}rad;--d:${delay}ms`;
    return d;
  }
  const isWeb = n => n.classList && n.classList.contains('web');
  new MutationObserver(recs => {
    if (recs.every(r => [...r.addedNodes, ...r.removedNodes].every(isWeb))) return;
    w.querySelectorAll('.web').forEach(e => e.remove());
    const items = [...w.querySelectorAll('.option-container')];
    const groups = [];
    items.forEach(el => {
      const g = el.dataset.group;
      if (!groups.length || groups[groups.length - 1].id !== g) groups.push({ id: g, els: [] });
      groups[groups.length - 1].els.push(el);
    });
    const many = groups.length > 1, gap = 42, ggap = many ? 18 : 0;
    let y = 0;
    const ys = [];
    groups.forEach((g, gi) => { g.els.forEach(() => { ys.push(y); y += gap; }); y += ggap; });
    const total = y - gap - ggap, off = total / 2, span = off + gap;
    let k = 0, n = 0;
    groups.forEach((g, gi) => {
      const gy = [];
      g.els.forEach(el => {
        const py = ys[k++] - off;
        const px = (many ? 76 : 50) + 40 * Math.sqrt(Math.max(0, 1 - (py / span) * (py / span)));
        el.style.setProperty('--x', Math.round(px) + 'px');
        el.style.setProperty('--y', py + 'px');
        gy.push([px, py, el]);
      });
      const hy = (gy[0][1] + gy[gy.length - 1][1]) / 2;
      const hx = many ? 40 + 14 * Math.sqrt(Math.max(0, 1 - (hy / span) * (hy / span))) : 0;
      if (many) {
        const a = Math.atan2(hy, hx);
        w.appendChild(line(15 * Math.cos(a), 15 * Math.sin(a), hx, hy, 'web trunk', gi * 40));
        const knot = document.createElement('i');
        knot.className = 'web knot';
        knot.style.cssText = `left:${hx}px;top:${hy}px;--d:${gi * 40 + 140}ms`;
        w.appendChild(knot);
      }
      gy.forEach(([px, py, el]) => {
        const sx = many ? hx : 15 * Math.cos(Math.atan2(py, px)), sy = many ? hy : 15 * Math.sin(Math.atan2(py, px));
        const l = line(sx, sy, px, py, 'web branch', (many ? 160 : 0) + n * 35);
        el.style.setProperty('--d', (many ? 220 : 60) + n * 35 + 'ms');
        n++;
        el._branch = l;
        w.appendChild(l);
      });
    });
    items.forEach(el => {
      el.onmouseenter = () => el._branch && el._branch.classList.add('on');
      el.onmouseleave = () => el._branch && el._branch.classList.remove('on');
    });
  }).observe(w, { childList: true });
})();
