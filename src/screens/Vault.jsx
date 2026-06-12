// Deliverables vault — immutable archive of files exactly as released to clients.
// Each row: file (with XLS/PDF chip), type tag, delivered-by, date, version, Open.

import React from 'react';
import { color, font } from '../tokens';
import { VAULT } from '../mockData';
import { Card, Button, Tag } from '../components/primitives';

const cols = '2.6fr 1fr 1fr 0.9fr 0.7fr 0.8fr';

export default function Vault({ showToast }) {
  return (
    <div style={{ maxWidth: 1060, margin: '0 auto', padding: '32px 32px 64px' }}>
      <div style={{ fontFamily: font.display, fontWeight: 600, fontSize: 24, letterSpacing: '-0.02em' }}>Deliverables vault</div>
      <div style={{ marginTop: 5, color: color.sub, fontSize: 13.5 }}>
        Every released deliverable is archived exactly as it was sent to the client — checksum-stamped, with the full sign-off trail.
      </div>

      <Card style={{ marginTop: 24, overflow: 'hidden' }}>
        <div style={{ display: 'grid', gridTemplateColumns: cols, gap: 12, padding: '11px 20px', borderBottom: `1px solid ${color.lineSoft}`, fontSize: 11, fontWeight: 600, letterSpacing: '0.07em', textTransform: 'uppercase', color: color.ghost }}>
          <div>Deliverable</div><div>Type</div><div>Delivered by</div><div>Date</div><div>Version</div><div />
        </div>
        {VAULT.map((v) => (
          <div key={v.file} style={{ display: 'grid', gridTemplateColumns: cols, gap: 12, padding: '14px 20px', borderBottom: '1px solid #F2F0EA', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 11, minWidth: 0 }}>
              <div style={{ width: 32, height: 32, borderRadius: 8, background: color.fill, display: 'grid', placeItems: 'center', fontSize: 9, fontWeight: 700, color: color.sub, flexShrink: 0 }}>{v.ext}</div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 13.5, fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{v.file}</div>
                <div style={{ fontSize: 11.5, color: color.faint }}>{v.client} · archived as delivered</div>
              </div>
            </div>
            <div><Tag>{v.tag}</Tag></div>
            <div style={{ fontSize: 12.5, color: color.sub }}>{v.by}</div>
            <div style={{ fontSize: 12.5, color: color.sub }}>{v.date}</div>
            <div style={{ fontFamily: font.mono, fontSize: 11.5, color: color.good }}>{v.ver}</div>
            <div style={{ textAlign: 'right' }}>
              <Button variant="secondary" size="sm" style={{ padding: '6px 12px', fontSize: 12 }}
                onClick={() => showToast(`Opening the archived copy — exactly the file released on ${v.date}.`)}>Open</Button>
            </div>
          </div>
        ))}
      </Card>
    </div>
  );
}
