import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { ArrowUpRight, ArrowUp, CopySimple, Check, WhatsappLogo, LinkedinLogo } from '@phosphor-icons/react';
import SectionTitle from './SectionTitle';
import './contact.css';

const EMAIL = 'supunngunarathna3@gmail.com';
const SOCIALS = [
  { key: 'whatsapp', icon: WhatsappLogo, color: '#25D366', href: 'https://wa.me/94721133698', handle: '+94 72 113 3698' },
  { key: 'linkedin', icon: LinkedinLogo, color: '#0A66C2', href: 'https://linkedin.com/in/supun-n-gunarathna-70ab43320', handle: 'Supun N Gunarathna' },
];

export default function Contact() {
  const { t } = useTranslation();
  const reduce = useReducedMotion();
  const timer = useRef(null);
  const form = useRef(null);
  const [copyState, setCopyState] = useState('idle');
  const [values, setValues] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [draftOpened, setDraftOpened] = useState(false);
  useEffect(() => () => clearTimeout(timer.current), []);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopyState('copied');
    } catch {
      setCopyState('failed');
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopyState('idle'), 4000);
  };
  const edit = event => {
    const { name, value } = event.target;
    setValues(previous => ({ ...previous, [name]: value }));
    setErrors(previous => ({ ...previous, [name]: undefined }));
    setDraftOpened(false);
  };
  const submit = event => {
    event.preventDefault();
    const next = {};
    if (!values.name.trim()) next.name = t('contact.form.error_name');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) next.email = t('contact.form.error_email');
    if (values.message.trim().length < 10) next.message = t('contact.form.error_message');
    setErrors(next);
    if (Object.keys(next).length) {
      form.current.elements.namedItem(Object.keys(next)[0])?.focus();
      return;
    }
    const subject = encodeURIComponent(`Portfolio inquiry from ${values.name.trim()}`);
    const body = encodeURIComponent(`Hi Supun,\n\n${values.message.trim()}\n\n${values.name.trim()}\n${values.email.trim()}`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setDraftOpened(true);
  };

  return (
    <section id="contact" className="contact-studio" aria-label={t('contact.title')}>
      <div className="container">
        <div className="contact-topline">
          <p className="contact-kicker"><span>07 /</span> {t('contact.title')}</p>
          <span className="contact-availability"><i aria-hidden="true" />{t('hero.available')}</span>
        </div>
        <div className="contact-layout">
          <div className="contact-invitation">
            <SectionTitle title={t('contact.headline')} showRule={false}
              titleStyle={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.7rem, 5.5vw, 5.6rem)', fontWeight: 400, lineHeight: 1.03, letterSpacing: '-.04em' }} />
            <p className="contact-description">{t('contact.subtitle')}</p>
            <div className="contact-email-block">
              <span className="contact-small-label">{t('contact.form.direct')}</span>
              <a className="contact-email-link" href={`mailto:${EMAIL}`}>{EMAIL}<ArrowUpRight size={22} aria-hidden="true" /></a>
              <button type="button" className="contact-copy" onClick={copy}>
                {copyState === 'copied' ? <Check size={15} /> : <CopySimple size={15} />}
                {copyState === 'copied' ? t('contact.copied') : t('contact.form.copy_email')}
              </button>
              <p className="contact-copy-status" role="status">{copyState === 'failed' ? t('contact.form.copy_failed') : copyState === 'copied' ? t('contact.copied') : ''}</p>
            </div>
            <div className="contact-social-list">
              {SOCIALS.map(({ key, icon: Icon, color, href, handle }) => (
                <a href={href} key={key} target="_blank" rel="noopener noreferrer" style={{ '--social-color': color }}>
                  <span className="contact-social-badge" aria-hidden="true">
                    <Icon size={20} weight="fill" />
                  </span>
                  <span><strong>{t(`contact.${key}`)}</strong><small>{handle}</small></span>
                  <ArrowUpRight className="contact-link-arrow" size={18} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <motion.div className="contact-brief" initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: .7 }}>
            <div className="contact-brief-header"><span className="contact-small-label">{t('contact.form.enquiry')}</span><ArrowUpRight size={22} aria-hidden="true" /></div>
            <h3>{t('contact.form.heading')}</h3>
            <p className="contact-brief-description">{t('contact.form.description')}</p>
            <form ref={form} onSubmit={submit} noValidate>
              {['name', 'email', 'message'].map((field, index) => (
                <div className="contact-field" key={field}>
                  <label htmlFor={`contact-${field}`}><span aria-hidden="true">0{index + 1}</span>{t(`contact.form.${field}`)}</label>
                  {field === 'message' ? (
                    <textarea id={`contact-${field}`} name={field} rows={4} required minLength={10} maxLength={3000} value={values[field]} onChange={edit}
                      placeholder={t('contact.form.message_hint')} aria-invalid={!!errors[field]} aria-describedby={errors[field] ? `contact-error-${field}` : undefined} />
                  ) : (
                    <input id={`contact-${field}`} name={field} type={field === 'email' ? 'email' : 'text'} required maxLength={field === 'email' ? 254 : 100}
                      autoComplete={field} value={values[field]} onChange={edit} placeholder={t(`contact.form.${field}_hint`)}
                      aria-invalid={!!errors[field]} aria-describedby={errors[field] ? `contact-error-${field}` : undefined} />
                  )}
                  {errors[field] && <p className="contact-error" id={`contact-error-${field}`} role="alert">{errors[field]}</p>}
                </div>
              ))}
              <button type="submit" className="contact-submit"><span>{t('contact.form.submit')}</span><ArrowUpRight size={20} /></button>
              <p className="contact-mail-note">{t('contact.form.mail_note')}</p>
              {draftOpened && <div className="contact-draft-status" role="status"><Check size={18} aria-hidden="true" /><p>{t('contact.form.draft_status')}</p></div>}
            </form>
          </motion.div>
        </div>
        <footer className="contact-footer">
          <span>{t('contact.footer_copy')}</span>
          <span>{t('about.info_based')} <span aria-hidden="true">/</span> {t('contact.footer_built')}</span>
          <a href="#hero">{t('contact.form.back_top')}<ArrowUp size={14} /></a>
        </footer>
      </div>
    </section>
  );
}
