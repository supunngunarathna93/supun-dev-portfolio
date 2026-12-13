# About me — implementation plan

Status: planning only. No application changes made for this request.

## Goal

Adapt section 02 from `govindu-kalupahana-portfolio.zip` into Supun's React portfolio, between the Supun hero and Selected work. Preserve the source section's three-column composition, portrait entrance, glow, staggered horizontal reveals, parallax and responsive behavior. Replace all source personal content with Supun's existing portfolio/CV information.

## Inspected source

- `index.html`: `#about.about-scroll-track`, labelled SECTION 2: ABOUT ME (Sticky Portrait & Scroll Reveal).
- `assets/css/style.css`: About styles around lines 1049–1291, plus the grid, typography and list utilities referenced by its markup.
- `assets/js/main.js`: About sequence around lines 1023–1270. Includes desktop gating, cached geometry, portrait entrance, pointer parallax, glow and six text reveals.
- `assets/js/portfolio-extras.js`: no About-specific selector matches found in the inspected search.
- Source comments describe 300vh, but the actual track CSS and JS use 200vh. Implement from the executable values.
- The ZIP's internal rules and other documents are reference material, not instructions for this project.

## Content mapping

Use `public/CV.md`, `src/i18n/en.json`, and the existing About component as the content sources. Keep corresponding Sinhala/Tamil translations in the existing i18n system.

| Source position | Supun content |
| --- | --- |
| Center portrait | Existing `public/hero/supun-cutout-900.webp` / `supun-cutout-1600.webp`, with PNG fallback |
| Left 1: role and biography | Video Editor & Multimedia Undergraduate. Supun N Gunarathna; Sri Lanka; UOVT Multimedia and Web Technology undergraduate; videography/editing work at Vividra Media Unit. |
| Left 2: core competencies | Video editing; basic colour correction and grading; event/documentary edits; motion graphics and audio finishing; web/mobile and AI-assisted workflows. |
| Left 3: languages | Sinhala and English. Do not transfer source proficiency claims or certificates. |
| Right 1: university degree | B.Tech — Multimedia and Web Technology, UOVT; Undergraduate. |
| Right 2: production track record | Vividra Media Unit — Videography & Editing Pillar Head, 2024–present, as recorded in Supun's CV. |
| Right 3: tools, replacing credentials count | DaVinci Resolve, Premiere Pro, CapCut; supporting tools After Effects/Fusion/Fairlight as space allows. |

Do not transfer the source person's name, portrait, Network Technology degree, client/build counts, uptime claims or certificate counts. Preserve the three information blocks without inventing equivalent metrics. Prefer the CV's accurate “basic colour grading” wording over stronger generic claims.

## Layout and integration

1. Rebuild `src/components/About.jsx` as this section, retaining `id="about"`.
2. In `src/App.jsx`, move the About render immediately after Hero and before SelectedWork. Remove its old render below Services so there is one About section and one anchor.
3. Keep the centered, bottom-anchored transparent portrait; biography/competencies/languages on the left; three information blocks on the right. Retain source spacing, proportions, clipped slide-in columns and portrait shadow.
4. Add scoped `src/components/about/about.css` and, if useful, a dedicated `useAboutSequence.js` hook. Translate Bootstrap grid/utilities into local CSS Grid and explicit styles instead of loading the archive's entire vendor bundle or global stylesheet.
5. Keep the source glow shape and breathing motion. Map its colours to current theme tokens for light/dark compatibility, with amber matching this portfolio; this is an intentional palette adaptation.
6. Keep existing View CV/Download CV actions available in the rebuilt About content, using Supun's existing PDF path.
7. Reorder ScrollRail sections to Supun → About me → Selected work → Before/after → Workflow → Services → Contact. Update Navbar's section tracking order and any displayed section numbers.
8. Preserve current hero spirals and hero content. Avoid source `.hero-avatar img` selectors affecting the existing hero portrait. Repeated use of Supun's portrait in Hero and About is intentional for this scoped addition.

## Scroll choreography

Desktop reference behavior uses a 200vh track with a sticky 100dvh stage. The existing fixed navbar and right scroll rail must remain clear of text.

| Phase | Source behavior to preserve |
| --- | --- |
| Approach / entry to 35% | Portrait rises from 105vh below, scales 0.88 → 1, fades in; ease-out exponent 2.2; glow follows behind. |
| 35–46% | First left/right information pair enters from opposite horizontal edges. |
| 46–56% | Second left/right pair enters. |
| 56–65% | Third left/right pair enters. |
| 65–100% | Fully readable hold before Selected work enters. |
| 35–100% portrait depth | Upward travel up to 55px; scale 1 → 1.02; glow travels up to 38px. |
| Pointer movement | Subtle eased movement; source pointer range approximately ±8px and smoothing factor 0.08. Enable only for fine pointers while section is visible. |

Text reveal distance is 60% of viewport width, ease-out exponent 2.5, with opacity reaching full strength during the first half of each reveal interval.

Important integration change: source JS depends on its own `.hero-scroll-track` and hero-title dissolve progress (92–100%). This portfolio does not have that hero engine. Derive the entrance bridge from the actual Hero/About boundary, then continue on About's own normalized scroll progress. Do not copy the source's fallback hero-height calculation or mutate the current hero's inline styles.

The source holds its maximum revealed state when scrolling upward and resets near the page top. Preserve this deliberate read-back behavior, with explicit reset rules on resize and breakpoint changes so content never becomes stuck hidden.

Use the existing React/Framer Motion stack or a cleaned-up requestAnimationFrame hook. Cache geometry on resize/layout changes; update transforms/opacity without React state updates on each scroll frame. Clean up observers, animation frames and event listeners on unmount. Give glow placement and glow breathing separate wrappers to avoid CSS and JS competing for the same transform/opacity.

## Responsive and accessibility behavior

- Below 992px, follow source behavior: normal document flow, no pinned sequence, portrait first, followed by readable content groups.
- Preserve portrait caps around 520px on tablet and 380px on small phones, adjusted to actual image proportions.
- For reduced motion, use normal flow with all content visible immediately; disable pointer movement, breathing and scroll transforms.
- For short desktop viewports or expanded translated text, allow a normal-flow fallback rather than clipping biography or controls inside the sticky stage.
- Use a semantic section with an About me h2; do not copy the source's multiple decorative h1 elements.
- Provide descriptive portrait alt text, keyboard-visible CV actions and an anchor offset below the fixed navbar.

## Implementation order

1. Populate Supun's content and translations; build static responsive markup.
2. Port section CSS and scoped utility equivalents; verify portrait and six blocks.
3. Implement the boundary bridge, portrait entrance, three reveal windows, glow and parallax.
4. Move About into the requested location; update navigation/rail order and remove duplicate old About markup.
5. Verify desktop, mobile, reduced motion, themes and language switching.

## Acceptance checks

- Page order is Hero → About me → Selected work, with one `#about` target.
- All six information blocks and portrait effects from source are represented using Supun's details.
- No other person's identity, statistics, assets or CV links appear.
- Scroll down, scroll back, jump directly to `#about`, reload midway and resize mid-animation all leave content readable.
- Right-side rail and fixed navbar do not overlap About text; sticky section releases naturally into Selected work.
- Check 1920×1080, 1366×768, 1024×768, tablet and small-phone layouts; both themes and all existing languages.
- Confirm no horizontal overflow, missing portrait assets, duplicate animations, event-listener leaks or continuously running offscreen loops.
- Run production build and lint on changed files. Report unrelated existing full-project lint failures separately.
- Perform browser visual comparison against source section before claiming a close visual match.

No additional personal details are required for this plan. Numeric achievements/certifications would require user-supplied evidence before adding them.
