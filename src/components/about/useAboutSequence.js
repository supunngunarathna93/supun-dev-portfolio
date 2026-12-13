import { useEffect } from 'react';

const clamp = n => Math.max(0, Math.min(1, n));
const ease = (n, power) => 1 - (1 - n) ** power;

export default function useAboutSequence(ref, language) {
  useEffect(() => {
    const track = ref.current;
    const stage = track.querySelector('.about-cinema-stage');
    const grid = track.querySelector('.about-cinema-grid');
    const portrait = track.querySelector('.about-cinema-portrait');
    const glow = track.querySelector('.about-cinema-glow-position');
    const items = [...track.querySelectorAll('[data-about-step]')];
    const desktop = matchMedia('(min-width: 992px) and (min-height: 740px)');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const fine = matchMedia('(pointer: fine)');
    let frame = 0, top = 0, height = 1, enabled = false, visible = false;
    let maximum = 0, lastY = window.scrollY, mx = 0, my = 0, x = 0, y = 0;
    const render = () => {
      frame = 0;
      if (!enabled) return;
      const scroll = window.scrollY;
      const raw = clamp((scroll - top) / height);
      if (scroll < top - height * .8) maximum = 0;
      const p = scroll >= lastY ? raw : maximum;
      maximum = Math.max(maximum, raw); lastY = scroll;
      // Start the portrait while the preceding hero recedes, then settle
      // into the pinned About stage before revealing the side columns.
      const bridge = clamp((scroll - top + height * .65) / (height * .65));
      const fly = clamp(bridge * .4 + clamp(p / .35) * .6);
      const eased = ease(fly, 2.2);
      const depth = clamp((p - .35) / .65);
      x += (mx - x) * .08; y += (my - y) * .08;
      portrait.style.transform = `translate3d(${x}px,${(1 - eased) * height * 1.05 - depth * 55 + y}px,0) scale(${.88 + eased * .12 + depth * .02})`;
      portrait.style.opacity = clamp(fly * 2.5);
      glow.style.opacity = clamp(fly * 1.5) * .7;
      glow.style.transform = `translateY(${-depth * 38}px)`;
      const starts = [.35, .46, .56], spans = [.11, .10, .09];
      items.forEach(el => {
        const step = Number(el.dataset.aboutStep);
        const progress = clamp((p - starts[step]) / spans[step]);
        const side = el.dataset.aboutSide === 'left' ? -1 : 1;
        el.style.transform = `translate3d(${side * window.innerWidth * .6 * (1 - ease(progress, 2.5))}px,0,0)`;
        el.style.opacity = clamp(progress * 2);
      });
      if (visible && (Math.abs(mx - x) > .05 || Math.abs(my - y) > .05)) frame = requestAnimationFrame(render);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(render); };
    const measure = () => {
      track.dataset.animated = 'false';
      const columns = [...grid.querySelectorAll('.about-cinema-column')];
      const tallest = Math.max(...columns.map(el => el.scrollHeight));
      enabled = desktop.matches && !reduced.matches && tallest + 170 < window.innerHeight;
      track.dataset.animated = String(enabled);
      if (!enabled) [portrait, glow, ...items].forEach(el => { el.style.transform = ''; el.style.opacity = ''; });
      top = track.getBoundingClientRect().top + window.scrollY;
      height = Math.max(1, window.innerHeight);
      maximum = clamp((window.scrollY - top) / height); lastY = window.scrollY;
      schedule();
    };
    const pointer = e => {
      if (!visible || !enabled || !fine.matches) return;
      mx = (e.clientX / window.innerWidth - .5) * 16;
      my = (e.clientY / window.innerHeight - .5) * 16;
      schedule();
    };
    const leave = () => { mx = my = 0; schedule(); };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      track.dataset.visible = String(visible); if (visible) schedule();
    }); observer.observe(track);
    const resize = new ResizeObserver(measure);
    // Observe content width/text changes, not the animated track height.
    grid.querySelectorAll('.about-cinema-column').forEach(el => resize.observe(el));
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', measure);
    stage.addEventListener('pointermove', pointer); stage.addEventListener('pointerleave', leave);
    desktop.addEventListener('change', measure); reduced.addEventListener('change', measure);
    measure();
    return () => {
      cancelAnimationFrame(frame); observer.disconnect(); resize.disconnect();
      window.removeEventListener('scroll', schedule); window.removeEventListener('resize', measure);
      stage.removeEventListener('pointermove', pointer); stage.removeEventListener('pointerleave', leave);
      desktop.removeEventListener('change', measure); reduced.removeEventListener('change', measure);
    };
  }, [ref, language]);
}
