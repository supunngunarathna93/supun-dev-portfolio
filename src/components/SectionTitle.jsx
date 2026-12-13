import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';

const ease = [0.16, 1, 0.3, 1];
const WORD_STAGGER = 0.07;
const WORD_DURATION = 0.6;

// One reusable scroll title for every section.
// On scroll into view, each word slides in from the side through an overflow-hidden mask,
// one after another; the subtitle fades in just after, and a thin amber
// rule draws left -> right underneath. Transform/opacity only, once.
// With prefers-reduced-motion the title renders instantly, plain.
export default function SectionTitle({
  title,
  segments,
  as = 'h2',
  titleStyle,
  subtitle,
  subtitleStyle,
  eyebrow,
  extra,
  showRule = true,
  wrapperStyle,
  margin = '-60px',
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin });
  const reduce = useReducedMotion();

  // Flatten the title into words, keeping any per-segment className
  // (e.g. the gradient span on "craft").
  const words = (segments || [{ text: title || '' }]).flatMap((seg) =>
    seg.text
      .split(' ')
      .filter(Boolean)
      .map((word) => ({ word, className: seg.className }))
  );
  const subtitleDelay = words.length * WORD_STAGGER + 0.1;

  const Tag = as;

  // Reduced motion: plain title, subtitle and rule — nothing hidden,
  // nothing staggered, so the title can never get stuck invisible.
  if (reduce) {
    return (
      <div ref={ref} style={wrapperStyle}>
        {eyebrow}
        <Tag style={titleStyle}>{words.map((w, i) => <span key={i} className={w.className}>{i > 0 ? ' ' : ''}{w.word}</span>)}</Tag>
        {subtitle && <p style={subtitleStyle}>{subtitle}</p>}
        {extra}
        {showRule && (
          <div
            aria-hidden="true"
            style={{ height: 2, width: 64, background: 'var(--amber)', borderRadius: 2, marginTop: '1.25rem' }}
          />
        )}
      </div>
    );
  }

  return (
    <div ref={ref} style={wrapperStyle}>
      {eyebrow}
      <Tag style={titleStyle} aria-label={title || words.map(w => w.word).join(' ')}>
        {words.map((w, i) => (
          <span
            key={i}
            style={{
              display: 'inline-block',
              overflow: 'hidden',
              verticalAlign: 'bottom',
              paddingBottom: '0.12em',
              marginBottom: '-0.12em',
              marginRight: i < words.length - 1 ? '0.28em' : 0,
            }}
          >
            <motion.span
              className={w.className}
              aria-hidden="true"
              style={{ display: 'inline-block', willChange: 'transform' }}
              initial={{ x: '-105%', opacity: 0 }}
              animate={inView ? { x: '0%', opacity: 1 } : {}}
              transition={{ duration: WORD_DURATION, delay: i * WORD_STAGGER, ease }}
            >
              {w.word}
            </motion.span>
          </span>
        ))}
        {/* Screen readers get the plain title (words above are aria-hidden). */}
        <span style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)', whiteSpace: 'nowrap' }}>
          {title || words.map(w => w.word).join(' ')}
        </span>
      </Tag>
      {subtitle && (
        <motion.p
          style={subtitleStyle}
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: subtitleDelay, ease }}
        >
          {subtitle}
        </motion.p>
      )}
      {extra && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: subtitleDelay + 0.1, ease }}
        >
          {extra}
        </motion.div>
      )}
      {showRule && (
        <motion.div
          aria-hidden="true"
          style={{
            height: 2,
            width: 64,
            background: 'var(--amber)',
            borderRadius: 2,
            marginTop: '1.25rem',
            transformOrigin: 'left center',
          }}
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : {}}
          transition={{ duration: 0.6, delay: subtitleDelay + 0.15, ease }}
        />
      )}
    </div>
  );
}
