// Health Consultants — Underwriting Intelligence Platform
// Design tokens extracted from the approved prototype (Health Consultants Platform.dc.html)
// The prototype HTML is the pixel source of truth; these tokens cover every value it uses.

export const color = {
  // Neutrals
  bg: '#FAF9F7',        // app background (warm paper)
  surface: '#FFFFFF',   // cards, panels, tables
  ink: '#181B1E',       // primary text, dark buttons, chart bars
  inkHover: '#33383B',  // dark button hover
  body: '#33383B',      // long-form body text
  sub: '#5C6468',       // secondary text
  faint: '#8E938F',     // tertiary text, metadata
  ghost: '#9AA09B',     // column headers, disabled-ish text
  line: '#E8E5DF',      // card borders, dividers
  lineSoft: '#EEEBE5',  // inner table header rules
  lineFaint: '#F4F2EC', // table row rules (also #F2F0EA)
  fill: '#F0EEE8',      // neutral tag/pill fill, active nav fill (#EDEAE3)
  fillHover: '#F4F2EE', // secondary button hover
  rowHover: '#FBFAF7',  // table row hover, subtle panel fill

  // Brand (crimson — used sparingly: primary CTAs, active tab, links, alerts)
  brand: '#B01E36',
  brandHover: '#931A2E',
  brandTint: '#FBEDEA',
  brandTintBorder: '#F0D4CE',

  // Copilot / AI (violet — EVERYTHING AI-generated is marked with this + ✦)
  ai: '#5550C7',
  aiTint: '#EFEEFA',
  aiTintHover: '#E6E4F8',
  aiBorder: '#D9D2EE',
  aiPanel: '#F7F6FC',   // AI summary blocks, assistant chat bubbles
  aiPanelBorder: '#E6E3F5',

  // Status
  good: '#1E7A4D',
  goodTint: '#E6F2EB',
  warn: '#9A6700',
  warnTint: '#FBF1DC',
  warnDot: '#D89C1D',
  diagonal: '#FCF6E9',  // IBNP triangle "paid to date" diagonal highlight
  diagonalBorder: '#EAD9AE',

  // People (avatar fills)
  people: { DK: '#181B1E', MR: '#8A6D3B', PS: '#5550C7', TA: '#3E6B8A' },
};

export const font = {
  display: "'Schibsted Grotesk', sans-serif", // headlines, screen titles, wordmark
  body: "'Instrument Sans', sans-serif",      // everything else
  mono: "'Spline Sans Mono', monospace",      // all figures, currency, percentages
  // Google Fonts: Schibsted Grotesk 500/600/700 · Instrument Sans 400/500/600 · Spline Sans Mono 400/500/600
};

export const type = {
  hero: { fontFamily: font.display, fontWeight: 600, fontSize: 44, lineHeight: 1.12, letterSpacing: '-0.025em' }, // login headline
  h1: { fontFamily: font.display, fontWeight: 600, fontSize: 30, letterSpacing: '-0.025em' },  // dashboard greeting
  h2: { fontFamily: font.display, fontWeight: 600, fontSize: 24, letterSpacing: '-0.02em' },   // screen titles
  h3: { fontFamily: font.display, fontWeight: 600, fontSize: 18, letterSpacing: '-0.01em' },   // modal titles
  cardTitle: { fontSize: 13.5, fontWeight: 600 },
  body: { fontSize: 14, lineHeight: 1.5 },
  small: { fontSize: 13, lineHeight: 1.55 },
  meta: { fontSize: 12.5, color: color.faint },
  sectionLabel: { fontSize: 11.5, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: color.ghost },
  columnHeader: { fontSize: 11, fontWeight: 600, letterSpacing: '0.07em', textTransform: 'uppercase', color: color.ghost },
  bigNumber: { fontFamily: font.mono, fontSize: 22, fontWeight: 600, letterSpacing: '-0.01em' }, // KPI values
  rateAction: { fontFamily: font.mono, fontSize: 40, fontWeight: 600, letterSpacing: '-0.02em' }, // UW action card
};

export const radius = {
  card: 13,        // standard card (also 14 on queue cards)
  modal: 16,
  control: 9,      // buttons, inputs
  controlSm: 8,
  chip: 5,         // small tags
  pill: 99,        // status pills, chips, avatars
  innerCard: 10,   // nested cards (insights, model rows)
};

export const shadow = {
  modal: '0 24px 64px rgba(24,27,30,0.18)',
  toast: '0 12px 32px rgba(24,27,30,0.25)',
};

export const layout = {
  sidebarWidth: 236,
  topbarHeight: 60,
  copilotPanelWidth: 392,
  copilotWorkspaceChatWidth: 400,
  contentMaxWidth: 1060,   // 880 for the review queue (reading-width)
  contentPadding: '32px 32px 64px',
  cardPadding: '18px 20px',
  gridGap: 12,
};

export const motion = {
  fadeUp: 'fadeUp 0.35s ease both',     // keyframes: from {opacity:0; translateY(8px)}
  slideIn: 'slideIn 0.3s ease both',    // copilot panel: from {opacity:0; translateX(24px)}
  popIn: 'popIn 0.25s ease both',       // modals/toast: from {opacity:0; translateY(10px) scale(0.985)}
  typingDot: 'dotPulse 1.1s infinite',  // 0/80/100% opacity .25 → 40% opacity 1; stagger 0.18s
};
