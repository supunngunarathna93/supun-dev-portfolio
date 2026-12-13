import { useEffect, useRef } from 'react';
import { ArrowUpRight, ArrowsHorizontal } from '@phosphor-icons/react';
import './cursor.css';

export default function CustomCursor() {
  const rootRef = useRef(null);
  const followerRef = useRef(null);
  useEffect(() => {
    const root = rootRef.current;
    const follower = followerRef.current;
    const html = document.documentElement;
    const allowed = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)');
    let frame = 0, x = 0, y = 0, targetX = 0, targetY = 0, last = 0, shown = false;
    const hide = () => {
      shown = false; root.dataset.visible = 'false'; root.dataset.pressed = 'false';
      html.classList.remove('custom-cursor-on');
      cancelAnimationFrame(frame); frame = 0; last = 0;
    };
    const draw = now => {
      frame = 0;
      const dt = last ? Math.min(now - last, 50) : 16;
      last = now;
      const factor = 1 - Math.exp(-dt / 45);
      x += (targetX - x) * factor; y += (targetY - y) * factor;
      follower.style.transform = `translate3d(${x}px,${y}px,0)`;
      if (shown && (Math.abs(targetX - x) > .1 || Math.abs(targetY - y) > .1)) frame = requestAnimationFrame(draw);
      else last = 0;
    };
    const update = event => {
      if (!allowed.matches || event.pointerType !== 'mouse') { hide(); return; }
      const target = event.target instanceof Element ? event.target : null;
      // Keep familiar native cursors for writing, selecting, and video controls.
      if (!target || target.closest('input, textarea, select, [contenteditable="true"], video, iframe, [disabled], [aria-disabled="true"]')) { hide(); return; }
      const drag = target.closest('.grade-viewer, [role="slider"]');
      const link = target.closest('a, button, [role="button"], .cursor-hover');
      root.dataset.mode = drag ? 'drag' : link ? 'link' : 'default';
      targetX = event.clientX; targetY = event.clientY;
      root.style.transform = `translate3d(${targetX}px,${targetY}px,0)`;
      if (!shown) {
        x = targetX; y = targetY;
        follower.style.transform = `translate3d(${x}px,${y}px,0)`;
      }
      shown = true; root.dataset.visible = 'true';
      html.classList.add('custom-cursor-on');
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const down = event => { if (event.button === 0 && shown) root.dataset.pressed = 'true'; };
    const up = () => { root.dataset.pressed = 'false'; };
    const keyboard = event => { if (event.key === 'Tab') hide(); };
    const preference = () => hide();
    document.addEventListener('pointermove', update, { passive: true });
    document.addEventListener('pointerover', update, { passive: true });
    document.documentElement.addEventListener('pointerleave', hide);
    document.addEventListener('pointerdown', down); document.addEventListener('pointerup', up);
    document.addEventListener('pointercancel', hide); document.addEventListener('keydown', keyboard);
    window.addEventListener('blur', hide); document.addEventListener('visibilitychange', hide);
    allowed.addEventListener('change', preference);
    return () => {
      hide(); document.removeEventListener('pointermove', update); document.removeEventListener('pointerover', update);
      document.documentElement.removeEventListener('pointerleave', hide);
      document.removeEventListener('pointerdown', down); document.removeEventListener('pointerup', up);
      document.removeEventListener('pointercancel', hide); document.removeEventListener('keydown', keyboard);
      window.removeEventListener('blur', hide); document.removeEventListener('visibilitychange', hide);
      allowed.removeEventListener('change', preference);
    };
  }, []);
  return (
    <>
      <div className="portfolio-pointer" ref={rootRef} data-visible="false" data-mode="default" aria-hidden="true">
        <span className="portfolio-pointer-core"><ArrowUpRight className="pointer-link" size={18} weight="bold" /><ArrowsHorizontal className="pointer-drag" size={19} weight="bold" /></span>
      </div>
      <div className="portfolio-pointer-follower" ref={followerRef} aria-hidden="true"><span /></div>
    </>
  );
}
