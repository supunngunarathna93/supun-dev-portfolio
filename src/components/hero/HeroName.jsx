import { useLayoutEffect, useRef } from 'react';
import './hero-name.css';

const clamp = value => Math.max(0, Math.min(1, value));
const cubic = value => value < .5 ? 4 * value ** 3 : 1 - (-2 * value + 2) ** 3 / 2;

export default function HeroName() {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const root = ref.current;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const rows = [...root.querySelectorAll('.hero-name-row')];
    let frame = 0, start = null, disposed = false, finished = false;
    let fontsReady = false, metrics = [];
    const reset = () => {
      rows.forEach(row => [...row.children].forEach(letter => {
        letter.style.transform = ''; letter.style.opacity = ''; letter.style.clipPath = '';
      }));
    };
    const finish = () => {
      finished = true;
      cancelAnimationFrame(frame);
      root.dataset.forming = 'false';
      reset();
    };
    const measure = () => {
      reset();
      metrics = rows.map(row => {
        const letters = [...row.children];
        // offset geometry stays independent of the hero's scroll zoom.
        const positions = letters.map(el => ({ left: el.offsetLeft, width: el.offsetWidth }));
        const first = positions[0], last = positions.at(-1);
        return { letters, positions, center: (first.left + last.left + last.width) / 2,
          tuck: parseFloat(getComputedStyle(row).fontSize) * .12 };
      });
    };
    const draw = now => {
      if (disposed || finished) return;
      if (start === null) start = now;
      const elapsed = (now - start) / 1000;
      metrics.forEach(({ letters, positions, center, tuck }, rowIndex) => {
        const time = Math.max(0, elapsed - rowIndex * .12);
        const p = clamp((time - .35) / .85);
        const first = positions[0], last = positions.at(-1);
        const leadX = (center - first.left - first.width / 2) * (1 - cubic(p));
        letters[0].style.transform = `translate3d(${leadX}px,0,0)`;
        letters[0].style.opacity = clamp(time / .3);
        const edge = first.left + first.width + leadX;
        const shift = -(last.left + last.width - first.left - first.width + tuck) * (1 - p) ** 3;
        letters.slice(1).forEach((letter, index) => {
          const left = positions[index + 1].left + shift;
          letter.style.transform = `translate3d(${shift}px,0,0)`;
          letter.style.opacity = 1;
          letter.style.clipPath = `inset(-20% 0 -20% ${Math.max(0, edge - left)}px)`;
        });
      });
      if (elapsed >= 1.32) finish();
      else frame = requestAnimationFrame(draw);
    };
    const begin = () => {
      if (disposed || finished || start !== null || !fontsReady || document.querySelector('[data-portfolio-preloader]')) return;
      if (reduced.matches) { finish(); return; }
      measure(); frame = requestAnimationFrame(draw);
    };
    root.dataset.forming = 'true';
    if (reduced.matches) finish();
    const observer = new MutationObserver(begin);
    observer.observe(document.body, { childList: true, subtree: true });
    const resize = () => { if (start !== null) finish(); };
    const preference = () => { if (reduced.matches) finish(); };
    window.addEventListener('resize', resize);
    reduced.addEventListener('change', preference);
    document.fonts.ready.then(() => { fontsReady = true; begin(); });
    return () => {
      disposed = true; cancelAnimationFrame(frame); observer.disconnect(); reset();
      window.removeEventListener('resize', resize); reduced.removeEventListener('change', preference);
    };
  }, []);

  return (
    <div className="hero-wordmark hero-name" ref={ref} role="img" aria-label="Supun Gunarathna">
      {['Supun', 'Gunarathna'].map(word => (
        <span className="hero-name-row" key={word} aria-hidden="true">
          {[...word].map((letter, index) => <span className="hero-name-letter" key={index}>{letter}</span>)}
        </span>
      ))}
    </div>
  );
}
