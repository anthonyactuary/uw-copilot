// Review queue — expandable model cards: AI summary block, assumption diffs,
// sign-off chain, and action row (Approve / Tweak assumptions / Request changes).
// Reading-width layout: max 880px. Includes the Tweak Assumptions modal.

import React, { useState } from 'react';
import { color, font } from '../tokens';
import { QUEUE } from '../mockData';
import { Card, Button, StatusPill, Tag, Modal } from '../components/primitives';

const STATUS = {
  awaiting: { label: 'Awaiting your approval', tone: 'warn' },
  approved: { label: 'Approved · with FM for release', tone: 'good' },
  changes: { label: 'Changes requested', tone: 'bad' },
  blocked: { label: 'Blocked · waiting on carrier', tone: 'neutral' },
};

// Sign-off chain step states: done (green ✓) → now (crimson outline) → next (gray)
function ChainStep({ step, index, status, isLast }) {
  const mode = status === 'awaiting' ? (index < 2 ? 'done' : index === 2 ? 'now' : 'next')
    : status === 'approved' ? (index <= 2 ? 'done' : 'now')
    : status === 'blocked' ? (index === 0 ? 'now' : 'next')
    : (index < 2 ? 'done' : 'next');
  const c = mode === 'done' ? { bg: color.good, fg: '#fff', border: color.good }
    : mode === 'now' ? { bg: '#fff', fg: color.brand, border: color.brand }
    : { bg: '#F4F2EE', fg: color.ghost, border: '#E2DFD8' };
  return (
    <div style={{ display: 'flex', gap: 11 }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{ width: 18, height: 18, borderRadius: 99, display: 'grid', placeItems: 'center', fontSize: 10, fontWeight: 700, background: c.bg, color: c.fg, border: `1.5px solid ${c.border}` }}>
          {mode === 'done' ? '✓' : index + 1}
        </div>
        {!isLast && <div style={{ width: 1.5, flex: 1, minHeight: 14, background: color.line }} />}
      </div>
      <div style={{ paddingBottom: 12 }}>
        <div style={{ fontSize: 13, fontWeight: mode === 'now' ? 600 : 500, color: mode === 'next' ? color.faint : color.ink }}>{step.who}</div>
        <div style={{ fontSize: 11.5, color: color.ghost }}>{index === 2 && status === 'approved' ? 'approved just now' : step.when}</div>
      </div>
    </div>
  );
}

export default function ReviewQueue({ expandedId, setExpandedId, workflow }) {
  const { approvals, approve, sendBack, showToast } = workflow;
  const [tweakOpen, setTweakOpen] = useState(false);
  const [med, setMed] = useState(7.1);
  const [rx, setRx] = useState(9.2);
  // Sensitivity approximation used by the prototype; production recomputes the full model
  const action = 5.4 + (med - 7.1) * 0.85 + (rx - 9.2) * 0.3;

  return (
    <div style={{ maxWidth: 880, margin: '0 auto', padding: '32px 32px 64px' }}>
      <div style={{ fontFamily: font.display, fontWeight: 600, fontSize: 24, letterSpacing: '-0.02em' }}>Review queue</div>
      <div style={{ marginTop: 5, color: color.sub, fontSize: 13.5 }}>
        Copilot drafts and rolls models forward; nothing reaches a client without your sign-off.
      </div>

      <div style={{ marginTop: 24, display: 'flex', flexDirection: 'column', gap: 12 }}>
        {QUEUE.map((q) => {
          const status = approvals[q.id];
          const open = expandedId === q.id;
          return (
            <Card key={q.id} style={{ borderRadius: 14, overflow: 'hidden' }}>
              {/* Collapsed header row */}
              <div onClick={() => setExpandedId(open ? null : q.id)}
                style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '16px 20px', cursor: 'pointer' }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ fontSize: 14.5, fontWeight: 600 }}>{q.title}</div>
                    <Tag>{q.type}</Tag>
                  </div>
                  <div style={{ marginTop: 2, fontSize: 12.5, color: color.faint }}>{q.client}</div>
                </div>
                <StatusPill tone={STATUS[status].tone}>{STATUS[status].label}</StatusPill>
                <div style={{ color: color.ghost, fontSize: 12, transform: `rotate(${open ? 180 : 0}deg)` }}>▾</div>
              </div>

              {open && (
                <div style={{ borderTop: `1px solid ${color.lineSoft}`, padding: '18px 20px 20px' }}>
                  {/* AI summary — always in the violet panel with ✦ */}
                  <div style={{ display: 'flex', gap: 10, padding: '13px 15px', background: color.aiPanel, border: `1px solid ${color.aiPanelBorder}`, borderRadius: 10 }}>
                    <div style={{ color: color.ai, fontWeight: 600 }}>✦</div>
                    <div style={{ fontSize: 13, color: '#3B4046', lineHeight: 1.6, textWrap: 'pretty' }}>{q.summary}</div>
                  </div>

                  <div style={{ marginTop: 16, display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 18, alignItems: 'start' }}>
                    {/* What changed (from → to diffs) */}
                    <div>
                      <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: color.ghost }}>What changed</div>
                      <div style={{ marginTop: 9 }}>
                        {q.diffs.map((d) => (
                          <div key={d.label} style={{ display: 'flex', alignItems: 'baseline', gap: 10, padding: '8px 0', borderBottom: '1px solid #F2F0EA' }}>
                            <div style={{ fontSize: 13, fontWeight: 500, flex: 1 }}>{d.label}</div>
                            <div style={{ fontFamily: font.mono, fontSize: 12.5, color: color.ghost }}>{d.from}</div>
                            <div style={{ color: '#C8C4BB', fontSize: 11 }}>→</div>
                            <div style={{ fontFamily: font.mono, fontSize: 12.5, fontWeight: 600 }}>{d.to}</div>
                            <div style={{ fontSize: 11.5, color: color.faint, width: 150 }}>{d.note}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                    {/* Sign-off chain */}
                    <div>
                      <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: color.ghost }}>Sign-off chain</div>
                      <div style={{ marginTop: 9 }}>
                        {q.chain.map((s, i) => (
                          <ChainStep key={i} step={s} index={i} status={status} isLast={i === q.chain.length - 1} />
                        ))}
                      </div>
                    </div>
                  </div>

                  {status === 'awaiting' && (
                    <div style={{ marginTop: 14, display: 'flex', gap: 9, borderTop: `1px solid ${color.lineSoft}`, paddingTop: 16 }}>
                      <Button variant="dark" onClick={() => approve(q.id)}>Approve</Button>
                      {q.tweakable && <Button variant="secondary" onClick={() => setTweakOpen(true)}>Tweak assumptions</Button>}
                      <Button variant="ghost" onClick={() => sendBack(q.id)}>Request changes</Button>
                    </div>
                  )}
                </div>
              )}
            </Card>
          );
        })}
      </div>

      {/* Tweak assumptions modal (cascade UW only in the prototype) */}
      {tweakOpen && (
        <Modal width={480} onClose={() => setTweakOpen(false)}>
          <div style={{ fontFamily: font.display, fontWeight: 600, fontSize: 18, letterSpacing: '-0.01em' }}>Tweak assumptions</div>
          <div style={{ marginTop: 4, fontSize: 13, color: color.sub }}>Cascade County Schools · 9/1 Renewal Underwriting</div>

          <div style={{ marginTop: 24, display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'baseline' }}>
                <div style={{ fontSize: 13, fontWeight: 600, flex: 1 }}>Medical trend</div>
                <div style={{ fontFamily: font.mono, fontSize: 14, fontWeight: 600 }}>{med.toFixed(1)}%</div>
              </div>
              <input type="range" min="5" max="10" step="0.1" value={med} onChange={(e) => setMed(+e.target.value)} style={{ width: '100%', marginTop: 8, accentColor: color.brand }} />
              <div style={{ fontSize: 11.5, color: color.ghost }}>Copilot fit: 7.1% · carrier book: 7.8%</div>
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'baseline' }}>
                <div style={{ fontSize: 13, fontWeight: 600, flex: 1 }}>Rx trend</div>
                <div style={{ fontFamily: font.mono, fontSize: 14, fontWeight: 600 }}>{rx.toFixed(1)}%</div>
              </div>
              <input type="range" min="6" max="13" step="0.1" value={rx} onChange={(e) => setRx(+e.target.value)} style={{ width: '100%', marginTop: 8, accentColor: color.brand }} />
              <div style={{ fontSize: 11.5, color: color.ghost }}>Copilot fit: 9.2% under new ESI terms</div>
            </div>
          </div>

          <div style={{ marginTop: 22, background: color.rowHover, border: `1px solid ${color.lineSoft}`, borderRadius: 11, padding: '14px 16px', display: 'flex', alignItems: 'center' }}>
            <div style={{ fontSize: 13, color: color.sub, flex: 1 }}>Recommended renewal action</div>
            <div style={{ fontFamily: font.mono, fontSize: 20, fontWeight: 600 }}>{action >= 0 ? '+' : ''}{action.toFixed(1)}%</div>
          </div>

          <div style={{ marginTop: 20, display: 'flex', gap: 9, justifyContent: 'flex-end' }}>
            <Button variant="ghost" onClick={() => setTweakOpen(false)}>Cancel</Button>
            <Button variant="dark" onClick={() => {
              approve('cascadeUW');
              setTweakOpen(false);
              showToast(`Assumptions updated (${action >= 0 ? '+' : ''}${action.toFixed(1)}% action) and approved — routed to Priya Shah for release.`);
            }}>Apply &amp; approve</Button>
          </div>
        </Modal>
      )}
    </div>
  );
}
