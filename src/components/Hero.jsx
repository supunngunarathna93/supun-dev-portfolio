import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import HeroSpirals from './hero/HeroSpirals';
import HeroTitle from './hero/HeroTitle';
import HeroLogoStrip from './hero/HeroLogoStrip';

export default function Hero() {
  const reduce = useReducedMotion();
  const sectionRef = useRef(null);

  // Hero scroll parallax/fade — desktop only, off for reduced motion.
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const update = () => setWide(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  // Recede into the next scene as the About portrait rises into view.
  const parallaxY = useTransform(scrollYProgress, [0, 0.8], [0, 90]);
  const scale = useTransform(scrollYProgress, [0, 0.15, 0.8], [1, 1, 0.82]);
  const fade = useTransform(scrollYProgress, [0, 0.2, 0.8], [1, 1, 0]);
  const parallaxStyle = wide && !reduce ? { y: parallaxY, scale, opacity: fade } : undefined;

  return (
    <section id="hero" className="hero-artcraft" ref={sectionRef}>
      <HeroSpirals />

      <motion.div className="container hero-artcraft-inner" style={parallaxStyle}>
        <HeroTitle />
        <HeroLogoStrip />
      </motion.div>

      {/* ── Scroll cue ── */}
      <a href="#about" className="hero-scroll-cue" aria-label="Scroll down to about me">
        <span>Scroll</span>
        <span className="hero-scroll-line" aria-hidden="true">
          <span className="hero-scroll-dot" aria-hidden="true" />
        </span>
      </a>
    </section>
  );
}
