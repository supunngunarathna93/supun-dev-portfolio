import { motion, useReducedMotion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import SectionTitle from './SectionTitle';
import './stack.css';

const ease = [0.16, 1, 0.3, 1];

function AdobeBadge({ code, bg, fg }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <rect width="48" height="48" rx="11" fill={bg} />
      <text
        x="50%"
        y="53%"
        dominantBaseline="middle"
        textAnchor="middle"
        fill={fg}
        fontFamily="var(--font-sans), system-ui, sans-serif"
        fontWeight="700"
        fontSize="21"
        letterSpacing="-0.5"
      >
        {code}
      </text>
    </svg>
  );
}

const STACK_ITEMS = [
  {
    name: 'Photoshop',
    icon: () => <AdobeBadge code="Ps" bg="#001E36" fg="#31A8FF" />,
  },
  {
    name: 'Premiere Pro',
    icon: () => <AdobeBadge code="Pr" bg="#00005B" fg="#9999FF" />,
  },
  {
    name: 'After Effects',
    icon: () => <AdobeBadge code="Ae" bg="#00005B" fg="#9999FF" />,
  },
  {
    name: 'DaVinci Resolve',
    icon: () => (
      <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <circle cx="24" cy="24" r="21" fill="#1C2230" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
        <circle cx="24" cy="14" r="6" fill="#5BC0FF" />
        <circle cx="15.3" cy="29" r="6" fill="#FF6B57" />
        <circle cx="32.7" cy="29" r="6" fill="#63E685" />
        <circle cx="24" cy="24" r="3" fill="#1C2230" />
      </svg>
    ),
  },
  {
    name: 'CapCut',
    icon: () => (
      <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <rect width="48" height="48" rx="11" fill="var(--surface-2)" stroke="var(--border-2)" strokeWidth="1" />
        <path
          d="M12 16.5L26 24L12 31.5V27L19 24L12 21V16.5ZM36 16.5L22 24L36 31.5V27L29 24L36 21V16.5Z"
          fill="var(--bone)"
        />
      </svg>
    ),
  },
  {
    name: 'Figma',
    icon: () => (
      <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path d="M18 42a6 6 0 0 0 6-6v-6h-6a6 6 0 0 0 0 12Z" fill="#0ACF83" />
        <path d="M12 24a6 6 0 0 1 6-6h6v12h-6a6 6 0 0 1-6-6Z" fill="#A259FF" />
        <path d="M12 12a6 6 0 0 1 6-6h6v12h-6a6 6 0 0 1-6-6Z" fill="#F24E1E" />
        <path d="M24 6h6a6 6 0 0 1 0 12h-6V6Z" fill="#FF7262" />
        <path d="M36 24a6 6 0 1 1-12 0 6 6 0 0 1 12 0Z" fill="#1ABCFE" />
      </svg>
    ),
  },
  {
    name: 'React',
    icon: () => (
      <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <circle cx="24" cy="24" r="3.6" fill="#61DAFB" />
        <ellipse cx="24" cy="24" rx="19" ry="7.4" stroke="#61DAFB" strokeWidth="2" />
        <ellipse cx="24" cy="24" rx="19" ry="7.4" transform="rotate(60 24 24)" stroke="#61DAFB" strokeWidth="2" />
        <ellipse cx="24" cy="24" rx="19" ry="7.4" transform="rotate(120 24 24)" stroke="#61DAFB" strokeWidth="2" />
      </svg>
    ),
  },
  {
    name: 'Vite',
    icon: () => (
      <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="vite-bg" x1="6" y1="6" x2="40" y2="42" gradientUnits="userSpaceOnUse">
            <stop stopColor="#41D1FF" />
            <stop offset="1" stopColor="#BD34FE" />
          </linearGradient>
          <linearGradient id="vite-bolt" x1="24" y1="8" x2="26" y2="40" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFEA83" />
            <stop offset="0.15" stopColor="#FFDD35" />
            <stop offset="1" stopColor="#FFA800" />
          </linearGradient>
        </defs>
        <path d="M42 12L25.1 42.2a1.3 1.3 0 0 1-2.2 0L6 12a1.3 1.3 0 0 1 1.4-1.9l16.6 3 16.6-3A1.3 1.3 0 0 1 42 12Z" fill="url(#vite-bg)" />
        <path d="M32.4 7.5L19.6 10a.7.7 0 0 0-.6.6l-.8 13.3a.7.7 0 0 0 .9.7l3.6-.8a.7.7 0 0 1 .8.9l-1 5.2a.7.7 0 0 0 .9.8l2.2-.7a.7.7 0 0 1 .9.8l-1.7 8.3c-.1.5.6.8.9.3l11.2-22.2a.7.7 0 0 0-.8-1l-3.7.7a.7.7 0 0 1-.8-.9l2.4-7.6a.7.7 0 0 0-.8-.9Z" fill="url(#vite-bolt)" />
      </svg>
    ),
  },
  {
    name: 'Flutter',
    icon: () => (
      <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path d="M26.5 6L10 22.5L15.1 27.6L36.7 6H26.5Z" fill="#54C5F8" />
        <path d="M26.5 21.8L17.6 30.7L22.7 35.8L36.7 21.8H26.5Z" fill="#54C5F8" />
        <path d="M22.7 35.8L26.6 39.7H36.8L27.8 30.7L22.7 35.8Z" fill="#01579B" />
        <path d="M17.6 30.7L22.7 25.6L27.8 30.7L22.7 35.8L17.6 30.7Z" fill="#29B6F6" />
      </svg>
    ),
  },
  {
    name: 'Firebase',
    icon: () => (
      <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path d="M10.5 36.2L15.2 6.8c.2-1 1.5-1.2 2-.3l4.7 8.8L10.5 36.2Z" fill="#FFA000" />
        <path d="M10.5 36.2L22 15.3l5.5 10.4-17 10.5Z" fill="#F57C00" />
        <path d="M37.5 36.2L33.8 14.3c-.2-.9-1.3-1.2-1.9-.5L10.5 36.2l12.2 6.8a3.2 3.2 0 0 0 3.1 0l11.7-6.8Z" fill="#FFCA28" />
      </svg>
    ),
  },
  {
    name: 'GitHub',
    icon: () => (
      <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M24 5C13.5 5 5 13.5 5 24c0 8.4 5.4 15.5 13 18 .9.2 1.3-.4 1.3-.9v-3.3c-5.3 1.1-6.4-2.5-6.4-2.5-.9-2.2-2.1-2.8-2.1-2.8-1.7-1.2.1-1.2.1-1.2 1.9.1 2.9 2 2.9 2 1.7 2.9 4.5 2.1 5.5 1.6.2-1.2.7-2.1 1.2-2.5-4.2-.5-8.7-2.1-8.7-9.4 0-2.1.7-3.8 2-5.1-.2-.5-.9-2.4.2-5.1 0 0 1.6-.5 5.2 2a18 18 0 0 1 9.5 0c3.6-2.5 5.2-2 5.2-2 1.1 2.7.4 4.6.2 5.1 1.2 1.3 2 3 2 5.1 0 7.3-4.5 8.9-8.7 9.4.7.6 1.3 1.7 1.3 3.5v5.2c0 .5.3 1.1 1.3.9 7.6-2.5 13-9.6 13-18C43 13.5 34.5 5 24 5Z"
          fill="var(--bone)"
        />
      </svg>
    ),
  },
  {
    name: 'Vercel',
    icon: () => (
      <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path d="M24 8L42 39H6L24 8Z" fill="var(--bone)" />
      </svg>
    ),
  },
  {
    name: 'Claude',
    icon: () => (
      <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <g stroke="#D97757" strokeWidth="3.4" strokeLinecap="round">
          <line x1="24" y1="6" x2="24" y2="42" />
          <line x1="6" y1="24" x2="42" y2="24" />
          <line x1="11.3" y1="11.3" x2="36.7" y2="36.7" />
          <line x1="36.7" y1="11.3" x2="11.3" y2="36.7" />
          <line x1="17.1" y1="7.4" x2="30.9" y2="40.6" />
          <line x1="40.6" y1="17.1" x2="7.4" y2="30.9" />
          <line x1="30.9" y1="7.4" x2="17.1" y2="40.6" />
          <line x1="7.4" y1="17.1" x2="40.6" y2="30.9" />
        </g>
        <circle cx="24" cy="24" r="5" fill="#D97757" />
      </svg>
    ),
  },
  {
    name: 'ChatGPT',
    icon: () => (
      <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path
          d="M39.2 20.4a9.2 9.2 0 0 0-.8-7.6 9.3 9.3 0 0 0-10-4.4A9.2 9.2 0 0 0 21.5 5a9.3 9.3 0 0 0-8.9 6.4 9.2 9.2 0 0 0-6.2 4.5 9.3 9.3 0 0 0 1.1 10.9 9.2 9.2 0 0 0 .8 7.6 9.3 9.3 0 0 0 10 4.4 9.2 9.2 0 0 0 6.9 3.2 9.3 9.3 0 0 0 8.9-6.4 9.2 9.2 0 0 0 6.2-4.5 9.3 9.3 0 0 0-1.1-10.7ZM25.2 39.5a6.9 6.9 0 0 1-4.4-1.6l.2-.1 7.3-4.2a1.2 1.2 0 0 0 .6-1v-10.3l3.1 1.8v.1l.1 8.5a6.9 6.9 0 0 1-6.9 6.8Zm-14.9-6.4a6.9 6.9 0 0 1-.8-4.6l.2.1 7.3 4.2a1.2 1.2 0 0 0 1.2 0l8.9-5.1v3.6l-.1.1-7.3 4.2a6.9 6.9 0 0 1-9.4-2.5Zm-1.9-16a6.9 6.9 0 0 1 3.6-3v8.7a1.2 1.2 0 0 0 .6 1l8.9 5.1-3.1 1.8h-.1L11 26.5a6.9 6.9 0 0 1-2.6-9.4Zm25.4 5.9-8.9-5.1 3.1-1.8h.1l7.3 4.2a6.9 6.9 0 0 1-1.1 12.5v-8.7a1.2 1.2 0 0 0-.5-1.1Zm3.1-4.6-.2-.1-7.3-4.2a1.2 1.2 0 0 0-1.2 0l-8.9 5.1v-3.6l.1-.1 7.3-4.2a6.9 6.9 0 0 1 10.2 7.1Zm-19.3 6.3-3.1-1.8v-.1l-.1-8.5a6.9 6.9 0 0 1 11.3-5.3l-.2.1-7.3 4.2a1.2 1.2 0 0 0-.6 1v10.4Zm1.7-3.6 4-2.3 4 2.3v4.6l-4 2.3-4-2.3v-4.6Z"
          fill="var(--bone)"
        />
      </svg>
    ),
  },
  {
    name: 'Antigravity',
    icon: () => (
      <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="ag-arch" x1="8" y1="8" x2="40" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="45%" stopColor="#EF4444" />
            <stop offset="72%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#10B981" />
          </linearGradient>
        </defs>
        <path
          d="M24 9C17.5 9 11.5 28 7.5 39C12.5 39 17 29.5 24 29.5C31 29.5 35.5 39 40.5 39C36.5 28 30.5 9 24 9Z"
          fill="url(#ag-arch)"
        />
      </svg>
    ),
  },
];

export default function Stack() {
  const { t } = useTranslation();
  const reduce = useReducedMotion();

  return (
    <section id="stack" className="stack-section" aria-label={t('stack.title', 'My stack')}>
      <div className="container">
        <div className="stack-inner">
          <p className="stack-eyebrow"><span>05 /</span> {t('stack.eyebrow', 'Tools & software')}</p>
          <SectionTitle
            title={t('stack.title', 'My stack')}
            showRule={false}
            titleStyle={{ fontSize: 'clamp(2.4rem, 5vw, 4.5rem)', fontWeight: 700, letterSpacing: '-.055em', lineHeight: 1.05 }}
            wrapperStyle={{ marginBottom: '2.25rem' }}
          />

          <ul className="stack-grid" aria-label={t('stack.title', 'My stack')}>
            {STACK_ITEMS.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.li
                  key={item.name}
                  className="stack-item"
                  tabIndex={0}
                  aria-label={item.name}
                  initial={reduce ? false : { opacity: 0, y: 14, scale: 0.92 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: reduce ? 0 : index * 0.03, ease }}
                >
                  <Icon />
                  <span className="stack-tooltip" role="tooltip">
                    {item.name}
                  </span>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
