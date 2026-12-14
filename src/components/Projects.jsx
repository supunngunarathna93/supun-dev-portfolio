import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useInView, useReducedMotion, useAnimationControls } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Play, X } from '@phosphor-icons/react';
import SectionTitle from './SectionTitle';
import './projects-motion.css';

const ease = [0.16, 1, 0.3, 1];

const CATEGORIES = ['all', 'event', 'social', 'documentary', 'motion'];

// ── Work items data ──
// VIDEO SLOTS: Replace 'thumb' with real thumbnail, 'videoLink' with real URL or set 'videoPath' for local files
const WORKS = [
  {
    id: 'bts-uovt-2026',
    title: 'BTS — Opening Ceremony of HD STUDIO AND BROADCAST STUDIO of UOVT 2026',
    client: 'University Of Vocational Technology',
    role: 'Lead Editor',
    tools: ['Premiere Pro'],
    year: '2026',
    category: 'event',
    timecode: '00:04:12:08',
    // Local public asset (or direct link: https://lh3.googleusercontent.com/d/1P-vAA8wyH9jfcHlcV-XLYWkJKOr1glV7)
    thumb: '/projects/thumb-bts-uovt.jpg',
    videoLink: 'https://drive.google.com/file/d/1aQyKoRgEV2HxwVil0fyPZvU4PCp41dLy/view?usp=sharing',
    featured: true,
  },
  {
    id: 'hanthana-trip-2026',
    title: 'Hanthana Batch Trip',
    client: 'UOVT',
    role: 'Editor',
    tools: ['Premiere Pro'],
    year: '2026',
    category: 'documentary',
    timecode: '00:06:38:14',
    // VIDEO SLOT ↓
    thumb: '/projects/thumb-hanthana.jpg',
    videoLink: 'https://drive.google.com/file/d/1FYkNnhN2gbtFoDSTXEBm3l2FJe7s42v8/view?usp=drive_link',
  },
  {
    id: 'siythra-session-2026',
    title: 'Siythra Educational Session',
    client: 'Dept. of Multimedia & Web Technology',
    role: 'Editor',
    tools: ['Premiere Pro', 'After Effects'],
    year: '2026',
    category: 'documentary',
    timecode: '00:03:47:02',
    // VIDEO SLOT ↓
    thumb: '/projects/thumb-siythra.jpg',
    videoLink: 'https://drive.google.com/file/d/1DjOdI3DoeOqLTrH7fZrzAZMXM91Etk01/view?usp=sharing',
  },
  {
    id: 'freshers-reveal-2026',
    title: 'Freshers 2026 Theme Reveal',
    client: 'UOVT',
    role: 'Editor / Colorist',
    tools: ['Premiere Pro', 'DaVinci Resolve'],
    year: '2026',
    category: 'motion',
    timecode: '00:01:58:21',
    // VIDEO SLOT ↓
    thumb: '/projects/thumb-freshers-reveal.jpg',
    videoLink: 'https://drive.google.com/file/d/1C9qiE04p2PnkujZGzVaRAd9hH0eJw1qr/view?usp=drive_link',
  },
  {
    id: 'freshers-aftermovie-2026',
    title: 'Freshers 2026 After Movie',
    client: 'UOVT',
    role: 'Editor / Colorist',
    tools: ['Premiere Pro', 'DaVinci Resolve'],
    year: '2026',
    category: 'event',
    timecode: '00:08:14:06',
    // VIDEO SLOT ↓
    thumb: '/projects/thumb-freshers-aftermovie.jpg',
    videoLink: 'https://www.facebook.com/share/v/1Fm55d4S2S/',
    featured: true,
  },
  {
    id: 'sixer-26-coming-soon',
    title: 'Sixer 26 Cricket Championship — Coming Soon Reel',
    client: 'Sixer 26 Cricket Championship',
    role: 'Editor',
    tools: ['Premiere Pro'],
    year: '2026',
    category: 'social',
    timecode: '00:00:28:04',
    thumb: '/projects/thumb-sixer-26.jpg',
    thumbPosition: 'center',
    videoPath: '/projects/sixer-26-coming-soon.mp4',
    featured: true,
  },
  {
    id: 'lolc-reel-meaning',
    title: 'LOLC Professional Reel — What LOLC Means to You Personally',
    client: 'LOLC',
    role: 'Video Editor',
    tools: ['Premiere Pro', 'DaVinci Resolve'],
    year: '2026',
    category: 'social',
    timecode: '00:01:02:14',
    thumb: '/projects/lolc-reel-meaning.jpg',
    thumbPosition: 'center',
    videoLink: 'https://drive.google.com/file/d/1B8K0D4YTePqt3Wf00ZO0bMvMSzywNCBy/view?usp=drive_link',
    featured: true,
  },
  {
    id: 'lolc-reel-nature',
    title: 'LOLC Professional Reel — How Nature Influenced the Way You Think',
    client: 'LOLC',
    role: 'Video Editor',
    tools: ['Premiere Pro', 'DaVinci Resolve'],
    year: '2026',
    category: 'social',
    timecode: '00:00:58:09',
    thumb: '/projects/lolc-reel-nature.jpg',
    thumbPosition: 'center',
    videoLink: 'https://drive.google.com/file/d/1UiadkRfmgDLN25G7ncsO5RoXl5BioOMa/view?usp=drive_link',
  },
  {
    id: 'lolc-reel-wildlife',
    title: 'LOLC Professional Reel — Where Did Your Love for Wildlife Begin',
    client: 'LOLC',
    role: 'Video Editor',
    tools: ['Premiere Pro', 'DaVinci Resolve'],
    year: '2026',
    category: 'social',
    timecode: '00:01:05:18',
    thumb: '/projects/lolc-reel-wildlife.jpg',
    thumbPosition: 'center',
    videoLink: 'https://drive.google.com/file/d/1QUc553seXMBm-vRNY0PhtnLJlSu3TbZm/view?usp=drive_link',
  },
  {
    id: 'lolc-reel-lesson',
    title: 'LOLC Professional Reel — Early Lesson That Still Guides You',
    client: 'LOLC',
    role: 'Video Editor',
    tools: ['Premiere Pro', 'DaVinci Resolve'],
    year: '2026',
    category: 'social',
    timecode: '00:00:54:22',
    thumb: '/projects/lolc-reel-lesson.jpg',
    thumbPosition: 'center',
    videoLink: 'https://drive.google.com/file/d/16Wkki8nDSOlEFl1BNStkCA9u3dCn6Hck/view?usp=drive_link',
  },
  {
    id: 'lolc-reel-shaped',
    title: 'LOLC Professional Reel — What Shaped the Journey',
    client: 'LOLC',
    role: 'Video Editor',
    tools: ['Premiere Pro', 'DaVinci Resolve'],
    year: '2026',
    category: 'social',
    timecode: '00:00:59:11',
    thumb: '/projects/lolc-reel-shaped.jpg',
    thumbPosition: 'center',
    videoLink: 'https://drive.google.com/file/d/1ysasYuJU18uT5-dTjxQ8f7kY7jGW1OPD/view?usp=drive_link',
  },
  {
    id: 'sithara-graduation-reel-2026',
    title: 'Lenslyfe Photography - Graduation reel',
    client: 'Lenslyfe Photography',
    role: 'Editor / Colorist',
    tools: ['DaVinci Resolve'],
    year: '2026',
    category: 'social',
    timecode: '00:00:52:14',
    thumb: '/projects/thumb-sithara-graduation.jpg',
    thumbPosition: 'center',
    videoLink: 'https://drive.google.com/file/d/1TtGkPUJH7TtwnBMcPtyA2w9S19RquzMU/view?usp=sharing',
    featured: true,
  },
];

function WorkCard({ item, onPlay, t }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const controls = useAnimationControls();
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const card = ref.current;
    let observer;
    let revealed = false;
    const show = (immediate = false) => {
      if (revealed) return;
      revealed = true;
      observer?.disconnect();
      const grid = card.parentElement.getBoundingClientRect();
      const offset = card.getBoundingClientRect().left - grid.left;
      const delay = grid.width ? Math.max(0, offset / grid.width) * .18 : 0;
      controls.start({
        opacity: 1, y: 0, filter: 'blur(0px)', transition: {
          duration: immediate ? 0 : .9, delay: immediate ? 0 : delay,
          ease: [0.215, 0.61, 0.355, 1],
        }
      });
    };
    const observe = () => {
      if (revealed) return;
      observer?.disconnect();
      observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) show();
      }, { rootMargin: `0px 0px -${window.innerHeight * .12}px 0px` });
      observer.observe(card);
    };
    const focus = () => show(true);
    if (reduce) show(true); else observe();
    card.addEventListener('focus', focus);
    window.addEventListener('resize', observe);
    return () => {
      observer?.disconnect(); controls.stop();
      card.removeEventListener('focus', focus);
      window.removeEventListener('resize', observe);
    };
  }, [controls, reduce]);

  return (
    <motion.article
      ref={ref}
      initial={reduce ? false : { opacity: 0, y: 28, filter: 'blur(8px)' }}
      animate={controls}
      className="card project-lineup-card"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      style={{
        cursor: 'pointer',
        overflow: 'hidden',
      }}
      onClick={() => onPlay(item)}
      role="button"
      tabIndex={0}
      aria-label={`${item.title} — ${t('work.watch')}`}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onPlay(item); } }}
    >
      <span className="project-lineup-rule" aria-hidden="true" />
      {/* Thumbnail */}
      <div style={{
        position: 'relative',
        aspectRatio: '16/9',
        overflow: 'hidden',
        background: 'var(--surface-3)',
      }}>
        <img
          src={item.thumb}
          alt={item.title}
          loading="lazy"
          style={{
            width: '100%', height: '100%',
            objectFit: 'cover',
            objectPosition: item.thumbPosition || 'center',
            transition: reduce ? 'none' : 'transform 0.5s ease-out',
            transform: hovered && !reduce ? 'scale(1.03)' : 'scale(1)',
          }}
        />

        {/* Hover overlay with play */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'rgba(11,11,13,0.55)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          opacity: hovered ? 1 : 0,
          transition: 'opacity 0.3s',
        }}>
          <div style={{
            width: 52, height: 52,
            borderRadius: '50%',
            background: 'var(--amber)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 0 24px rgba(212,168,67,0.4)',
            transform: hovered ? 'scale(1)' : 'scale(0.7)',
            transition: reduce ? 'none' : 'transform 0.3s var(--ease-out-expo)',
          }}>
            <Play size={20} weight="fill" style={{ color: 'var(--ink)', marginLeft: 2 }} />
          </div>
        </div>

        {/* Timecode top-left */}
        <div style={{
          position: 'absolute', top: '0.6rem', left: '0.6rem',
          background: 'rgba(11,11,13,0.75)',
          backdropFilter: 'blur(8px)',
          borderRadius: 'var(--r-sm)',
          padding: '0.18rem 0.55rem',
        }}>
          <span className="timecode">{item.timecode}</span>
        </div>

        {/* Featured badge */}
        {item.featured && (
          <div style={{
            position: 'absolute', top: '0.6rem', right: '0.6rem',
            background: 'var(--amber)',
            borderRadius: 'var(--r-sm)',
            padding: '0.18rem 0.6rem',
          }}>
            <span style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.58rem',
              fontWeight: 600,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: 'var(--ink)',
            }}>Featured</span>
          </div>
        )}
      </div>

      {/* Card body */}
      <div style={{ padding: 'clamp(0.85rem, 2.2vw, 1.15rem) clamp(0.95rem, 2.5vw, 1.25rem)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.4rem' }}>
          <h3 style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 'clamp(0.92rem, 1.8vw, 1.05rem)',
            fontWeight: 700,
            color: 'var(--bone)',
            letterSpacing: '-0.01em',
            lineHeight: 1.3,
            flex: 1,
            marginRight: '0.75rem',
          }}>{item.title}</h3>
          <span style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.62rem',
            color: 'var(--fog)',
            flexShrink: 0,
          }}>{item.year}</span>
        </div>

        <p style={{
          fontFamily: 'var(--font-sans)',
          fontSize: '0.78rem',
          color: 'var(--fog)',
          marginBottom: '0.75rem',
          lineHeight: 1.5,
        }}>
          {item.client} · <span style={{ color: 'var(--smoke)' }}>{item.role}</span>
        </p>

        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          {item.tools.map((tool) => (
            <span key={tool} className="chip">{tool}</span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

export default function SelectedWork() {
  const { t } = useTranslation();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const reduce = useReducedMotion();
  const [filter, setFilter] = useState('all');
  const [lightbox, setLightbox] = useState(null);

  const filtered = filter === 'all' ? WORKS : WORKS.filter((w) => w.category === filter);

  const openItem = (item) => {
    if (item.videoLink) {
      window.open(item.videoLink, '_blank', 'noopener,noreferrer');
    } else if (item.videoPath) {
      setLightbox(item);
    } else {
      setLightbox(item);
    }
  };

  return (
    <section id="work" style={{ position: 'relative' }}>
      <div className="container" ref={ref}>
        {/* Section header — words rise one by one (SectionTitle owns its
            own in-view trigger; the old block fade is removed so the title
            never fades in twice) */}
        <SectionTitle
          title={t('work.title')}
          titleStyle={{
            fontFamily: 'var(--font-sans)',
            fontSize: 'clamp(2rem, 5vw, 3.5rem)',
            fontWeight: 800,
            letterSpacing: '-0.03em',
            lineHeight: 1.05,
            color: 'var(--bone)',
            marginBottom: '0.75rem',
          }}
          subtitle={t('work.subtitle')}
          subtitleStyle={{
            fontFamily: 'var(--font-sans)',
            fontSize: '1rem',
            color: 'var(--smoke)',
            maxWidth: '46ch',
            lineHeight: 1.7,
          }}
          wrapperStyle={{ marginBottom: '2.5rem' }}
        />

        {/* Filter bar */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1, ease }}
          className="projects-filter-bar"
          role="group"
          aria-label="Filter works by category"
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={`filter-pill${filter === cat ? ' active' : ''}`}
              onClick={() => setFilter(cat)}
              aria-pressed={filter === cat}
            >
              {t(`work.filter_${cat}`)}
            </button>
          ))}
        </motion.div>

        {/* Works grid — asymmetric */}
        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 300px), 1fr))',
              gap: 'clamp(0.85rem, 2vw, 1.25rem)',
            }}
          >
            {filtered.map((item) => (
              <WorkCard
                key={item.id}
                item={item}
                onPlay={openItem}
                t={t}
              />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Lightbox for local video files */}
      <AnimatePresence>
        {lightbox && lightbox.videoPath && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lightbox-overlay"
            onClick={() => setLightbox(null)}
            role="dialog"
            aria-modal="true"
            aria-label={lightbox.title}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ ease }}
              className="lightbox-inner"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="lightbox-close"
                onClick={() => setLightbox(null)}
                aria-label={t('work.lightbox_close')}
              >
                <X size={16} />
              </button>
              <video
                src={lightbox.videoPath}
                controls
                autoPlay
                style={{ width: '100%', height: '100%', objectFit: 'contain' }}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
