// Left rail: wordmark, primary nav (with queue badge), "Your book" client list, user card.
// Width 236px, transparent on the paper background, 1px right border.

import React from 'react';
import { color, font } from '../tokens';
import { CLIENTS, QUEUE, PEOPLE } from '../mockData';
import { Avatar } from './primitives';

const ICONS = {
  home: 'M3 11.2 12 3.5l9 7.7 M5.5 9.7V20h13V9.7',
  queue: 'M9 11.5l2.6 2.6L20 5.6 M20 12v6.5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-12a2 2 0 0 1 2-2h9',
  agents: 'M13 2.5 4 14.5h6.4L9.5 21.5l9-12h-6.4z',
  vault: 'M20.5 8.2V20h-17V8.2 M2.5 3.5h19v4.7h-19z M9.8 12.5h4.4',
};

function NavIcon({ d, active }) {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke={active ? color.ink : '#7A817C'}
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
  );
}

export default function Sidebar({ nav, approvals, clientId }) {
  const { screen, setScreen, openClient } = nav;
  const awaitingCount = QUEUE.filter((q) => approvals[q.id] === 'awaiting').length;

  const items = [
    { id: 'dashboard', label: 'Home', icon: ICONS.home },
    { id: 'queue', label: 'Review queue', icon: ICONS.queue, badge: awaitingCount || null },
    { id: 'agents', label: 'Data agents', icon: ICONS.agents },
    { id: 'vault', label: 'Deliverables vault', icon: ICONS.vault },
  ];

  return (
    <div style={{ width: 236, flexShrink: 0, borderRight: `1px solid ${color.line}`, display: 'flex', flexDirection: 'column', padding: '20px 12px 14px' }}>
      {/* Wordmark */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '0 10px' }}>
        <div style={{ width: 28, height: 28, background: color.brand, borderRadius: 7, display: 'grid', placeItems: 'center', fontFamily: font.display, fontWeight: 700, fontSize: 12.5, color: '#fff' }}>HC</div>
        <div style={{ fontFamily: font.display, fontWeight: 600, fontSize: 14.5, letterSpacing: '-0.01em' }}>Health Consultants</div>
      </div>

      {/* Primary nav */}
      <div style={{ marginTop: 26, display: 'flex', flexDirection: 'column', gap: 2 }}>
        {items.map((it) => {
          const active = screen === it.id || (it.id === 'dashboard' && screen === 'client');
          return (
            <div key={it.id} onClick={() => setScreen(it.id)}
              style={{ display: 'flex', alignItems: 'center', gap: 11, padding: '9px 10px', borderRadius: 9, cursor: 'pointer', background: active ? '#EDEAE3' : 'transparent' }}>
              <NavIcon d={it.icon} active={active} />
              <div style={{ fontSize: 13.5, fontWeight: active ? 600 : 500, color: active ? color.ink : '#454B4E', flex: 1 }}>{it.label}</div>
              {it.badge && (
                <div style={{ background: color.brand, color: '#fff', fontSize: 11, fontWeight: 600, borderRadius: 99, padding: '1px 7px', fontFamily: font.mono }}>{it.badge}</div>
              )}
            </div>
          );
        })}
      </div>

      {/* Your book — quick links with alert dots */}
      <div style={{ marginTop: 30, padding: '0 10px', fontSize: 11, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: color.ghost }}>Your book</div>
      <div style={{ marginTop: 8, display: 'flex', flexDirection: 'column', gap: 1, overflow: 'auto', flex: 1 }}>
        {CLIENTS.map((c) => {
          const active = screen === 'client' && clientId === c.id;
          return (
            <div key={c.id} onClick={() => openClient(c.id)}
              style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '7px 10px', borderRadius: 8, cursor: 'pointer', background: active ? '#EDEAE3' : 'transparent' }}>
              <div style={{ width: 6, height: 6, borderRadius: 99, background: c.alert ? color.warnDot : '#CBC7BE', flexShrink: 0 }} />
              <div style={{ fontSize: 13, color: active ? color.ink : color.sub, fontWeight: active ? 600 : 400, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{c.name}</div>
            </div>
          );
        })}
      </div>

      {/* Signed-in user */}
      <div style={{ borderTop: `1px solid ${color.line}`, padding: '12px 10px 0', display: 'flex', alignItems: 'center', gap: 10 }}>
        <Avatar initials="DK" bg={PEOPLE.DK.bg} size={32} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 13, fontWeight: 600 }}>Dana Kim</div>
          <div style={{ fontSize: 11.5, color: color.faint }}>Senior Actuary</div>
        </div>
        <div style={{ width: 8, height: 8, borderRadius: 99, background: color.good }} title="Online" />
      </div>
    </div>
  );
}
