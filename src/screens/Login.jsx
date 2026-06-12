// Login — split layout: dark brand panel (55%) with stat strip, light sign-in form (45%).

import React from 'react';
import { color, font } from '../tokens';
import { Button } from '../components/primitives';

const inputStyle = {
  width: '100%', padding: '11px 13px', border: '1px solid #D9D6CF', borderRadius: 9,
  fontSize: 14, background: '#fff', color: color.ink, fontFamily: font.body,
};

function Stat({ value, label }) {
  return (
    <div>
      <div style={{ fontFamily: font.mono, fontSize: 22, fontWeight: 600 }}>{value}</div>
      <div style={{ fontSize: 12.5, color: '#8E938F', marginTop: 2 }}>{label}</div>
    </div>
  );
}

export default function Login({ onSignIn }) {
  return (
    <div style={{ height: '100vh', display: 'grid', gridTemplateColumns: '1.1fr 1fr', fontFamily: font.body }}>
      {/* Brand panel */}
      <div style={{ background: color.ink, color: color.bg, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '56px 64px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 34, height: 34, background: color.brand, borderRadius: 8, display: 'grid', placeItems: 'center', fontFamily: font.display, fontWeight: 700, fontSize: 15, color: '#fff' }}>HC</div>
          <div style={{ fontFamily: font.display, fontWeight: 600, fontSize: 16, letterSpacing: '-0.01em' }}>Health Consultants</div>
        </div>
        <div style={{ maxWidth: 520 }}>
          <div style={{ fontFamily: font.display, fontWeight: 600, fontSize: 44, lineHeight: 1.12, letterSpacing: '-0.025em', textWrap: 'pretty' }}>
            Your book, already read.
          </div>
          <div style={{ marginTop: 20, fontSize: 16, color: '#B9BDB9', lineHeight: 1.6, textWrap: 'pretty' }}>
            Overnight, Copilot ingested carrier data, rolled your models forward, and flagged what actually needs you. Sign in to review and approve.
          </div>
          <div style={{ marginTop: 36, display: 'flex', gap: 28 }}>
            <Stat value="3" label="approvals waiting" />
            <div style={{ width: 1, background: '#33373A' }} />
            <Stat value="4" label="items flagged overnight" />
            <div style={{ width: 1, background: '#33373A' }} />
            <Stat value="17" label="files ingested by agents" />
          </div>
        </div>
        <div style={{ fontSize: 12, color: '#6E7470' }}>Medical &amp; Rx Underwriting Intelligence · Internal platform</div>
      </div>

      {/* Sign-in form */}
      <div style={{ display: 'grid', placeItems: 'center', padding: 40 }}>
        <div style={{ width: 380 }}>
          <div style={{ fontFamily: font.display, fontWeight: 600, fontSize: 24, letterSpacing: '-0.02em' }}>Sign in</div>
          <div style={{ color: color.sub, marginTop: 6, fontSize: 13.5 }}>Use your Health Consultants account.</div>
          <div style={{ marginTop: 28, display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div>
              <div style={{ fontSize: 12.5, fontWeight: 600, color: '#454B4E', marginBottom: 6 }}>Email</div>
              <input type="email" defaultValue="dana.kim@healthconsultants.com" style={inputStyle} />
            </div>
            <div>
              <div style={{ fontSize: 12.5, fontWeight: 600, color: '#454B4E', marginBottom: 6 }}>Password</div>
              <input type="password" defaultValue="••••••••••" style={inputStyle} />
            </div>
            <Button variant="primary" style={{ marginTop: 6, padding: 12, fontSize: 14 }} onClick={onSignIn}>Sign in</Button>
            <Button variant="secondary" style={{ padding: 11 }}>Continue with company SSO</Button>
          </div>
          <div style={{ marginTop: 24, fontSize: 12, color: color.faint }}>Protected health information. Access is logged.</div>
        </div>
      </div>
    </div>
  );
}
