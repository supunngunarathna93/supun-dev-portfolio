import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { FilmStrip, Palette, DeviceMobile, Star, WaveformSlash, Lightning, Plus, ArrowUpRight } from '@phosphor-icons/react';
import SectionTitle from './SectionTitle';
import './services.css';

const ease = [.16, 1, .3, 1];
const SERVICES = [
  { key: 's1', icon: FilmStrip, color: '#D4A843', tools: ['Premiere Pro', 'DaVinci Resolve'] },
  { key: 's2', icon: Palette, color: '#FF6B57', tools: ['DaVinci Resolve'] },
  { key: 's3', icon: DeviceMobile, color: '#38BDF8', tools: ['CapCut', 'Premiere Pro'] },
  { key: 's4', icon: Star, color: '#F59E0B', tools: ['Premiere Pro', 'DaVinci Resolve'] },
  { key: 's5', icon: Lightning, color: '#A855F7', tools: ['After Effects', 'Fusion'] },
  { key: 's6', icon: WaveformSlash, color: '#34D399', tools: ['Fairlight', 'Adobe Audition'] },
];

export default function Services() {
  const { t } = useTranslation();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState('s1');
  const [preview, setPreview] = useState('s1');
  const activeIndex = SERVICES.findIndex(service => service.key === preview);
  const active = SERVICES[activeIndex];
  const Icon = active.icon;
  return (
    <section id="services" className="services-studio" aria-label={t('services.title')}>
      <div className="container">
        <div className="services-heading">
          <div>
            <p className="services-eyebrow">06 / {t('services.title')}</p>
            <SectionTitle title={t('services.title')} showRule={false}
              titleStyle={{ fontSize: 'clamp(2.6rem, 5vw, 4.5rem)', fontWeight: 700, letterSpacing: '-.055em', lineHeight: 1.05 }} />
          </div>
          <p>{t('services.subtitle')}</p>
        </div>
        <div className="services-composition">
          <aside className="services-preview" aria-hidden="true" style={{ '--svc-color': active.color }}>
            <div className="services-preview-top"><span>POST / PRODUCTION</span><span>{String(activeIndex + 1).padStart(2, '0')} / 06</span></div>
            <div className="services-preview-art">
              <div className="services-preview-grid" />
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={preview} className="services-preview-symbol"
                  initial={reduce ? false : { opacity: 0, scale: .82, rotate: -12 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: reduce ? 1 : 1.08, rotate: reduce ? 0 : 8 }}
                  transition={{ duration: reduce ? 0 : .35, ease }}>
                  <Icon size={94} weight="duotone" />
                </motion.div>
              </AnimatePresence>
              <span className="services-preview-index">{String(activeIndex + 1).padStart(2, '0')}</span>
            </div>
            <div className="services-preview-caption">
              <p>{t(`services.${preview}_title`)}</p>
              <div className="services-preview-bars">{SERVICES.map(service => <span key={service.key} data-active={service.key === preview} />)}</div>
            </div>
          </aside>

          <div className="services-rows">
            {SERVICES.map((service, index) => {
              const isOpen = open === service.key;
              const ServiceIcon = service.icon;
              return (
                <motion.article key={service.key} className="service-editorial-row" data-open={isOpen}
                  style={{ '--svc-color': service.color }}
                  initial={reduce ? false : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }}
                  transition={{ duration: .65, delay: reduce ? 0 : (index % 3) * .055, ease }}
                  onMouseEnter={() => setPreview(service.key)}>
                  <h3>
                    <button type="button" className="service-trigger" id={`service-hdr-${service.key}`}
                      aria-expanded={isOpen} aria-controls={`service-body-${service.key}`}
                      onFocus={() => setPreview(service.key)}
                      onClick={() => { setOpen(isOpen ? null : service.key); setPreview(service.key); }}>
                      <span className="service-index">{String(index + 1).padStart(2, '0')}</span>
                      <span className="service-icon-badge" aria-hidden="true"><ServiceIcon size={18} weight="duotone" /></span>
                      <span className="service-name">{t(`services.${service.key}_title`)}</span>
                      <span className="service-toggle"><Plus size={20} aria-hidden="true" /></span>
                    </button>
                  </h3>
                  <motion.div id={`service-body-${service.key}`} role="region" aria-labelledby={`service-hdr-${service.key}`}
                    inert={!isOpen} aria-hidden={!isOpen} className="service-panel"
                    initial={false} animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
                    transition={{ duration: reduce ? 0 : .4, ease }}>
                      <div className="service-detail">
                        <p>{t(`services.${service.key}_desc`)}</p>
                        <div className="service-detail-bottom">
                          <div className="service-tools">{service.tools.map(tool => <span key={tool}>{tool}</span>)}</div>
                          <a href="#contact">{t('contact.title')}<ArrowUpRight size={16} aria-hidden="true" /></a>
                        </div>
                      </div>
                  </motion.div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
