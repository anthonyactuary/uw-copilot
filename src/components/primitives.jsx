// Shared primitives — the small vocabulary the whole app is built from.
// Pixel reference: "Health Consultants Platform.dc.html"

import React from 'react';
import { color, font, radius, shadow } from '../tokens';

/** Primary / secondary / dark / ai button. Sizes: md (default), sm. */
export function Button({ variant = 'secondary', size = 'md', children, style, ...props }) {
  const base = {
    border: 'none', cursor: 'pointer', fontWeight: 600, fontFamily: font.body,
    borderRadius: size === 'sm' ? radius.controlSm : radius.control,
    padding: size === 'sm' ? '8px 14px' : '10px 18px',
    fontSize: size === 'sm' ? 12.5 : 13.5,
  };
  const variants = {
    primary: { background: color.brand, color: '#fff' },                                  // hover: brandHover
    dark: { background: color.ink, color: '#fff' },                                       // hover: inkHover
    secondary: { background: '#fff', color: color.ink, border: `1px solid #D9D6CF` },     // hover: fillHover
    ghost: { background: '#fff', color: color.sub, border: `1px solid #D9D6CF` },
    ai: { background: color.aiTint, color: color.ai, border: `1px solid ${color.aiBorder}` }, // hover: aiTintHover
    link: { background: 'none', padding: 0, color: color.brand, fontSize: 13 },           // hover: underline
  };
  return <button style={{ ...base, ...variants[variant], ...style }} {...props}>{children}</button>;
}

export function Card({ children, style, ...props }) {
  return (
    <div style={{ background: color.surface, border: `1px solid ${color.line}`, borderRadius: radius.card, ...style }} {...props}>
      {children}
    </div>
  );
}

/** Status pill — tone: good | warn | bad | neutral */
export function StatusPill({ tone = 'neutral', children }) {
  const tones = {
    good: { color: color.good, background: color.goodTint },
    warn: { color: color.warn, background: color.warnTint },
    bad: { color: color.brand, background: color.brandTint },
    neutral: { color: color.sub, background: color.fill },
  };
  return (
    <div style={{ display: 'inline-block', fontSize: 11.5, fontWeight: 600, borderRadius: radius.pill, padding: '3px 11px', whiteSpace: 'nowrap', ...tones[tone] }}>
      {children}
    </div>
  );
}

/** Small square tag, e.g. model type ("Underwriting") */
export function Tag({ children, tone }) {
  const style = tone === 'bad' ? { color: color.brand, background: color.brandTint }
    : tone === 'warn' ? { color: color.warn, background: color.warnTint }
    : { color: color.sub, background: color.fill };
  return <div style={{ display: 'inline-block', fontSize: 11, fontWeight: 600, borderRadius: radius.chip, padding: '2px 7px', ...style }}>{children}</div>;
}

/** Initials avatar. size 24 (tables) / 28 (topbar) / 32 (sidebar user) */
export function Avatar({ initials, bg, size = 24, stacked = false, title }) {
  return (
    <div title={title} style={{
      width: size, height: size, borderRadius: radius.pill, background: bg, color: '#fff',
      display: 'grid', placeItems: 'center', fontSize: size <= 24 ? 9.5 : 11, fontWeight: 600,
      border: stacked ? '2px solid #fff' : 'none', marginLeft: stacked ? -5 : 0,
    }}>{initials}</div>
  );
}

/** Carrier monogram chip (UHC / CIG / AET / CVS / UMR / ESI) — intentionally neutral, no carrier branding */
export function CarrierMono({ children, size = 'sm' }) {
  return (
    <div style={{
      fontFamily: font.mono, fontWeight: 600, color: color.sub, background: color.rowHover,
      border: '1px solid #E2DFD8', borderRadius: radius.chip,
      fontSize: size === 'sm' ? 9.5 : 11, padding: size === 'sm' ? '2px 5px' : '5px 8px',
    }}>{children}</div>
  );
}

/** Uppercase section label ("FLAGGED OVERNIGHT", "WAITING ON YOU") */
export function SectionLabel({ children, style }) {
  return (
    <div style={{ fontSize: 11.5, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: color.ghost, ...style }}>
      {children}
    </div>
  );
}

/** Violet ✦ marker — prefix for ALL AI-generated content. Never use for human content. */
export function AiMark() {
  return <span style={{ color: color.ai, fontWeight: 600 }}>✦ </span>;
}

/** Bottom-center toast. Auto-dismiss after 4.2s (handled by useToast in App.jsx). */
export function Toast({ text }) {
  if (!text) return null;
  return (
    <div style={{
      position: 'fixed', bottom: 26, left: '50%', transform: 'translateX(-50%)', zIndex: 100,
      background: color.ink, color: color.bg, borderRadius: 11, padding: '13px 20px',
      fontSize: 13.5, fontWeight: 500, boxShadow: shadow.toast, display: 'flex', alignItems: 'center', gap: 10,
    }}>
      <span style={{ color: '#6FCF97' }}>✓</span> {text}
    </div>
  );
}

/** Modal scaffold: dimmed backdrop (rgba(24,27,30,0.4)), centered card, click-outside closes. */
export function Modal({ width = 480, onClose, children }) {
  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, background: 'rgba(24,27,30,0.4)', zIndex: 80, display: 'grid', placeItems: 'center' }}>
      <div onClick={(e) => e.stopPropagation()} style={{ width, background: '#fff', borderRadius: radius.modal, padding: '26px 28px', boxShadow: shadow.modal }}>
        {children}
      </div>
    </div>
  );
}
