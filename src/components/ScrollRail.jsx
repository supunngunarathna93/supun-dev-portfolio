import { useEffect, useRef } from 'react';

const sections = [
  ['hero', 'Supun'], ['about', 'About me'], ['work', 'Selected work'], ['beforeafter', 'Before / after'],
  ['workflow', 'Workflow'], ['stack', 'My stack'], ['services', 'Services'], ['contact', 'Contact'],
];
const clamp = x => Math.max(0, Math.min(1, x));
const ease = x => x < .5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2;

export default function ScrollRail() {
  const rail = useRef(null);
  useEffect(() => {
    const root = rail.current;
    const links = [...root.querySelectorAll('.scroll-rail-link')];
    const targets = sections.map(([id]) => document.getElementById(id));
    const letters = links.map(link => [...link.querySelectorAll('.scroll-rail-letter')]);
    const media = window.matchMedia('(min-width: 1024px)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const measure = document.createElement('canvas').getContext('2d');
    let frame = 0, disposed = false;
    const update = () => {
      frame = 0;
      if (!media.matches || disposed) return;
      const h = window.innerHeight, w = window.innerWidth;
      const navBottom = document.querySelector('header, .navbar, nav')?.getBoundingClientRect().bottom || 70;
      const top = Math.max(80, Math.min(110, navBottom + 28));
      const threshold = Math.max(top, h * .12);
      const font = 30, small = 14 / font, riding = 18 / font;
      measure.font = `700 ${font}px ${getComputedStyle(root).fontFamily}`;
      const metrics = sections.map(([, label]) => {
        let total = 0;
        const offsets = [...label.toUpperCase()].map(char => {
          const advance = measure.measureText(char).width + .4;
          const center = total + advance / 2; total += advance;
          return center;
        });
        return { total, offsets };
      });
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - h);
      const data = targets.map((target, i) => {
        const y = target.getBoundingClientRect().top;
        let flip = i === 0 ? 1 : clamp((threshold + 200 - y) / 200);
        // Short final sections still complete their flip at the page bottom.
        if (i > 0 && target.offsetTop > maxScroll + threshold) {
          flip = Math.max(flip, clamp((window.scrollY - (maxScroll - 240)) / 240));
        }
        return { y, flip, detach: 1, queue: 0, length: metrics[i].total * riding };
      });
      let queued = 0;
      for (let i = data.length - 1; i >= 0; i--) {
        const d = data[i]; d.queue = h - 36 - queued * 20;
        d.detach = i === 0 ? 1 : clamp((d.queue + 240 - (d.y + d.length)) / 240);
        queued += 1 - d.detach;
      }
      let active = -1;
      data.forEach((d, i) => { if (d.flip >= .5) active = i; });
      const horizontal = (i, j, y, scale, alpha) => ({
        x: w - 54 - (metrics[i].total - metrics[i].offsets[j]) * scale,
        y, scale, rotation: 0, alpha,
      });
      const vertical = (i, j, y) => ({
        x: w - 27, y: y + (metrics[i].total - metrics[i].offsets[j]) * riding,
        scale: riding, rotation: -90, alpha: .5,
      });
      data.forEach((d, i) => {
        const next = data[i + 1]?.flip || 0;
        const shrink = i < active ? 1 : next;
        let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
        letters[i].forEach((letter, j) => {
          let from, to, progress;
          if (reduced.matches) {
            from = to = horizontal(i, j, top + i * 22, i === active ? .7 : small, i === active ? 1 : .5); progress = 1;
          } else if (d.flip > 0) {
            from = vertical(i, j, d.y);
            to = horizontal(i, j, top + i * 20 + 26 * (1 - shrink), 1 - (1 - small) * shrink, 1 - .5 * shrink);
            progress = d.flip;
          } else {
            from = horizontal(i, j, d.queue, small, .5);
            to = vertical(i, j, d.y);
            progress = d.detach;
          }
          const stagger = .16;
          const p = ease(clamp(progress * (1 + (letters[i].length - 1) * stagger) - (letters[i].length - 1 - j) * stagger));
          const x = from.x + (to.x - from.x) * p - 56 * p * (1 - p);
          const y = from.y + (to.y - from.y) * p;
          const scale = from.scale + (to.scale - from.scale) * p;
          const rotation = from.rotation + (to.rotation - from.rotation) * p;
          letter.style.transform = `translate3d(${x}px,${y}px,0) translate(-50%,-50%) rotate(${rotation}deg) scale(${scale})`;
          letter.style.opacity = from.alpha + (to.alpha - from.alpha) * p;
          const half = font * scale * .6;
          minX = Math.min(minX, x - half); maxX = Math.max(maxX, x + half);
          minY = Math.min(minY, y - half); maxY = Math.max(maxY, y + half);
        });
        const hit = links[i].querySelector('.scroll-rail-hit');
        Object.assign(hit.style, { left: `${minX}px`, top: `${minY}px`, width: `${maxX - minX}px`, height: `${maxY - minY}px` });
        if (active === i) links[i].setAttribute('aria-current', 'location'); else links[i].removeAttribute('aria-current');
      });
      root.style.setProperty('--progress', clamp(window.scrollY / maxScroll));
      root.querySelector('.scroll-rail-percent').textContent = `${Math.round(clamp(window.scrollY / maxScroll) * 100)}%`;
    };
    const schedule = () => { if (!frame && !disposed) frame = requestAnimationFrame(update); };
    const observer = new ResizeObserver(schedule); observer.observe(document.getElementById('main-content'));
    window.addEventListener('scroll', schedule, { passive: true }); window.addEventListener('resize', schedule);
    media.addEventListener('change', schedule); reduced.addEventListener('change', schedule);
    document.fonts.ready.then(schedule); schedule();
    return () => { disposed = true; cancelAnimationFrame(frame); observer.disconnect(); window.removeEventListener('scroll', schedule); window.removeEventListener('resize', schedule); media.removeEventListener('change', schedule); reduced.removeEventListener('change', schedule); };
  }, []);
  return (
    <nav className="scroll-rail" ref={rail} aria-label="Page sections">
      <div className="scroll-rail-track" aria-hidden="true">
        {Array.from({ length: 51 }, (_, i) => <i key={i} style={{ top: `${i * 2}%` }} className={i % 5 === 0 ? 'major' : ''}>{i % 5 === 0 ? i * 2 : ''}</i>)}
        <span className="scroll-rail-needle"><span className="scroll-rail-percent" /></span>
      </div>
      {sections.map(([id, label]) => (
        <a className="scroll-rail-link" key={id} href={`#${id}`} aria-label={label}>
          {[...label.toUpperCase()].map((char, i) => <span className="scroll-rail-letter" key={i} aria-hidden="true">{char === ' ' ? '\u00a0' : char}</span>)}
          <span className="scroll-rail-hit" />
        </a>
      ))}
    </nav>
  );
}
