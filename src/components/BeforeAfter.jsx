import { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { ArrowsHorizontal, ArrowCounterClockwise } from '@phosphor-icons/react';
import SectionTitle from './SectionTitle';
import './before-after.css';

export default function BeforeAfter() {
  const { t } = useTranslation();
  const reduce = useReducedMotion();
  const viewer = useRef(null);
  const range = useRef(null);
  const pointer = useRef(null);
  const [position, setPosition] = useState(50);
  const [dragging, setDragging] = useState(false);
  const update = event => {
    const rect = viewer.current.getBoundingClientRect();
    if (rect.width) setPosition(Math.max(0, Math.min(100, (event.clientX - rect.left) / rect.width * 100)));
  };
  const stop = () => { pointer.current = null; setDragging(false); };
  const select = value => setPosition(value);
  const modes = [
    { label: t('beforeafter.original'), value: 100 },
    { label: t('beforeafter.split'), value: 50 },
    { label: t('beforeafter.badge_after'), value: 0 },
  ];

  return (
    <section id="beforeafter" className="grade-section" aria-label={t('beforeafter.title')}>
      <div className="container">
        <div className="grade-heading">
          <div>
            <p className="grade-eyebrow"><span>04 /</span> {t('beforeafter.eyebrow')}</p>
            <SectionTitle title={t('beforeafter.title')} showRule={false}
              titleStyle={{ fontSize: 'clamp(2.4rem, 5vw, 4.5rem)', fontWeight: 700, letterSpacing: '-.055em', lineHeight: 1.05 }} />
          </div>
          <div className="grade-intro">
            <p>{t('beforeafter.intro')}</p>
            <span className="grade-tool"><span aria-hidden="true" />{t('beforeafter.tool_note')}</span>
          </div>
        </div>

        <motion.figure className="grade-console" initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }}
          transition={{ duration: .7, ease: [.16, 1, .3, 1] }}>
          <div className="grade-toolbar">
            <span className="grade-view-label">{t('beforeafter.viewer')}</span>
            <div className="grade-modes" role="group" aria-label={t('beforeafter.mode_label')}>
              {modes.map(mode => <button key={mode.value} type="button" aria-pressed={position === mode.value}
                onClick={() => select(mode.value)}>{mode.label}</button>)}
            </div>
          </div>

          <div ref={viewer} className="grade-viewer" data-dragging={dragging}
            style={{ '--split': `${position}%` }}
            onPointerDown={event => {
              if (!event.isPrimary || event.button !== 0) return;
              pointer.current = event.pointerId;
              event.currentTarget.setPointerCapture(event.pointerId);
              setDragging(true); update(event);
              range.current.focus({ preventScroll: true });
            }}
            onPointerMove={event => { if (pointer.current === event.pointerId) update(event); }}
            onPointerUp={event => {
              if (pointer.current !== event.pointerId) return;
              update(event); stop();
              if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
            }}
            onPointerCancel={stop} onLostPointerCapture={stop}>
            <img src="/projects/after.png" alt={t('beforeafter.after_alt')} width="1400" height="787" loading="lazy" draggable={false} />
            <div className="grade-original"><img src="/projects/before.png" alt={t('beforeafter.before_alt')} width="1400" height="787" loading="lazy" draggable={false} /></div>
            <span className="grade-image-label grade-image-label-left" style={{ opacity: position > 12 ? 1 : 0 }} aria-hidden="true">{t('beforeafter.original')}</span>
            <span className="grade-image-label grade-image-label-right" style={{ opacity: position < 88 ? 1 : 0 }} aria-hidden="true">{t('beforeafter.badge_after')}</span>
            <div className="grade-divider" aria-hidden="true" style={{ opacity: position > 0 && position < 100 ? 1 : 0 }}>
              <span className="grade-handle"><ArrowsHorizontal size={20} weight="bold" /></span>
              <span className="grade-divider-caption">{t('beforeafter.drag')}</span>
            </div>
          </div>

          <div className="grade-controls">
            <label htmlFor="grade-position">{t('beforeafter.badge_after')}</label>
            <input ref={range} id="grade-position" type="range" min="0" max="100" step="1" value={position}
              aria-label={t('beforeafter.slider_label')}
              aria-valuetext={t('beforeafter.slider_value', { value: Math.round(position) })}
              onChange={event => setPosition(Number(event.target.value))} />
            <span>{t('beforeafter.original')}</span>
            <button className="grade-reset" type="button" onClick={() => select(50)} aria-label={t('beforeafter.reset')} title={t('beforeafter.reset')}><ArrowCounterClockwise size={17} /></button>
          </div>
          <figcaption className="grade-caption">
            <span>{t('beforeafter.caption')}</span>
            <span><ArrowsHorizontal size={14} aria-hidden="true" />{t('beforeafter.hint')}</span>
          </figcaption>
        </motion.figure>
      </div>
    </section>
  );
}
