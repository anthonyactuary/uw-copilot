// Copilot workspace — full-screen overlay: chat rail (400px) + generated-spreadsheet canvas.
// Opens with the latest working analysis loaded (never an empty state).
// "Save analysis" persists it to the saved list (and confirms via toast).

import React, { useState } from 'react';
import { color, font } from '../tokens';
import { ARTIFACT_ROWS } from '../mockData';
import { Card, Button } from '../components/primitives';
import useCopilot, { ChatBubble, TypingDots, ChipsRow, ChatInput } from './CopilotPanel';

const INITIAL_SAVED = [
  { title: 'High-cost claimant impact — Brightline Manufacturing', meta: 'Jun 3, 2026 · Dana Kim with Copilot' },
  { title: 'COBRA continuation scenario — Harbor Regional Health', meta: 'May 21, 2026 · Priya Shah with Copilot' },
];

export default function CopilotWorkspace({ contextLabel, onCollapse, showToast }) {
  const { messages, typing, ask, askFreeform, chips } = useCopilot();
  const [saved, setSaved] = useState(INITIAL_SAVED);
  const [isSaved, setIsSaved] = useState(false);

  const saveAnalysis = () => {
    if (isSaved) return;
    setSaved((s) => [{ title: 'Rx trend sensitivity — Cascade County Schools', meta: 'Jun 12, 2026 · Dana Kim with Copilot' }, ...s]);
    setIsSaved(true);
    showToast('Analysis saved — you can reference it any time from the workspace or the client page.');
  };

  const gridCols = '1.6fr 1fr 1fr 0.9fr';
  const cell = (extra) => ({ padding: '11px 18px', textAlign: 'right', borderLeft: '1px solid #F2F0EA', fontFamily: font.mono, fontSize: 12.5, ...extra });

  return (
    <div style={{ position: 'fixed', inset: 0, background: color.bg, zIndex: 60, display: 'flex', flexDirection: 'column', fontFamily: font.body }}>
      {/* Header */}
      <div style={{ height: 60, flexShrink: 0, borderBottom: `1px solid ${color.line}`, display: 'flex', alignItems: 'center', gap: 12, padding: '0 22px', background: '#fff' }}>
        <div style={{ width: 26, height: 26, borderRadius: 8, background: color.aiTint, color: color.ai, display: 'grid', placeItems: 'center', fontSize: 13 }}>✦</div>
        <div style={{ fontFamily: font.display, fontWeight: 600, fontSize: 15.5, flex: 1 }}>Copilot workspace · {contextLabel}</div>
        <Button variant="secondary" size="sm" onClick={onCollapse}>Back to panel</Button>
      </div>

      <div style={{ flex: 1, minHeight: 0, display: 'flex' }}>
        {/* Chat rail */}
        <div style={{ width: 400, flexShrink: 0, borderRight: `1px solid ${color.line}`, background: '#fff', display: 'flex', flexDirection: 'column' }}>
          <div style={{ flex: 1, overflow: 'auto', padding: 18, display: 'flex', flexDirection: 'column', gap: 12 }}>
            {messages.map((m, i) => <ChatBubble key={i} msg={m} />)}
            {typing && <TypingDots />}
          </div>
          <ChipsRow chips={chips} onAsk={ask} />
          <ChatInput onSubmit={askFreeform} placeholder="Ask a follow-up…" />
        </div>

        {/* Spreadsheet canvas */}
        <div style={{ flex: 1, minWidth: 0, overflow: 'auto', padding: '28px 32px' }}>
          <div style={{ maxWidth: 760 }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: font.display, fontWeight: 600, fontSize: 20, letterSpacing: '-0.02em' }}>Rx trend sensitivity — 9/1 renewal</div>
                <div style={{ marginTop: 4, fontSize: 13, color: color.sub }}>Cascade County Schools · built by Copilot, Jun 12 · scenario: Rx trend 10.5%</div>
              </div>
              <Button variant={isSaved ? 'secondary' : 'primary'} size="sm" onClick={saveAnalysis}
                style={isSaved ? { background: color.goodTint, color: color.good, border: 'none' } : {}}>
                {isSaved ? '✓ Saved' : 'Save analysis'}
              </Button>
            </div>

            {/* Scenario grid: Assumption | Current draft | Scenario (violet) | Δ */}
            <Card style={{ marginTop: 18, overflow: 'hidden' }}>
              <div style={{ display: 'grid', gridTemplateColumns: gridCols, borderBottom: `1px solid ${color.line}`, background: color.rowHover, fontSize: 11, fontWeight: 600, letterSpacing: '0.07em', textTransform: 'uppercase', color: color.ghost }}>
                <div style={{ padding: '10px 18px' }}>Assumption</div>
                <div style={{ padding: '10px 18px', textAlign: 'right', borderLeft: '1px solid #F2F0EA' }}>Current draft</div>
                <div style={{ padding: '10px 18px', textAlign: 'right', borderLeft: '1px solid #F2F0EA', color: color.ai }}>Scenario</div>
                <div style={{ padding: '10px 18px', textAlign: 'right', borderLeft: '1px solid #F2F0EA' }}>Δ</div>
              </div>
              {ARTIFACT_ROWS.map((r) => (
                <div key={r.label} style={{ display: 'grid', gridTemplateColumns: gridCols, borderBottom: '1px solid #F2F0EA', background: r.strong ? color.rowHover : '#fff' }}>
                  <div style={{ padding: '11px 18px', fontSize: 13, fontWeight: r.strong ? 600 : 500 }}>{r.label}</div>
                  <div style={cell()}>{r.cur}</div>
                  <div style={cell({ fontWeight: 600, color: color.ai })}>{r.scn}</div>
                  <div style={cell({ color: r.d === '—' ? color.ghost : color.brand })}>{r.d}</div>
                </div>
              ))}
            </Card>

            <div style={{ marginTop: 10, fontSize: 12.5, color: color.faint, lineHeight: 1.6, textWrap: 'pretty' }}>
              <span style={{ color: color.ai, fontWeight: 600 }}>✦</span> Read: at 10.5% Rx trend the recommended action moves to{' '}
              <b style={{ fontFamily: font.mono, color: color.ink }}>+6.1%</b> — still under the carrier's +7.0% ask.
              The draft's 9.2% remains my best estimate given the new ESI contract terms.
            </div>

            {/* Saved analyses */}
            <div style={{ marginTop: 34 }}>
              <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: color.ghost }}>Saved analyses</div>
              <div style={{ marginTop: 10, display: 'flex', flexDirection: 'column', gap: 8 }}>
                {saved.map((sa) => (
                  <Card key={sa.title} style={{ display: 'flex', alignItems: 'center', gap: 12, borderRadius: 11, padding: '12px 16px', cursor: 'pointer' }}>
                    <div style={{ width: 30, height: 30, borderRadius: 7, background: color.aiTint, color: color.ai, display: 'grid', placeItems: 'center', fontSize: 9, fontWeight: 700 }}>XLS</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 13, fontWeight: 600 }}>{sa.title}</div>
                      <div style={{ fontSize: 11.5, color: color.faint }}>{sa.meta}</div>
                    </div>
                    <div style={{ color: color.ghost, fontSize: 12 }}>→</div>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
