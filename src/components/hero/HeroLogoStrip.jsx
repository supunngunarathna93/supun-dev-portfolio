// Static logo strip — all seven tools, muted/grayscale, one clean row
// that wraps on mobile. Only logos that exist in public/logos/ are used.
const TOOLS = [
  { src: '/logos/davinci-resolve.png', name: 'DaVinci Resolve' },
  { src: '/logos/premiere-pro.png', name: 'Premiere Pro' },
  { src: '/logos/capcut.png', name: 'CapCut' },
  { src: '/logos/after-effects.png', name: 'After Effects' },
  { src: '/logos/photoshop.png', name: 'Photoshop' },
  { src: '/logos/figma.png', name: 'Figma' },
  { src: '/logos/claude.png', name: 'Claude' },
];

export default function HeroLogoStrip() {
  return (
    <div className="hero-tools">
      <p className="hero-tools-label">Tools I cut with</p>
      <ul className="hero-tools-row">
        {TOOLS.map((tool) => (
          <li key={tool.name} title={tool.name}>
            <img src={tool.src} alt={tool.name} width="32" height="32" loading="lazy" />
          </li>
        ))}
      </ul>
    </div>
  );
}
