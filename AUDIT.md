# AUDIT — Portfolio ArtCraft Hero Redesign (+ Dark/Light Mode)

Working copy: `~/workspace/goals/portfolio-redesign/artcraft-hero/`
Source: `~/workspace/portfolio-redesign-check/supun-dev-portfolio-main/` (untouched original)
Date: 2026-12-12. Live site for reference: https://supun-dev-portfolio-lilac.vercel.app/

## (a) Verified issues found (all checked in the files, not assumed)

1. **Broken og-image reference** — `index.html:15` (now line 28 after the theme
   script) referenced `/og-image.jpg`, but no such file existed in `public/`
   (`ls public/og-image.jpg` → no such file). Social shares would show no image.
   **Fixed:** generated `public/og-image.jpg` (1200×630, from the real portrait
   cutout + name/role on the #F2F1EE background) with `sharp`.
2. **Stale `homepage`** — `package.json` said
   `"https://yourusername.github.io/supun-portfolio"`, but the site is deployed
   on Vercel (`vite.config.js` already sets `base: '/'` for Vercel).
   **Fixed:** `package.json:35` → `https://supun-dev-portfolio-lilac.vercel.app/`.
3. **Wrong institution + degree in About copy** — `src/i18n/en.json` `about.bio1`
   said "UVOCTECH" (correct: UOVT — University of Vocational Technology) and
   `about.bio2` said "BSc Multimedia and Web Technology" (correct: B.Tech in
   Multimedia and Web Technology). Same errors in `si.json` / `ta.json`
   (`bio1`/`bio2`/`info_degree`).
   **Fixed in all three locales** (token-level replacements only; no rewording).
4. **Tamil still listed as a language** — `src/i18n/en.json` `about.info_languages`
   was "Sinhala · Tamil · English", but the user removed Tamil from his CV
   (2026-11-02). **Changed to "Sinhala · English"** in en/si/ta per that settled
   decision — see open follow-up (e) for confirmation.
5. **Giant typewriter backdrop = overflow/clipping risk** — old `Hero.jsx`
   rendered `EDITOR / COLORIST / MOTION / FILMMAKER` with `whiteSpace: 'nowrap'`
   and `src/index.css` `.hero-giant-word` up to `clamp(8rem, 24vw, 32rem)` at
   ≥1025px. It sat behind the portrait and added nothing a visitor can act on.
   **Removed** (see §b).
6. **Floating tiles overlap the portrait** — old `FloatingTiles.jsx` positioned
   7 tiles at negative offsets (`left: -12%`, `right: -11%`, etc. in
   `src/index.css`), still `-2%/−3%` at ≤640px, i.e. overlapping the portrait on
   phones. **Removed.**
7. **Hero forced `minHeight: 100dvh`** (old `Hero.jsx`) plus top/bottom padding —
   on short screens this traps content and risks clipping. **Removed;** the new
   hero sizes to its content.
8. **Dead showreel** — `src/components/hero/ShowreelModal.jsx:108` points at
   `/showreel-placeholder.mp4`, which does not exist in `public/`, and the
   component is imported nowhere (`grep ShowreelModal` outside its own file →
   nothing). The i18n key `hero.cta_primary: "Watch showreel"` is likewise
   unused. **Not wired up** — a "Watch showreel" button would play a broken
   video. See follow-up (e).
9. **Theme system existed but was never wired** — `src/ThemeContext.jsx`
   exported `ThemeProvider`/`useTheme`, but neither `src/main.jsx` nor
   `src/App.jsx` used it, so there was no working theme at all. **Fixed:**
   provider is now mounted in `main.jsx` (see §b).
10. **Site-wide `cursor: none !important`** — `src/index.css:111`, inside
    `@media (pointer: fine)`. If `CustomCursor` ever fails to mount, the user
    has no pointer at all. **Left as-is** (removing it would show two cursors);
    flagged as a follow-up, not silently fixed.
11. **Hero copy was hard-coded English** — old `HeroTitle.jsx` hard-coded
    "HELLO, I'M", "VIDEO EDITOR & VISUAL CREATOR" and the bio paragraph, so the
    si/ta switcher did not translate the hero. **Fixed:** the new hero uses the
    existing i18n keys (`hero.role`, `hero.tagline`, `hero.cta_cv`,
    `hero.cta_secondary`, `hero.available`); only the name/headline (proper
    noun / tagline) stays in English.
12. **UVOCTECH as a project client (×3)** — `src/components/Projects.jsx:30,56,69`
    `client: 'UVOCTECH'`. **Not changed** — outside hero scope; follow-up (e).
13. **Tamil in Skills copy** — `src/components/Skills.jsx:37-38` mentions Tamil
    in the i18n-skills description. **Not changed** — outside hero scope;
    follow-up (e).

## (b) What changed in the hero — and why (senior-dev rationale)

ArtCraft structure, adapted to a video editor; centred single column in both modes.

1. **One centred column, light-first tokens.** `.hero-artcraft` carries its own
   `--hero-*` tokens: light = warm off-white `#F2F1EE`, ink `#101014`, black
   primary CTA; `[data-theme="dark"]` overrides the same tokens to cinematic
   dark `#0B0B0D`, bone `#E8E6DF`, amber `#D4A843` primary CTA. Same layout in
   both modes — only tokens change, so a theme flip can never break the layout.
2. **Name as the wordmark, then one concise H1.** `SUPUN / GUNARATHNA` in
   extra-bold geometric sans (`clamp(2.9rem, 10vw, 6.75rem)`), H1
   "Every cut *tells the story.*" (~36–40px), one short subtext from the
   existing `hero.tagline` key (max-width 445px). No paragraph, no clutter.
3. **Removed the clutter, by deletion not hiding:** giant typewriter backdrop,
   mouse parallax listener, `FloatingTiles.jsx`, `RotatingBadge.jsx`,
   `HeroSideLabels.jsx` (files deleted), and the portrait's bottom mask-fade
   (it faded the portrait out at 72%). The portrait is now a clean framed
   still: warm paper background, thin rule, caption row with availability dot.
4. **One calm decoration only:** two thin concentric orbital rings behind the
   copy (1px, extending beyond the edges, as on ArtCraft) with four small tool
   tiles (DaVinci / Premiere / CapCut / After Effects) orbiting very slowly
   (90s rotation). Rings sit still under `prefers-reduced-motion`, and the
   orbiters are not rendered at all when reduced motion is on.
5. **Real dark/light mode.** Reused the existing `ThemeContext.jsx` (extended,
   not replaced): reads the `data-theme` the no-flash inline script in
   `index.html:5-16` sets before first paint → saved `localStorage` choice →
   `prefers-color-scheme` → dark fallback. Toggle in the Navbar (desktop icon
   button, 44×44px, `aria-label` + `aria-pressed`; full-width button in the
   mobile menu). Scrolled nav stays dark glass in both modes; unscrolled nav
   is `#F2F1EE`/ink in light mode and transparent/bone in dark mode.
6. **CTAs per the spec, 48px, mono uppercase:** primary Download CV
   (`/Supun-Gunarathna-CV.pdf`) + outlined secondary Get in Touch (`#contact`),
   then a mono microcopy line (availability · Sri Lanka · tools) and a plain
   "See selected work ↓" link to `#work`.
7. **Responsive-first:** mobile 360–390px — CTAs stack full-width, wordmark
   scales by `clamp()`, no forced `100dvh`, meta row wraps, touch targets
   ≥44px (buttons 48px, toggle 44px, hamburger 44px+). Desktop-only vertical
   WORK / ABOUT / SERVICES / CONTACT index on the right edge (≥1280px).
8. **Bug caught by the theme check, fixed:** the navbar's unscrolled background
   was hard-coded `#F2F1EE`, which made the dark-mode nav a light strip with
   invisible bone text. Fixed to `light ? '#F2F1EE' : 'transparent'`.

## (c) Deliberately NOT changed

- All other sections (Projects, BeforeAfter, Workflow, Services, About,
  Contact), their content, links and files — except the one-line i18n factual
  fixes in §(a) items 2–4 and the og-image/homepage config fixes.
- `ShowreelModal.jsx` kept as dead code (not wired, not deleted) — deleting it
  is a one-line follow-up once a real showreel file exists.
- `CustomCursor` / `cursor: none` rule, `Preloader` (dark overlay in both
  modes — brief, at load only), `Projects.jsx` UVOCTECH clients,
  `Skills.jsx` Tamil mention, `gh-pages` deploy script in `package.json`.
- No deployment, no GitHub push, no Vercel changes, no `MEMORY.md` edits.

## (d) Build + verification

- `npm install` then `npm run build` in the working copy: **passes**
  (built in ~2–3.5s; the only warning is the pre-existing >500kB chunk warning
  from the original bundle, not introduced here).
- `vite preview` + real headless Chromium (Playwright, installed for this
  check) at **390px and 1280px in both themes**, with `localStorage`
  `portfolio-theme` preset per run:
  - Light: hero `background-color: rgb(242, 241, 238)`, ink text. Dark: hero
    `rgb(11, 11, 13)`, bone text. H1 "Every cut tells the story." present,
    wordmark "Supun Gunarathna" present, hero visible in all 4 runs.
  - `document.documentElement.scrollWidth == innerWidth` at 390 and 1280 in
    both themes — **no page-level horizontal overflow**. (`body.scrollWidth`
    reads 545 at 390px only because the decorative rings intentionally bleed
    past the viewport; they are clipped by the hero's `overflow: hidden`, so
    nothing scrolls or shows.)
  - Toggle click flips `data-theme` live in all 4 runs (`light -> dark`,
    `dark -> light`); `aria-pressed` matches the current theme; desktop toggle
    and mobile-menu toggle both verified (mobile toggle via the hamburger menu).
  - No console errors from the app. Two failed network requests in the sandbox
    only: Google Fonts (`fonts.googleapis.com`, blocked by the sandbox proxy —
    screenshots therefore use fallback system fonts; real browsers load
    DM Sans/DM Serif as before) and the `picsum.photos` placeholder poster
    (pre-existing, from the dead showreel/preloader code).
  - Screenshots inspected visually at 390px and 1280px, light and dark
    (`/tmp/shots/clean-{light,dark}-{390,1280}.png`): centred column, wordmark,
    headline, CTAs, microcopy and framed portrait all render correctly; no
    clipped headline, no cropped portrait, no overlapping tiles.
- Zip: `~/workspace/your_files/portfolio-artcraft-hero.zip` (no
  `node_modules`, no `dist`) — listing + size verified after creation.

## (e) Open follow-ups for Supun

1. **Tamil language line** — changed to "Sinhala · English" per the 2026-11-02
   CV decision. Confirm that is what you want on the site (and whether
   `Skills.jsx:37-38` should drop Tamil too).
2. **Showreel** — there is no real showreel file; the modal points at a
   missing placeholder. Supply a showreel video (or a YouTube/Vimeo link) and
   the "Watch showreel" button can be wired in properly.
3. **UVOCTECH clients** — `Projects.jsx:30,56,69` still say `client: 'UVOCTECH'`.
   Should these read "UOVT" / "University of Vocational Technology"?
4. **Preloader is dark-only** — in light mode the first ~1s loading overlay is
   still dark ink. Cosmetic; say the word if you want a light preloader.
5. **Other sections are dark-only** — the theme toggle currently re-skins the
   hero + navbar; Projects/About/Contact etc. stay dark in both modes by
   design of this task. A full light theme for the whole site is a separate job.
6. **Theme default** — first visit with no saved choice follows the OS
   (`prefers-color-scheme`); otherwise dark. Say if you want light as the
   default for everyone instead.

---

## v3 — 2026-12-12: more hero logos, arch portrait (no square), scroll animation

Base: v2 working copy (v2 fixes verified present in this copy: no `UVOCTECH` /
`Director` / `PROADCAST` in `Projects.jsx` — AUDIT §(e) item 3 above is stale;
the only UOVT mention is the correct project title at `Projects.jsx:15`).

### 1. More logos in the hero — 7 tools total
- Added the 3 unused logos (Photoshop, Figma, Claude) — all 7 now in the hero.
  No logo was added without a file in `public/logos/`.
- (a) Orbital system re-balanced: 3 orbiters on ring A (DaVinci, Premiere,
  CapCut) + 4 on ring B (After Effects, Photoshop, Figma, Claude), spread
  across the two rings' left/right side arcs. The v2 full 360° spin was
  replaced with a gentle ±5° rock (`hero-orbit-rock`, 16s/20s): a full spin
  provably carries tiles across the headline/subtext (measured with
  `elementFromPoint` + glyph/line-box overlap tests), the rock keeps them in
  the side margins. Two positions were moved after the overlap test caught
  them touching the "GUNARATHNA" line box (a1 20°→10°, a3 40°→48°).
  At ≤640px the orbiters are hidden — the rings are wider than a phone
  screen, so the tiles would sit off-screen anyway.
- (b) New static strip `src/components/hero/HeroLogoStrip.jsx`, below the
  portrait: mono label "TOOLS I CUT WITH" + all 7 logos in one row,
  grayscale at 65% opacity (full colour on hover), each with real
  alt/title. Wraps gracefully on mobile (verified at 390px: single row,
  no overflow).
- Verified: 7 distinct `/logos/*` files in the hero DOM, 7 orbiters, 7 in
  the strip, in all 4 width×theme runs.

### 2. Portrait is no longer square — arch
- Deleted the square `.hero-still` card; new `.hero-arch` frame:
  `aspect-ratio: 4 / 5`, `border-radius: 999px 999px 10px 10px` (full
  semicircular top), no card around it. The 1080×1080 cutout is a full-body
  shot with the head near the top, so the image uses `object-fit: cover`
  with `object-position: 50% 6%` — head and shoulders stay, only the legs
  below the knees are cropped. Warm-paper background (`--hero-frame`) and
  the caption row (name/role + availability dot) kept underneath, adapted
  to the arch (plain row, no card).
- Verified visually in screenshots at 390px and 1280px, light and dark:
  face never cropped; measured frame ratio 0.8 (4:5), top radius 999px in
  all 4 runs. No `hero-still` references remain in `src/`.

### 3. Scroll animation
- (a) Scroll cue: "SCROLL" mono label + animated dropping dot in a 44px
  line at the bottom of the hero, links to `#work`. Animation stops under
  `prefers-reduced-motion`.
- (b) Hero scroll parallax/fade (desktop ≥1024px only, off for reduced
  motion and on small screens): hero content translates up to −48px and
  fades to opacity 0 as it scrolls away (measured live: opacity 1 → 0.76 →
  0.51 → 0.19 → 0 at scroll 0/300/600/1000/1500px). Implemented with
  `useScroll` (target = hero section) + `useMotionValueEvent` driving a
  state opacity — the first attempt passed the fade as a `useTransform`
  MotionValue in `style` and the opacity stayed pinned at 1 while the
  translate worked; the event-driven version was verified working.
- (c) Other sections audit: Projects, BeforeAfter, Workflow, Services,
  About and Contact ALL already have `useInView`-gated scroll reveals
  (`initial opacity 0 → animate on inView`, once, ≤0.7s, reduced-motion
  safe). Nothing was added — adding more would double-animate. Verified
  live: scrolling to each section makes its heading/content opacity 1
  (work/beforeafter/workflow/services/contact confirmed; About has no `h2`
  — its heading is a div — its first content block reads opacity 1 after
  scrolling into view).

### v3 verification
- `npm run build` passes (2.3s; only the pre-existing >500kB chunk warning).
- `vite preview` + real headless Chromium (Playwright) at 390px and 1280px
  × light and dark: `documentElement.scrollWidth == innerWidth` everywhere
  (no page horizontal overflow); hero bg `rgb(242,241,238)` light /
  `rgb(11,11,13)` dark; H1 present; arch frame 0.8 ratio / 999px radius;
  7 logos (orbiters + strip); scroll cue present (`href="#work"`);
  theme toggle flips `data-theme` live in all 4 runs (desktop toggle at
  1280px; mobile toggle via the hamburger menu at 390px).
- Overlap: glyph/line-box overlap test at 1280px at 4 moments of the rock
  (t+0/4/8/12s) — zero overlaps with headline, subtext, CTAs, portrait,
  strip or scroll cue.
- Screenshots inspected visually at all 4 combos (element shots of `#hero`):
  arch portrait well framed in both themes and widths; logo strip clean;
  scroll cue visible. Note: screenshots use fallback fonts — the sandbox
  proxy blocks Google Fonts (pre-existing, also the only 2 failed requests
  alongside the pre-existing picsum placeholder). No app console errors.
- Zip: `~/workspace/your_files/portfolio-artcraft-hero-v3.zip` (no
  `node_modules`, no `dist`) — listing + size verified after creation.

### Deliberately not done in v3
- No new logos beyond the 7 files in `public/logos/`; no regenerated imagery.
- No changes to any other section's content or design; no new reveal
  animations (all sections already had them).
- No deployment, no GitHub push, no Vercel changes, no `MEMORY.md` edits.
- Open follow-ups from v2 §(e) still stand (Tamil confirmation, showreel
  file, light preloader, full-site light theme, theme default) — except
  item 3 (UVOCTECH clients), which v2 already fixed.

## v4 — Section title scroll animation (2026-12-13)

User asked for the section titles to animate in beautifully, one by one,
as you scroll down — the same treatment the rest of the site already had
for its blocks.

### What changed
- **One reusable component:** `src/components/SectionTitle.jsx`. Every
  section title now goes through it — no per-section copy of the animation.
  On scroll into view each word rises out of an overflow-hidden mask
  (110% -> 0, 0.6s, stagger 0.07s/word, ease [0.16,1,0.3,1] matching the
  site), the subtitle fades in just after (delay = words x 0.07 + 0.1s),
  and a thin 64px amber rule draws left -> right underneath (scaleX).
  Transform/opacity only, `once: true`, own `useInView` trigger
  (margin -60px; -80px for BeforeAfter, as before). Reduced motion:
  plain title/subtitle/rule, no stagger, nothing ever hidden.
- **Titles animated (6 rendered + 1 unrendered):**
  - Projects — h2 "Selected work" + subtitle
  - BeforeAfter — h2 "Color grading" + subtitle + "Graded in DaVinci
    Resolve" chip (chip fades with the subtitle)
  - Workflow — h2 "Workflow & tools" + subtitle
  - Services — h2 "Services" + subtitle
  - About — display-serif headline div "I edit for the feeling, not just
    the frame." (About has no h2 — kept a div, heading level unchanged;
    its own amber divider is kept and now fades with the bios)
  - Contact — h2 "Let's make something worth watching." + subtitle
  - Skills — h2 "Tools of the craft" (gradient span on "craft" kept via
    segments) — component is NOT rendered by App.jsx; updated only for
    consistency if it is ever used.
  - All wording, i18n keys, heading levels, fonts, colours and section
    ids are unchanged. Hero, logos, arch portrait and theme toggle
    untouched.
- **No double-animation:** in each section the old header `motion.div`
  block fade (opacity 0 -> 1 on the whole header, including the h2) was
  REMOVED and replaced by SectionTitle. Content below the header keeps
  its existing section-level `useInView` reveal unchanged (filter bar,
  grid, slider, accordion, info rows, form). About: the headline left
  the left-column block reveal; the bios keep it with a 0.2s delay so
  the headline leads, and the divider moved inside the bios reveal so
  it cannot show on its own before the section arrives. Skills: one
  now-unused section-level `inView` removed.

### v4 verification
- `npm run build` passes (2.02s; only the pre-existing >500kB chunk
  warning).
- `vite preview` + real headless Chromium (Playwright, playwright-core
  in /tmp/pwcheck + cached chromium-1255) at 390px and 1280px x light
  and dark: `documentElement.scrollWidth == innerWidth` everywhere (no
  horizontal overflow); hero bg `rgb(242,241,238)` light /
  `rgb(11,11,13)` dark; theme toggle flips `data-theme` live in all 4
  runs (desktop toggle at 1280px, hamburger-menu toggle at 390px).
- Every title checked after scrolling to its section in all 4 runs:
  opacity 1, visible, word-span counts correct (Selected work 2, Color
  grading 2, Workflow & tools 3, Services 1, About headline 9,
  Contact headline 5). Screenshots inspected visually: mid-reveal
  shots show "Selected" risen with "work" still rising out of its mask
  and "Let's make" up with later words still masked — the stagger is
  visible, not a plain fade; settled Workflow shot shows the full
  title, subtitle and amber rule with no clipping or double-fade;
  390px Contact shot shows the headline wrapping cleanly with rule
  below. Note: sections below the hero stay dark in both modes (v1
  scope) — that is why the mid-reveal shots look dark in the "light"
  run; the hero itself is light.
- Reduced motion emulated (Playwright `reducedMotion: 'reduce'`):
  all 6 titles opacity 1 and fully visible after scrolling, no errors.
- No app console errors. Only failed requests are the pre-existing
  sandbox-blocked Google Fonts and picsum placeholder.
- Zip: `~/workspace/your_files/portfolio-artcraft-hero-v4.zip` (no
  `node_modules`, no `dist`) — listing + size verified after creation.

### Deliberately not done in v4
- No new sections, no content/wording changes, no hero changes.
- No full-site light theme (sections below the hero stay dark in light
  mode — pre-existing v1 scope, still open).
- No deployment, no GitHub push, no Vercel changes, no `MEMORY.md` edits.

## v5 — Full development (2026-12-13)

User asked to develop the portfolio fully, keeping all v1–v4 changes.
The missing piece was the full-site light theme; the rest is finishing
and clean-up. No deployment, no GitHub push, no Vercel changes,
no MEMORY.md edits.

### 1. Full-site light theme — per section
Mechanism: one `[data-theme="light"]` token override in `src/index.css`
(`--page-bg`, `--surface`/`--surface-2`/`--surface-3`, `--bone`,
`--smoke`, `--fog`, `--border`/`--border-2`, `--amber-*`, `--error`,
`--shadow-strong`, plus `color-scheme`). `--ink` deliberately stays the
dark-ink constant — it is also the text colour on amber buttons/badges
in both modes. `body` background changed from `var(--ink)` to
`var(--page-bg)`. Light values: page `#F2F1EE`, cards `#FBFAF7`,
primary text `#101014`, muted `#54535A`, faint `#6E6D73`.
- Hero: already tokenised in v1 — untouched, re-verified.
- Navbar (`Navbar.jsx`): was dark glass once scrolled in BOTH modes,
  and its text colours fell back to dark values when scrolled. Fixed:
  `light` now means the theme (all text/border colours), `lightTop`
  means light-and-at-top (background only); scrolled nav is light
  glass `rgba(242,241,238,0.88)` in light mode, dark glass in dark.
  Mobile menu was already theme-aware.
- Projects: cards `--surface-2` + `--border` flip automatically;
  `.chip`/`.label`/`.timecode` now use `--amber-text` (dark gold
  `#8A6A1F` in light, full amber in dark) so chips/timecodes stay
  readable on paper. Thumb overlays/badges stay dark-on-image by
  design. Lightbox: card `--surface`, softer light shadow.
- BeforeAfter: title/subtitle/chip flip via tokens; slider shadow now
  `var(--shadow-strong)` (soft in light); RAW/GRADED badges stay dark
  chips on the image by design; handle border `--ink` (dark on amber).
- Workflow: cards flip; "Pr"/"CC" icon letters now `--amber-text`
  (were full amber, low contrast on light cards).
- Services: accordion rows, icon tiles, titles all flip via tokens.
- About: headline/bios/info panel/note/CTAs flip via tokens.
  Languages still "Sinhala · English" (v1 decision).
- Contact: inputs `--surface-2` + `--bone` text, error colour now the
  `--error` token (`#B3261E` light / `#E84040` dark), email/social
  rows flip, footer border flips. New "Back to top ↑" link in footer.
- Preloader: background `var(--ink)` → `var(--page-bg)`; verified
  light `rgb(242,241,238)` / dark `rgb(11,11,13)` with `?preloader=1`.
- Section dividers: gradient stops were hard-coded white alpha —
  now `var(--border)` / `var(--amber-border)`. Card hover shadow
  softened in light mode.
- Skills.jsx is NOT rendered by App.jsx — only its Tamil text was
  aligned (see §2); its purple glass styling was left as-is.

### 2. Loose ends fixed (with file evidence)
- Showreel: no real showreel file exists (only
  `public/projects/sixer-26-coming-soon.mp4`, a project clip, NOT a
  showreel — not wired to anything). `ShowreelModal.jsx` (dead code,
  imported nowhere, pointed at missing `/showreel-placeholder.mp4`)
  DELETED. Hero eyebrow "01 — Showreel" renamed to "01 — Portfolio"
  (`HeroTitle.jsx`) — it named a showreel that does not exist. No
  "Watch showreel" button is rendered anywhere (`grep showreel` in
  src now returns only the `cta_primary` i18n keys, unused, and one
  AUDIT comment). ONE remaining content item: a real showreel
  file/link from Supun.
- Contact form (`Contact.jsx`): already mailto, and it stays mailto —
  no backend was invented. Improved honestly: the body now carries
  the message PLUS name and sender email
  (`Hi Supun, … — Name (email)`), a note under the button says it
  opens the visitor's email app and nothing is sent until they press
  send, and the success panel says the email client opened (it never
  claims the site "sent" it). Verified live: submit produces
  `mailto:supunngunarathna3@gmail.com?subject=Portfolio%20inquiry%20from%20Test%20Name&body=Hi%20Supun,…— Test Name (test@example.com)`
  and the success panel shows.
- Project Watch links (`Projects.jsx`): all 11 thumbs + the local
  Sixer mp4 verified to exist in `public/`; every other item opens an
  external Drive/Facebook link supplied by the user (not live-checked
  from this sandbox — they are his links, kept as-is). Lightbox for
  the local mp4 verified live (video element present after clicking
  the Sixer card). No placeholder/picsum links remain anywhere in src.
- Skills Tamil: `Skills.jsx:38-39` "English, Sinhala, and Tamil" →
  "English and Sinhala", skills list drops 'Tamil' — aligned with the
  settled CV decision (About already "Sinhala · English"). Flag for
  Supun to confirm, as before.
- Cursor safety (`index.css` + `CustomCursor.jsx`): `cursor: none`
  was unconditional on `pointer: fine` — if the custom cursor failed
  to mount, the user had no pointer at all. Now the native cursor is
  hidden only when `CustomCursor` has mounted AND seen the mouse
  (it adds `html.custom-cursor-on` on first mousemove; removed on
  unmount). Verified live: class absent before mouse movement,
  present after `mouse.move`.
- Anchors: `#hero #work #beforeafter #workflow #services #about
  #contact` all resolve to real section ids (checked in App.jsx and
  live); CV link `/Supun-Gunarathna-CV.pdf` exists in `public/`;
  social links in Contact are WhatsApp (`wa.me/+94721133698`) and
  LinkedIn (user-supplied URLs, kept as-is); `og-image.jpg` exists
  and `index.html` title/description are correct.
- Preloader picsum: the readiness check preloaded a picsum
  placeholder (external, failed offline). Now preloads the real local
  `/hero/supun-cutout-900.webp`. No picsum references remain in src
  except this AUDIT note. `ParticleBackground.jsx` is imported
  nowhere — left untouched, noted only.

### 3. v4 regression check — all PASS
- Hero bg light `rgb(242,241,238)` / dark `rgb(11,11,13)`; H1
  "Every cut tells the story."; arch frame ratio 0.8, top radius
  999px, 304×380 @390px / 440×550 @1280px.
- 7 tool logos in hero: 15 hero `<img>` at 1280px (7 orbiters + 7
  strip + portrait); 8 at 390px (orbiters hidden by design, strip
  carries all 7). Orbiters 7 counted in DOM.
- Toggle flips `data-theme` live in all runs (desktop button @1280,
  hamburger-menu button @390, both directions).
- SectionTitle word animation: v4 verification stands; v5 did not
  touch `SectionTitle.jsx` or any title. Titles visible in all runs.
- Fixes intact: og-image, homepage → Vercel URL, UOVT/B.Tech,
  Sinhala · English, Director credits removed, UVOCTECH→UOVT,
  PROADCAST→BROADCAST (grep: no `UVOCTECH`/`PROADCAST` in
  `Projects.jsx`).

### 4. v5 verification
- `npm run build` passes (1.83s; only the pre-existing >500kB chunk
  warning). `npm run preview` served 200.
- Real headless Chromium (Playwright, cached chromium-1255) at 390px
  and 1280px × light and dark, `reducedMotion: reduce` for the main
  pass and full motion for the toggle/logo pass:
  - `scrollWidth == innerWidth` in all 4 runs — no horizontal overflow.
  - Every section (hero/work/beforeafter/workflow/services/about/
    contact) visible in all 4 runs; computed colours sampled per
    section: light headings `rgb(16,16,20)`, body `rgb(84,83,90)`;
    dark headings `rgb(232,230,223)`, body `rgb(160,159,168)`.
    Cards light `rgb(251,250,247)`/ink, dark `rgb(24,24,29)`/bone;
    inputs same as cards; chips/labels light `rgb(138,106,31)`.
  - Screenshots visually inspected (light+dark hero, work, about,
    contact, services, beforeafter; light 390 hero): light sections
    read cleanly — white cards on paper, dark text, gold accents;
    no grey-on-grey, no invisible text; dark hero unchanged.
  - Preloader themed (see §1); mailto + success panel + lightbox
    verified live (see §2); cursor class verified (see §2).
  - Reduced motion: main pass ran with `reducedMotion: reduce` —
    all sections/titles visible, no errors.
  - No app console errors. Only failed requests: Google Fonts
    (sandbox proxy blocks it — pre-existing; screenshots use fallback
    fonts, real browsers load DM Sans/DM Serif as before). Picsum
    failures are gone.
- Zip: `~/workspace/your_files/portfolio-artcraft-hero-v5.zip` (no
  `node_modules`, no `dist`) — listing + size verified after creation.

### 5. Deliberately not done in v5
- No showreel was faked or wired — needs Supun's real file/link.
- No content/wording changes beyond the items in §2; no new
  sections; Skills.jsx stays unrendered (Tamil text aligned only).
- No deployment, no GitHub push, no Vercel changes, no MEMORY.md edits.
- Open item carried forward: showreel file/link (only remaining
  content gap); Tamil-alignment confirmation (now applied in Skills
  too); theme default still follows the OS on first visit.

---

## v5 — full development (2026-12-13, by a sibling agent; observed in this copy, not re-verified here)

Per the parent's record: full-site light theme for every section (tokens via
`[data-theme="light"]`), light preloader, scrolled navbar fixed in light
mode, dead `ShowreelModal.jsx` deleted and hero eyebrow renamed
"01 — Portfolio", contact form stays mailto, `cursor: none` only after
`CustomCursor` mounts, Skills Tamil aligned to Sinhala · English.
Verified present in this copy by the v6 agent: eyebrow reads
"01 — Portfolio" (`HeroTitle.jsx:24`), `ShowreelModal.jsx` is gone,
`[data-theme="light"]` rules exist in `index.css`, v5 zip exists
(`portfolio-artcraft-hero-v5.zip`, 219 files). This AUDIT.md was not
updated with a v5 section by that agent — the v5 facts above come from
the parent's record, not from a v5 section here.

## v6 — exact ArtCraft orbital animation + scroll animation (2026-12-13)

User's ask: "the exact hero animation of that site and the scroll
animation", with the dark ArtCraft screenshot as reference (spiral rings
with coloured arcs and orbiting app icons on black).

### 1. True full-360° orbit (replaces the v3 ±5° rock)
- **Rebuilt, not just un-rocked.** The v3 rock existed because small
  rings (880/1240px, centred near the top) provably carried tiles
  across the headline. v6 rebuilds the system on the ArtCraft geometry:
  3 concentric discs, all centred on the hero's copy+portrait mass
  (disc centre = 650px from the hero top), large enough that the icon
  paths go AROUND the central copy:
  - Ring A: 1400px, 70s clockwise, 3 logos (DaVinci, Premiere, CapCut)
  - Ring B: 2100px, 110s counter-clockwise, 4 logos (After Effects,
    Photoshop, Figma, Claude)
  - Ring C: 2600px, 150s clockwise, coloured arcs only, no logos
  - Tablet (641–1024px): A 1500px / B 1700px / C 2100px
  - Mobile (≤640px): A 1300px / B 1560px / C 1900px
  - `.hero-orbits` starts 64px down (below the fixed navbar) with
    `overflow: hidden`, so no icon ever passes behind the navbar.
- **Counter-rotation:** each logo tile counter-rotates at its disc's
  speed in the opposite direction (same `--dur` var), so logos stay
  upright while travelling. Verified quantitatively: tile bounding
  boxes stay 52×52px (desktop) / 48px (tablet) / 44px (mobile) at
  every sampled moment — a failed counter-rotation would read up to
  ~73px at 45°.
- **Coloured arcs (from the dark screenshot):** each disc carries two
  conic-gradient arc segments masked to a 3px ring band — blue
  #2563EB + green #22C55E on ring A, red #EF4444 + purple #A855F7 on
  ring B, green + blue (fainter) on ring C. Arcs rotate with their
  disc. Same colours in both themes (the dark screenshot is the
  reference); rings are 1px grey (`--hero-ring`, faint white in dark).
- **Overlap proof (analytic + live):** ring sizes were chosen from
  the measured copy boxes (1280px: wordmark x 267–1012 / y 140–352,
  headline y 376–421, subtext y 464–518, CTAs y 550–598, portrait
  x 420–860 / y 722–1342, strip y 1386–1475, cue y 1514–1580) so the
  icon paths clear the text box by ~300px at their nearest approach
  on desktop; ring B's bottom is clipped below the hero so it can
  never touch the strip or scroll cue. Live test: at 4 moments over
  27s × 5 width×theme runs, zero overlaps between any visible
  orbiter and wordmark / headline / subtext / CTAs / microcopy /
  worklink / logo strip / scroll cue. A logo may pass BEHIND the
  portrait (opaque arch frame) — the only permitted contact.
- **Round-1 catch (fixed in v6, honestly recorded):** the first v6
  build used small rings on mobile/tablet (A 900px / 1000px). The
  overlap test caught the Premiere tile crossing the wordmark and
  headline at 390px (t+18s, 858px² / 560px²) and at 768px (t+9s,
  4225px²; t+18s, 3721px²). Root cause: my angle-interval math for
  the text y-band was inverted — a ring whose top sits inside the
  visible hero passes straight through the wordmark. Fix: ring A
  enlarged so its top is clipped above the hero (mobile 900→1300px,
  tablet 1000→1500px). Round-2 test: zero overlaps everywhere.
- **Mobile:** orbit keeps running (never hidden, never stopped);
  rings wider than the phone are cropped at the hero edges, so on a
  phone the orbit reads mainly as faint ring curves + coloured arcs
  at the edges and below the portrait, with icons drifting in at the
  sides/bottom — the static "TOOLS I CUT WITH" strip remains the
  always-readable logo list there.
- **Reduced motion:** discs and tiles freeze (`animation: none` in
  the hero reduced-motion block; orbiters are now rendered always,
  not gated behind `!reduce`) — verified: orbiter positions identical
  after 5s; section titles still fully visible.

### 2. Scroll animation — inventory (verified, not just asserted)
- Hero: scroll cue ("SCROLL" + animated dropping dot → `#work`) and
  desktop (≥1024px) parallax/fade — hero content rises −48px and
  fades to 0 as it scrolls away (measured: opacity 0.52 at scroll
  600px). Both kept from v3 and re-verified in v6.
- Section titles: `SectionTitle.jsx` word-by-word rise (v4) — every
  rendered section title checked after scrolling to it in all
  width×theme runs: opacity 1, visible. (About's headline is a div,
  not an h2 — the checker counts 0 els for it; v4 verified it
  separately and it is unchanged here.)
- Section content: every section (Projects, BeforeAfter, Workflow,
  Services, About, Contact, Skills) already has a `useInView`-gated
  fade+rise on its content blocks — verified by grep (2–3
  `useInView`/`whileInView` uses per file) and live. Nothing added,
  nothing double-animated.

### v6 verification (real headless Chromium, `vite preview`)
- `npm run build` passes (2.07s; only the pre-existing >500kB chunk warning).
- 390px / 768px / 1280px × light and dark (5 runs) + reduced-motion run:
  `documentElement.scrollWidth == innerWidth` everywhere (no
  horizontal overflow); hero bg `rgb(242,241,238)` light /
  `rgb(11,11,13)` dark; 7 orbiters present; 7/7 orbiters displaced
  >30px over 27s in every run (the orbit provably runs); tile
  bounding boxes stay square at every sampled moment (counter-
  rotation works); zero text overlaps in the final round; theme
  toggle flips `data-theme` live in all runs (desktop toggle at
  1280px, hamburger-menu toggle at 390px); reduced-motion orbit
  frozen, titles visible.
- Screenshots inspected visually: 1280 light t0 (CapCut tile upright
  on the blue arc, top-right, copy clean) and t18 (green arc top-left,
  tile moved on); 1280 dark t9 (green arc at left edge, copy clean);
  390 light t18 and 768 dark t9 (previously failing moments — now
  clean, no overlap); lower-hero shots at 1280 dark (DaVinci tile
  upright on its ring left of the portrait, blue arc at right edge)
  and 390 dark (arch, strip with all 7 logos, scroll cue, faint
  rings — clean).
- Only failed requests are the pre-existing sandbox-blocked Google
  Fonts (`fonts.googleapis.com` — the sandbox proxy blocks it, so
  screenshots use fallback fonts; real browsers load DM Sans/DM
  Serif as before). No app console/page errors.
- Zip: `~/workspace/your_files/portfolio-artcraft-hero-v6.zip` (no
  `node_modules`, no `dist`) — listing + size verified after creation.

### Deliberately not done in v6
- No copy, CTA, section-content or theme changes; no changes to the
  v5 full-site light theme, preloader, contact form or cursor logic.
- No new logos (only the 7 files in `public/logos/`); no regenerated
  imagery; no ArtCraft animal icons or branding copied — only the
  orbital motion language, applied to Supun's own tools.
- No deployment, no GitHub push, no Vercel changes, no `MEMORY.md` edits.
- Open items carried over: a real showreel file/link is still the
  only genuine content gap; Tamil confirmation, theme default
  (OS-follow).

## Preloader optimization (signature loading animation)

Only `src/components/Preloader.jsx` changed. Same signature, pen-draw look,
amber colour, SMPTE timecode, curtain exit, once-per-session rule and
reduced-motion path — only the timing and the per-frame work were optimized.
Verified against the v6 zip by file diff: no other source file differs.

### Old vs new timings (measured, navigation → preloader gone, `?preloader=1`)

| Run | Old timings | New timings |
|---|---|---|
| 1280px light | 4,244 ms | 3,052 ms (cold first run) |
| 1280px dark | 3,906 ms | 2,683 ms |
| 390px light | 4,127 ms | 2,586 ms |
| 390px dark | 4,104 ms | 2,586 ms |
| 1280px light, reduced motion | 1,603 ms | 984 ms |

"Old" = the same code with the old draw/exit constants restored in a
throwaway copy (same raced readiness, so the delta is purely the
animation retiming). Steady-state runs: old ~3.9–4.1 s, new ~2.6 s —
about 1.3–1.4 s faster (~33%). The animation itself: draw + settle
2.75 s → 1.60 s (−42%), curtain exit 0.65 s → 0.45 s. FCP was
~130–280 ms in both builds (preloader paint, not the bottleneck).

### What changed, per item

1. **Faster draw, proportionally:** stroke lengths 688.1 / 264.7 / 226.7 px
   (58.3% / 22.5% / 19.2%) recomputed over a 1.35 s draw — DUR_1 1.28→0.79 s,
   DUR_2 0.49→0.30 s, DUR_3 0.43→0.26 s, start delay 0.15→0.10 s
   (total draw 2.35→1.45 s). Settle hold 0.40→0.15 s. Total to exit
   2.75→1.60 s. Stroke comments updated to the new start times
   (0.10 s / 0.89 s / 1.19 s).
2. **No more per-frame re-render:** the 24 fps timecode no longer calls
   `setTimecode` (setState) every ~41 ms. The interval now writes
   `textContent` directly to a `ref`'d span, so the React tree (including
   the big SVG) is not re-rendered on every frame. Verified ticking:
   `01:00:00:04` → `01:00:00:12` across two reads in the same run.
3. **Readiness no longer blocks exit:** `document.fonts.ready` is raced
   against a 1.0 s timeout and the hero-image preload against 1.2 s
   (previously both awaited unbounded); the absolute safety ceiling is
   2.5 s (was 6 s). The draw finishing is now the main exit gate.
4. **Cheaper exit + lock:** curtain wipe 0.65→0.45 s (reduced motion
   0.30→0.25 s), same ease. `handleExitComplete` now explicitly clears
   `document.body.style.overflow` on exit; measured `bodyOverflowAfter`
   is `""` in every run — no lingering scroll lock.
5. **Reduced motion:** 600→300 ms to `animFinished`, signature still
   shown statically; measured exit 984 ms (was 1,603 ms).

### Verification (real headless Chromium, `vite preview`, temp copy)

- `npm run build` passes in a temp copy (2.05 s; only the pre-existing
  >500 kB chunk warning). Build was done in the temp copy, not the live
  folder, so the in-flight v6 work was never disturbed.
- 1280px and 390px × light and dark + reduced-motion run: preloader bg
  follows theme (hero `rgb(242,241,238)` light / `rgb(11,11,13)` dark);
  hero visible after exit in all runs; `scrollWidth == innerWidth`
  everywhere; `bodyOverflowAfter` is `""` in all runs.
- Screenshots inspected visually: mid-draw (~0.7 s) shows the pen just
  starting; at 1.5 s the signature is ~85% drawn ("Sup" visible);
  at 1.8 s the full "Supun" signature is drawn with timecode
  `01:00:01:09` ticking. Reduced-motion run exits in 984 ms with the
  signature visible.
- No app console errors. Only failed request is the pre-existing
  sandbox-blocked Google Fonts (`ERR_TUNNEL_CONNECTION_FAILED` —
  real browsers load the fonts; unrelated to this change).
- Not in any zip yet — the v6 agent owns the next zip; this change is
  in the working copy only, to be bundled after v6 lands.
