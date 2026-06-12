// Copilot side panel — 392px right rail. Chat bubbles (user: ink/right · ai: violet-tint/left),
// typing indicator (3 pulsing dots), suggested chips, input. ⤢ expands to the workspace.

import React from 'react';
import { color, font } from '../tokens';
import useCopilot from './useCopilot';

export function ChatBubble({ msg, onOpenArtifact }) {
  const user = msg.role === 'user';
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: user ? 'flex-end' : 'flex-start' }}>
      <div style={{
        maxWidth: '86%', padding: '11px 14px', borderRadius: 13, fontSize: 13, lineHeight: 1.6, textWrap: 'pretty',
        background: user ? color.ink : color.aiPanel,
        color: user ? color.bg : color.body,
        border: `1px solid ${user ? color.ink : color.aiPanelBorder}`,
      }}>
        {msg.text}
        {msg.artifact && (
          <div onClick={onOpenArtifact} style={{ marginTop: 10, border: `1px solid ${color.aiBorder}`, background: '#fff', borderRadius: 9, padding: '10px 12px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 28, height: 28, borderRadius: 7, background: color.aiTint, color: color.ai, display: 'grid', placeItems: 'center', fontSize: 9, fontWeight: 700 }}>XLS</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 12.5, fontWeight: 600, color: color.ink }}>Rx trend sensitivity — 9/1 renewal</div>
              <div style={{ fontSize: 11, color: color.faint }}>Open in workspace →</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function TypingDots() {
  // dots pulse via `dotPulse` keyframes (opacity .25 → 1), staggered 0 / 0.18s / 0.36s
  return (
    <div style={{ display: 'flex', gap: 4, padding: '12px 14px', background: color.aiPanel, border: `1px solid ${color.aiPanelBorder}`, borderRadius: 13, width: 'fit-content' }}>
      {[0, 1, 2].map((i) => (
        <div key={i} style={{ width: 6, height: 6, borderRadius: 99, background: color.ai, animation: `dotPulse 1.1s ${i * 0.18}s infinite` }} />
      ))}
    </div>
  );
}

export function ChipsRow({ chips, onAsk }) {
  return (
    <div style={{ padding: '0 18px 10px', display: 'flex', flexWrap: 'wrap', gap: 7 }}>
      {chips.map((c) => (
        <button key={c.key} onClick={() => onAsk(c.key)}
          style={{ background: color.rowHover, border: '1px solid #E2DFD8', color: '#454B4E', borderRadius: 99, padding: '6px 12px', fontSize: 12, fontWeight: 500, cursor: 'pointer', fontFamily: font.body }}>
          {c.q}
        </button>
      ))}
    </div>
  );
}

export function ChatInput({ onSubmit, placeholder }) {
  return (
    <div style={{ padding: '0 18px 18px' }}>
      <input placeholder={placeholder}
        onKeyDown={(e) => { if (e.key === 'Enter' && e.target.value.trim()) { onSubmit(e.target.value.trim()); e.target.value = ''; } }}
        style={{ width: '100%', padding: '12px 14px', border: '1px solid #D9D6CF', borderRadius: 11, fontSize: 13, background: color.rowHover, color: color.ink, fontFamily: font.body }} />
    </div>
  );
}

const iconBtn = { background: 'none', border: '1px solid #E2DFD8', borderRadius: 7, width: 28, height: 28, cursor: 'pointer', color: color.sub, fontSize: 12 };

export default function CopilotPanel({ contextLabel, onClose, onExpand }) {
  const { messages, typing, ask, askFreeform, chips } = useCopilot();
  return (
    <div style={{ width: 392, flexShrink: 0, borderLeft: `1px solid ${color.line}`, background: '#fff', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <div style={{ height: 60, flexShrink: 0, borderBottom: `1px solid ${color.lineSoft}`, display: 'flex', alignItems: 'center', gap: 10, padding: '0 18px' }}>
        <div style={{ width: 26, height: 26, borderRadius: 8, background: color.aiTint, color: color.ai, display: 'grid', placeItems: 'center', fontSize: 13 }}>✦</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13.5, fontWeight: 600 }}>Copilot</div>
          <div style={{ fontSize: 11, color: color.faint }}>{contextLabel}</div>
        </div>
        <button onClick={onExpand} title="Open workspace" style={iconBtn}>⤢</button>
        <button onClick={onClose} title="Close" style={iconBtn}>✕</button>
      </div>

      {/* Conversation */}
      <div style={{ flex: 1, overflow: 'auto', padding: 18, display: 'flex', flexDirection: 'column', gap: 12 }}>
        {messages.map((m, i) => <ChatBubble key={i} msg={m} onOpenArtifact={onExpand} />)}
        {typing && <TypingDots />}
      </div>

      <ChipsRow chips={chips} onAsk={ask} />
      <ChatInput onSubmit={askFreeform} placeholder="Ask about this client, or have me model a scenario…" />
    </div>
  );
}
