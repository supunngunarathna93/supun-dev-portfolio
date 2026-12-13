import { useEffect, useRef } from 'react';

const icons = ['davinci-resolve', 'premiere-pro', 'capcut', 'after-effects', 'photoshop', 'figma', 'claude'];
const colors = ['#4274ff', '#ba29ef', '#58b92a', '#ed443c', '#277bea', '#8fc931'];
const clamp = x => Math.max(0, Math.min(1, x));
const fract = x => x - Math.floor(x);

// Archimedean geometry and asymmetric pulse profile from the supplied
// ArtCraft galaxy resource. Canvas keeps this independent of its WebGL runtime.
export default function HeroSpirals() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const host = canvas.parentElement;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const images = icons.map(name => { const img = new Image(); img.src = `/logos/${name}.png`; return img; });
    let width = 0, height = 0, frame = 0, time = 0, last = 0, visible = true;
    const draw = now => {
      frame = 0;
      time += reduced.matches ? 0 : Math.min((now - (last || now)) / 1000, .05);
      last = now;
      ctx.clearRect(0, 0, width, height);
      const mobile = width < 768;
      const arms = mobile ? 3 : 6;
      const diagonal = Math.hypot(width, height) / 2;
      const turns = (mobile ? .7 : 1.05) * Math.PI * 2;
      const pitch = diagonal * (mobile ? .8 : .7) / turns;
      const end = (diagonal + 100) / pitch;
      const spin = -time * 50 / 60 * Math.PI / 180;
      const dark = document.documentElement.dataset.theme !== 'light';
      const point = (t, arm) => {
        const theta = .024 * turns + t * (end - .024 * turns);
        const angle = theta + arm * Math.PI * 2 / arms + spin;
        return [width / 2 + pitch * theta * Math.cos(angle), height / 2 - pitch * theta * Math.sin(angle)];
      };
      ctx.lineCap = 'butt';
      for (let arm = 0; arm < arms; arm++) {
        // Dense short segments reproduce the shader's sharp head / long tail.
        let previous = point(0, arm);
        for (let step = 1; step <= 600; step++) {
          const t = step / 600;
          const p = point(t, arm);
          const s = fract(t * 3 - time * .19 + arm * .618) - .5;
          const sigma = .05 * (s < 0 ? 1.7 : .55);
          const pulse = Math.exp(-.5 * (s / sigma) ** 2) * clamp((t - .04) / .1);
          ctx.beginPath(); ctx.moveTo(...previous); ctx.lineTo(...p);
          ctx.strokeStyle = pulse > .015 ? (dark ? colors[arm] : '#565853') : (dark ? '#b0b6ac' : '#555950');
          ctx.globalAlpha = .045 + pulse * .72;
          ctx.lineWidth = .45 + pulse * 1.8;
          ctx.stroke(); previous = p;
        }
        ctx.strokeStyle = dark ? '#b0b6ac' : '#555950'; ctx.globalAlpha = .13; ctx.lineWidth = .6;
        for (let j = 0; j < 16; j++) {
          const p = point(.2 + j / 24, arm);
          const angle = Math.atan2(p[1] - height / 2, p[0] - width / 2);
          ctx.beginPath(); ctx.moveTo(p[0] - 4 * Math.cos(angle), p[1] - 4 * Math.sin(angle));
          ctx.lineTo(p[0] + 4 * Math.cos(angle), p[1] + 4 * Math.sin(angle)); ctx.stroke();
        }
      }
      ctx.globalAlpha = .09; ctx.setLineDash([4, 8]); ctx.beginPath();
      ctx.arc(width / 2, height / 2, diagonal * .7 * .56, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
      const count = mobile ? 12 : 24;
      for (let i = 0; i < count; i++) {
        const arm = i % arms;
        const t = fract((Math.floor(i / arms) + .5 + arm * .76) / (count / arms) + time * .57 / 60 + (reduced.matches ? 0 : window.scrollY * .0002));
        const p = point(t, arm);
        const size = (mobile ? 30 : 40) + t * (mobile ? 18 : 32);
        const centerFade = clamp((Math.hypot((p[0] - width / 2) / (width * .31), (p[1] - height / 2) / (height * .29)) - .72) / .5);
        ctx.globalAlpha = clamp(t / .12) * clamp((1 - t) / .08) * centerFade;
        const img = images[i % images.length];
        if (!img.complete || !img.naturalWidth) continue;
        ctx.fillStyle = dark ? '#191b20' : '#fff';
        ctx.beginPath(); ctx.roundRect(p[0] - size / 2, p[1] - size / 2, size, size, size * .2); ctx.fill();
        ctx.drawImage(img, p[0] - size * .4, p[1] - size * .4, size * .8, size * .8);
      }
      ctx.globalAlpha = 1;
      if (visible && !document.hidden && !reduced.matches) frame = requestAnimationFrame(draw);
    };
    const start = () => { last = 0; if (!frame) frame = requestAnimationFrame(draw); };
    const resize = () => {
      width = host.clientWidth; height = Math.min(host.clientHeight, Math.max(680, window.innerHeight));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr; canvas.height = height * dpr;
      canvas.style.height = `${height}px`; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); start();
    };
    const observer = new ResizeObserver(resize); observer.observe(host);
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start(); else { cancelAnimationFrame(frame); frame = 0; }
    }); intersection.observe(canvas);
    images.forEach(img => { img.onload = start; });
    reduced.addEventListener('change', start);
    document.addEventListener('visibilitychange', start);
    resize();
    return () => { visible = false; cancelAnimationFrame(frame); observer.disconnect(); intersection.disconnect(); images.forEach(img => { img.onload = null; }); reduced.removeEventListener('change', start); document.removeEventListener('visibilitychange', start); };
  }, []);
  return <canvas className="hero-spirals" ref={canvasRef} aria-hidden="true" />;
}
