import { motion, useReducedMotion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

// Portrait as an arch — NOT a square. The 1080×1080 cutout is a
// full-body shot (head near the top), so a tall 4:5 arch with
// object-fit: cover and a top-biased position keeps his head and
// shoulders and crops only the legs below the knees. Warm paper
// background and the caption row are kept underneath, adapted to
// the arch (no card, no square frame).
export default function HeroPortrait() {
  const reduce = useReducedMotion();
  const { t } = useTranslation();

  return (
    <motion.figure
      className="hero-arch"
      initial={reduce ? false : { opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="hero-arch-frame">
        <picture>
          <source
            srcSet="/hero/supun-cutout-900.webp 900w, /hero/supun-cutout-1600.webp 1600w"
            sizes="(max-width: 640px) 320px, (max-width: 1024px) 420px, 480px"
            type="image/webp"
          />
          <img
            src="/hero/supun-cutout.png"
            alt="Supun Gunarathna — Video Editor & Colorist"
            width="1080"
            height="1080"
            fetchPriority="high"
          />
        </picture>
      </div>
      <figcaption className="hero-arch-caption">
        <span>
          <strong>Supun Gunarathna</strong>
          <span className="hero-arch-caption-role">Video Editor &amp; Colorist — Sri Lanka</span>
        </span>
        <span className="hero-arch-avail">
          <span className="hero-arch-dot" aria-hidden="true" />
          {t('hero.available')}
        </span>
      </figcaption>
    </motion.figure>
  );
}
