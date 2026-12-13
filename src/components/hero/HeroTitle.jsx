import { motion, useReducedMotion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { ArrowDown, DownloadSimple } from '@phosphor-icons/react';
import HeroName from './HeroName';

const ease = [0.16, 1, 0.3, 1];

// ArtCraft structure, adapted to a video editor:
// mono eyebrow → huge wordmark (name) → concise H1 → one short subtext
// → black primary + outlined secondary CTA → mono microcopy → plain link line.
export default function HeroTitle() {
  const { t } = useTranslation();
  const reduce = useReducedMotion();

  const fade = (delay = 0) => ({
    initial: reduce ? false : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease },
  });

  return (
    <div className="hero-artcraft-copy">
      {/* Mono eyebrow */}
      <motion.p {...fade(0.05)} className="hero-eyebrow">
        01 — Portfolio&nbsp;&nbsp;·&nbsp;&nbsp;Supun Gunarathna
      </motion.p>

      {/* Wordmark — the name, huge extra-bold geometric sans */}
      <HeroName />

      {/* Concise headline */}
      <motion.h1 {...fade(0.2)} className="hero-headline">
        Every cut <em>tells the story.</em>
      </motion.h1>

      {/* Role line */}
      <motion.p {...fade(0.26)} className="hero-role">
        {t('hero.role')}
      </motion.p>

      {/* One short subtext */}
      <motion.p {...fade(0.32)} className="hero-subtext">
        {t('hero.tagline')}
      </motion.p>

      {/* CTAs — 48px, mono uppercase */}
      <motion.div {...fade(0.4)} className="hero-artcraft-ctas">
        <a href="/Supun-Gunarathna-CV.pdf" download="Supun-Gunarathna-CV.pdf" className="hero-btn hero-btn-primary">
          <DownloadSimple size={15} weight="bold" />
          <span>{t('hero.cta_cv', 'Download CV')}</span>
        </a>
        <a href="#contact" className="hero-btn hero-btn-secondary">
          <span>{t('hero.cta_secondary', 'Get in Touch')}</span>
        </a>
      </motion.div>

      {/* Mono microcopy */}
      <motion.p {...fade(0.48)} className="hero-microcopy">
        {t('hero.available')} · Sri Lanka · DaVinci Resolve / Premiere Pro / CapCut
      </motion.p>

      {/* Plain-sentence link line */}
      <motion.p {...fade(0.54)} className="hero-worklink">
        <a href="#work">
          See selected work <ArrowDown size={13} weight="bold" />
        </a>
      </motion.p>
    </div>
  );
}
