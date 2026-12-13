import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { DownloadSimple, ArrowUpRight } from '@phosphor-icons/react';
import useAboutSequence from './about/useAboutSequence';
import './about/about.css';

export default function About() {
  const ref = useRef(null);
  const { t, i18n } = useTranslation();
  useAboutSequence(ref, i18n.resolvedLanguage);
  const skills = t('about.cinema.skills', { returnObjects: true });
  return (
    <section id="about" ref={ref} className="about-cinema" aria-labelledby="about-cinema-title">
      <div className="about-cinema-stage">
        <div className="about-cinema-inner">
          <h2 id="about-cinema-title" className="about-cinema-heading"><span>02 /</span> {t('about.cinema.title')}</h2>
          <div className="about-cinema-grid">
            <div className="about-cinema-column about-cinema-left">
              <div data-about-step="0" data-about-side="left">
                <h3>{t('about.cinema.role')}</h3>
                <p>{t('about.cinema.bio')}</p>
              </div>
              <div data-about-step="1" data-about-side="left">
                <h3>{t('about.cinema.competencies')}</h3>
                <ul>{Array.isArray(skills) && skills.map(skill => <li key={skill}>{skill}</li>)}</ul>
              </div>
              <div data-about-step="2" data-about-side="left">
                <h3>{t('about.label_languages')}</h3>
                <p>{t('about.info_languages')}</p>
                <div className="about-cinema-actions">
                  <a href="/Supun-Gunarathna-CV.pdf" download><DownloadSimple size={15} />{t('about.download_cv')}</a>
                  <a href="/Supun-Gunarathna-CV.pdf" target="_blank" rel="noopener noreferrer">{t('about.view_cv')}<ArrowUpRight size={14} /></a>
                </div>
              </div>
            </div>
            <div className="about-cinema-center">
              <div className="about-cinema-glow-position" aria-hidden="true"><div className="about-cinema-glow" /></div>
              <div className="about-cinema-portrait">
                <picture>
                  <source srcSet="/hero/supun-cutout-900.webp 900w, /hero/supun-cutout-1600.webp 1600w" sizes="(max-width: 991px) 80vw, 38vw" type="image/webp" />
                  <img src="/hero/supun-cutout.png" alt={t('about.cinema.portrait_alt')} width="1080" height="1080" decoding="async" draggable={false} />
                </picture>
              </div>
            </div>
            <div className="about-cinema-column about-cinema-right">
              <div data-about-step="0" data-about-side="right">
                <h3>{t('about.cinema.education')}</h3>
                <p className="about-cinema-display">B.Tech</p>
                <p>{t('about.cinema.degree')}</p>
                <p className="about-cinema-note">{t('about.cinema.university')}</p>
              </div>
              <div data-about-step="1" data-about-side="right">
                <h3>{t('about.cinema.production')}</h3>
                <p className="about-cinema-display">Vividra</p>
                <p>{t('about.cinema.lead')}</p>
                <p className="about-cinema-note">{t('about.cinema.dates')}</p>
              </div>
              <div data-about-step="2" data-about-side="right">
                <h3>{t('about.cinema.tools')}</h3>
                <p className="about-cinema-tool">DaVinci Resolve<br />Premiere Pro · CapCut</p>
                <p className="about-cinema-note">After Effects · Fusion · Fairlight</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
