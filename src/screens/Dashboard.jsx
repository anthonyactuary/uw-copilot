// Dashboard ("Home") — greeting, overnight AI flags (2×2), approvals waiting on you,
// and the client book table. Max-width 1060, centered.

import React from 'react';
import { color, font } from '../tokens';
import { CLIENTS, QUEUE, ALERTS, PEOPLE } from '../mockData';
import { Card, Button, SectionLabel, Tag, Avatar, CarrierMono, AiMark } from '../components/primitives';

// Per-client model status line in the book table (derived from approval state)
function modelStatus(clientId, approvals) {
  switch (clientId) {
    case 'cascade': return approvals.cascadeUW === 'awaiting' ? { t: '9/1 UW awaiting you', c: color.warn }
      : approvals.cascadeUW === 'approved' ? { t: '9/1 UW approved · with FM', c: color.good }
      : { t: '9/1 UW — changes requested', c: color.brand };
    case 'harbor': return approvals.harborIBNP === 'awaiting' ? { t: 'Q2 IBNP awaiting you', c: color.warn }
      : approvals.harborIBNP === 'approved' ? { t: 'Q2 IBNP approved', c: color.good }
      : { t: 'Q2 IBNP — changes requested', c: color.brand };
    case 'orion': return approvals.orionMonthly === 'awaiting' ? { t: 'May report awaiting you', c: color.warn }
      : approvals.orionMonthly === 'approved' ? { t: 'May report delivered', c: color.good }
      : { t: 'May report — changes requested', c: color.brand };
    case 'brightline': return { t: 'UW refresh blocked · HCC', c: color.sub };
    case 'veridian': return { t: 'Feed late · May pending', c: color.brand };
    default: return { t: 'All current', c: color.good };
  }
}

const bookGrid = { display: 'grid', gridTemplateColumns: '2.1fr 0.9fr 0.8fr 0.9fr 1.6fr 0.9fr 0.7fr', gap: 12 };

export default function Dashboard({ nav, workflow }) {
  const { openClient, goQueue, setScreen } = nav;
  const { approvals, approve } = workflow;
  const waiting = QUEUE.filter((q) => approvals[q.id] === 'awaiting');

  const navigate = (target) => {
    if (target.screen === 'client') openClient(target.clientId);
    else if (target.screen === 'queue') goQueue(target.expand);
    else setScreen(target.screen);
  };

  return (
    <div style={{ maxWidth: 1060, margin: '0 auto', padding: '36px 32px 64px' }}>
      <div style={{ fontFamily: font.display, fontWeight: 600, fontSize: 30, letterSpacing: '-0.025em' }}>Good morning, Dana.</div>
      <div style={{ marginTop: 6, color: color.sub, fontSize: 14 }}>
        Friday, June 12, 2026 · Copilot rolled your book forward overnight —{' '}
        <b style={{ color: color.ink }}>{waiting.length} approvals</b> and <b style={{ color: color.ink }}>4 flags</b> need you.
      </div>

      {/* Overnight AI flags */}
      <SectionLabel style={{ marginTop: 32 }}>Flagged overnight</SectionLabel>
      <div style={{ marginTop: 12, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        {ALERTS.map((al) => (
          <Card key={al.tag} style={{ padding: '18px 18px 16px', display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Tag tone={al.severity === 'high' ? 'bad' : 'warn'}>{al.tag}</Tag>
              <div style={{ fontSize: 12.5, color: color.faint }}>{al.client}</div>
            </div>
            <div style={{ fontSize: 13.5, color: color.body, lineHeight: 1.55, textWrap: 'pretty', flex: 1 }}>
              <AiMark />{al.text}
            </div>
            <div><Button variant="link" onClick={() => navigate(al.target)}>{al.action} →</Button></div>
          </Card>
        ))}
      </div>

      {/* Approvals waiting on you */}
      <div style={{ marginTop: 36, display: 'flex', alignItems: 'baseline', gap: 10 }}>
        <SectionLabel>Waiting on you</SectionLabel>
        <div style={{ fontSize: 12, color: color.faint }}>approve, tweak, or send back</div>
      </div>
      <div style={{ marginTop: 12, display: 'flex', flexDirection: 'column', gap: 10 }}>
        {waiting.map((w) => (
          <Card key={w.id} style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 18 }}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ fontSize: 14.5, fontWeight: 600 }}>{w.title}</div>
                <Tag>{w.type}</Tag>
              </div>
              <div style={{ marginTop: 3, fontSize: 13, color: color.sub }}>
                {w.client} · <span style={{ color: color.ai }}>✦ {w.oneliner}</span>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <Button variant="secondary" size="sm" onClick={() => goQueue(w.id)}>Review</Button>
              <Button variant="dark" size="sm" onClick={() => approve(w.id)}>Approve</Button>
            </div>
          </Card>
        ))}
        {waiting.length === 0 && (
          <div style={{ background: color.goodTint, border: '1px solid #CBE3D6', borderRadius: 13, padding: '18px 20px', fontSize: 13.5, color: '#1E5C41' }}>
            All caught up — every model in your book is approved and with the FM for release.
          </div>
        )}
      </div>

      {/* Client book */}
      <SectionLabel style={{ marginTop: 36 }}>Client book</SectionLabel>
      <Card style={{ marginTop: 12, overflow: 'hidden' }}>
        <div style={{ ...bookGrid, padding: '11px 20px', borderBottom: `1px solid ${color.lineSoft}`, fontSize: 11, fontWeight: 600, letterSpacing: '0.07em', textTransform: 'uppercase', color: color.ghost }}>
          <div>Client</div><div>Carriers</div><div style={{ textAlign: 'right' }}>Employees</div><div style={{ textAlign: 'right' }}>Paid PMPM</div><div>Models</div><div>Renewal</div><div>Team</div>
        </div>
        {CLIENTS.map((c) => {
          const ml = modelStatus(c.id, approvals);
          return (
            <div key={c.id} onClick={() => openClient(c.id)}
              style={{ ...bookGrid, padding: '13px 20px', borderBottom: '1px solid #F2F0EA', cursor: 'pointer', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: 13.5, fontWeight: 600 }}>{c.name}</div>
                {c.alert && <div style={{ fontSize: 11.5, color: color.warn, marginTop: 1 }}>▲ {c.alert}</div>}
              </div>
              <div style={{ display: 'flex', gap: 4 }}>{c.carriers.map((m) => <CarrierMono key={m}>{m}</CarrierMono>)}</div>
              <div style={{ textAlign: 'right', fontFamily: font.mono, fontSize: 12.5 }}>{c.ee.toLocaleString()}</div>
              <div style={{ textAlign: 'right', fontFamily: font.mono, fontSize: 12.5 }}>${c.pmpm}</div>
              <div style={{ fontSize: 12.5, color: ml.c, fontWeight: 500 }}>{ml.t}</div>
              <div style={{ fontSize: 12.5, color: color.sub }}>{c.renewal}</div>
              <div style={{ display: 'flex' }}>
                {c.team.map((t) => <Avatar key={t} initials={t} bg={PEOPLE[t].bg} stacked title={PEOPLE[t].name} />)}
              </div>
            </div>
          );
        })}
      </Card>
    </div>
  );
}
