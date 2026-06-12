// Client detail — header w/ presence + "Ask about this client", tab bar, and five tabs:
//   Overview · Monthly experience · IBNP · Underwriting · Contributions
// Deep-dive tab values are DERIVED from per-client SEEDS (see derivations below) so every
// client renders consistent, plausible actuarial content. Production replaces these with
// real model outputs. Pixel reference: client section of the prototype HTML.

import React from 'react';
import { color, font } from '../tokens';
import { CLIENTS, SEEDS } from '../mockData';
import { Card, Button, StatusPill, SectionLabel, AiMark } from '../components/primitives';

const fmt$ = (n) => '$' + n.toFixed(2);
const fmt0 = (n) => '$' + Math.round(n).toLocaleString();

const TABS = [
  ['overview', 'Overview'], ['exp', 'Monthly experience'], ['ibnp', 'IBNP'],
  ['uw', 'Underwriting'], ['contrib', 'Contributions'],
];

// ---------- shared derivations (mirror the prototype exactly) ----------

// 6-month experience generator (Dec 25 – May 26) from seeds.
// Cascade uses handcrafted rows in the prototype to tell the April-dip story —
// see the HTML reference; the generator below covers the generic shape.
export function genExperience(s) {
  const M = ['Dec 25', 'Jan 26', 'Feb 26', 'Mar 26', 'Apr 26', 'May 26'];
  const out = []; let ee = s.ee, med = s.medP, rx = s.rxP;
  for (let i = 0; i < 6; i++) {
    const w = Math.sin(i * 2.7) * 0.018;
    const mv = med * (1 + w), rv = rx * (1 - w * 0.5);
    out.push({ m: M[i], ee: Math.round(ee), med: mv, rx: rv, tot: mv + rv, lr: s.lr + Math.sin(i * 1.9) * 0.7 });
    ee *= 1.0005; med *= 1.006; rx *= 1.008;
  }
  return out;
}

// Underwriting rate development from seeds (PMPM).
export function rateDevelopment(s) {
  const trendF = Math.pow(1 + s.medT / 100, 14 / 12);   // trend to policy midpoint, 14 months
  const base = s.medP + s.rxP;                           // experience claims PMPM
  const trended = base * trendF;
  const manual = trended * 1.14;                         // book/manual rate
  const cred = s.cred / 100;
  const blend = trended * cred + manual * (1 - cred);    // credibility blend
  const retention = blend * 0.125;                       // retention & admin 12.5%
  const stoploss = base * 0.075;                         // specific stop-loss premium
  const reqPMPM = blend + retention + stoploss;
  const curPMPM = reqPMPM / (1 + s.action / 100);
  return { trendF, base, trended, manual, blend, retention, stoploss, reqPMPM, curPMPM };
}

// Contribution tiers (ratios + census mix) — 80/20-style employer-led split from seeds.split
const TIER_DEF = [['Employee only', 1.0, 0.58], ['Employee + spouse', 2.05, 0.14], ['Employee + child(ren)', 1.85, 0.12], ['Family', 3.10, 0.16]];
export function contributionTiers(s, reqPMPM) {
  const denom = TIER_DEF.reduce((a, t) => a + t[1] * t[2], 0);
  const baseRate = (reqPMPM * 2.18) / denom;             // 2.18 = avg members per employee
  return TIER_DEF.map(([tier, ratio, pct]) => {
    const rate = baseRate * ratio;
    const cur = rate / (1 + s.action / 100);
    return {
      tier, ee: Math.round(s.ee * pct),
      rate, er: rate * s.split,
      now: cur * (1 - s.split), prop: rate * (1 - s.split),
    };
  });
}

// IBNP lag triangle: cumulative paid ($000s) by incurred month × lag, vs assumed completion.
export function lagTriangle(s) {
  const dev = s.dev || [0.40, 0.71, 0.85, 0.92, 0.96, 0.985];
  const ult = (s.ee * 2.18 * (s.medP + s.rxP)) / 1000; // monthly ultimate, $000s
  const M = ['Dec 25', 'Jan 26', 'Feb 26', 'Mar 26', 'Apr 26', 'May 26'];
  const rows = M.map((m, i) => {
    const u = ult * (1 + Math.sin(i * 2.3) * 0.05);
    return {
      m, ult: u,
      cells: dev.map((d, j) => (i + j <= 5 ? { v: u * d, onDiagonal: i + j === 5 } : null)),
    };
  });
  return { rows, dev };
}

// ---------- small table helpers ----------

const th = { fontSize: 10.5, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', color: color.ghost };
const mono = { fontFamily: font.mono, fontSize: 12, textAlign: 'right' };

function GridRow({ cols, children, style }) {
  return <div style={{ display: 'grid', gridTemplateColumns: cols, gap: 8, ...style }}>{children}</div>;
}

// ---------- tabs ----------

function ExperienceTab({ s, clientId, workflow, nav }) {
  const exp = genExperience(s);
  return (
    <div style={{ marginTop: 20 }}>
      {/* Reporting package status strip — copy per client/state, see prototype EXPST map */}
      <Card style={{ padding: '15px 20px', display: 'flex', alignItems: 'center', gap: 14 }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 14, fontWeight: 600 }}>May 2026 reporting package</div>
          <div style={{ fontSize: 12.5, color: color.faint, marginTop: 1 }}>Copilot assembles the package; status follows the approval workflow.</div>
        </div>
        <StatusPill tone="neutral">Drafting · data complete</StatusPill>
      </Card>

      <div style={{ marginTop: 12, display: 'grid', gridTemplateColumns: '1.35fr 1fr', gap: 12 }}>
        {/* Loss ratio bar chart: ink bars, crimson when over pricing target */}
        <Card style={{ padding: '18px 20px' }}>
          <div style={{ display: 'flex', alignItems: 'baseline' }}>
            <div style={{ fontSize: 13.5, fontWeight: 600, flex: 1 }}>Loss ratio by month</div>
            <div style={{ fontSize: 11.5, color: color.faint }}>pricing target {s.target.toFixed(1)}% · <span style={{ color: color.brand }}>■</span> over target</div>
          </div>
          <div style={{ marginTop: 14, display: 'flex', alignItems: 'flex-end', gap: 14, height: 148 }}>
            {exp.map((r) => (
              <div key={r.m} style={{ flex: 1, height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', gap: 6 }}>
                <div style={{ fontFamily: font.mono, fontSize: 10.5, color: color.sub }}>{r.lr.toFixed(1)}%</div>
                <div style={{ width: '100%', maxWidth: 46, height: Math.max(18, (r.lr - 72) * 5.2), background: r.lr > s.target ? color.brand : color.ink, borderRadius: '5px 5px 2px 2px' }} />
                <div style={{ fontSize: 11, color: color.ghost }}>{r.m.slice(0, 3)}</div>
              </div>
            ))}
          </div>
        </Card>

        {/* Plan-level breakdown */}
        <Card style={{ padding: '18px 20px' }}>
          <div style={{ fontSize: 13.5, fontWeight: 600 }}>By plan · May 2026</div>
          <div style={{ marginTop: 12 }}>
            <GridRow cols="1.3fr 0.7fr 1fr 0.8fr" style={{ paddingBottom: 8, borderBottom: `1px solid ${color.lineSoft}`, ...th }}>
              <div>Plan</div><div style={{ textAlign: 'right' }}>EEs</div><div style={{ textAlign: 'right' }}>Paid PMPM</div><div style={{ textAlign: 'right' }}>Loss ratio</div>
            </GridRow>
            {s.plans.map(([name, ee], i) => {
              const w = Math.sin((i + 1) * 1.7);
              return (
                <GridRow key={name} cols="1.3fr 0.7fr 1fr 0.8fr" style={{ padding: '9px 0', borderBottom: `1px solid ${color.lineFaint}` }}>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{name}</div>
                  <div style={mono}>{ee.toLocaleString()}</div>
                  <div style={mono}>{fmt$((s.medP + s.rxP) * (1 + w * 0.08))}</div>
                  <div style={mono}>{(s.lr + w * 2.4).toFixed(1)}%</div>
                </GridRow>
              );
            })}
            <div style={{ marginTop: 12, fontSize: 12, color: color.faint, lineHeight: 1.55 }}>
              <AiMark />Reconciled to carrier control totals to the penny. Plan mapping maintained by the data agents.
            </div>
          </div>
        </Card>
      </div>

      {/* Full monthly detail */}
      <Card style={{ marginTop: 12, padding: '18px 20px' }}>
        <div style={{ fontSize: 13.5, fontWeight: 600 }}>Monthly experience detail</div>
        <div style={{ marginTop: 12 }}>
          <GridRow cols="0.9fr 0.8fr 1fr 1fr 1fr 1.1fr 0.8fr" style={{ paddingBottom: 8, borderBottom: `1px solid ${color.lineSoft}`, ...th }}>
            <div>Month</div><div style={{ textAlign: 'right' }}>EEs</div><div style={{ textAlign: 'right' }}>Med PMPM</div><div style={{ textAlign: 'right' }}>Rx PMPM</div><div style={{ textAlign: 'right' }}>Total paid</div><div style={{ textAlign: 'right' }}>Premium PMPM</div><div style={{ textAlign: 'right' }}>Loss ratio</div>
          </GridRow>
          {exp.map((r) => (
            <GridRow key={r.m} cols="0.9fr 0.8fr 1fr 1fr 1fr 1.1fr 0.8fr" style={{ padding: '8px 0', borderBottom: `1px solid ${color.lineFaint}` }}>
              <div style={{ fontSize: 12, color: color.sub }}>{r.m}</div>
              <div style={mono}>{r.ee.toLocaleString()}</div>
              <div style={mono}>{fmt$(r.med)}</div>
              <div style={mono}>{fmt$(r.rx)}</div>
              <div style={{ ...mono, fontWeight: 600 }}>{fmt$(r.tot)}</div>
              <div style={mono}>{fmt$(r.tot / (r.lr / 100))}</div>
              <div style={mono}>{r.lr.toFixed(1)}%</div>
            </GridRow>
          ))}
        </div>
      </Card>
    </div>
  );
}

function IbnpTab({ s }) {
  const { rows, dev } = lagTriangle(s);
  const cards = [
    { label: 'IBNP estimate', v: `$${s.ibnpM.toFixed(2)}M`, sub: 'as of May 2026' },
    { label: 'Explicit margin', v: '6.0%', sub: 'held constant' },
    { label: 'Method', v: 'CL + BF', sub: 'chain-ladder · BF blend on recent months' },
    { label: 'Back-test', v: '2.1% MAE', sub: 'last 3 quarters · actual vs estimate' },
  ];
  const triCols = '0.9fr repeat(6, 1fr) 1.05fr';
  return (
    <div style={{ marginTop: 20 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
        {cards.map((c) => (
          <Card key={c.label} style={{ padding: '16px 18px' }}>
            <div style={{ fontSize: 12, color: color.faint, fontWeight: 500 }}>{c.label}</div>
            <div style={{ marginTop: 6, fontFamily: font.mono, fontSize: 21, fontWeight: 600 }}>{c.v}</div>
            <div style={{ marginTop: 4, fontSize: 11.5, color: color.faint }}>{c.sub}</div>
          </Card>
        ))}
      </div>

      {/* Development triangle — diagonal (paid to date) highlighted #FCF6E9 */}
      <Card style={{ marginTop: 12, padding: '18px 20px' }}>
        <div style={{ display: 'flex', alignItems: 'baseline' }}>
          <div style={{ fontSize: 13.5, fontWeight: 600, flex: 1 }}>Paid claims development · cumulative paid ($000s)</div>
          <div style={{ fontSize: 11.5, color: color.faint }}>
            <span style={{ display: 'inline-block', width: 9, height: 9, background: color.diagonal, border: `1px solid ${color.diagonalBorder}`, borderRadius: 2 }} /> paid to date
          </div>
        </div>
        <div style={{ marginTop: 12 }}>
          <GridRow cols={triCols} style={{ paddingBottom: 8, borderBottom: `1px solid ${color.lineSoft}`, ...th, gap: 6 }}>
            <div>Incurred</div>
            {dev.map((_, j) => <div key={j} style={{ textAlign: 'right' }}>Lag {j}</div>)}
            <div style={{ textAlign: 'right' }}>Est. ultimate</div>
          </GridRow>
          {rows.map((r) => (
            <GridRow key={r.m} cols={triCols} style={{ padding: '7px 0', borderBottom: `1px solid ${color.lineFaint}`, alignItems: 'center', gap: 6 }}>
              <div style={{ fontSize: 12, color: color.sub }}>{r.m}</div>
              {r.cells.map((cell, j) => (
                <div key={j} style={{ ...mono, fontSize: 11.5, color: cell?.onDiagonal ? color.ink : color.sub, fontWeight: cell?.onDiagonal ? 600 : 400, background: cell?.onDiagonal ? color.diagonal : 'transparent', borderRadius: 4, padding: '2px 4px' }}>
                  {cell ? '$' + Math.round(cell.v).toLocaleString() : ''}
                </div>
              ))}
              <div style={{ ...mono, fontSize: 11.5, color: color.ink, paddingRight: 4 }}>${Math.round(r.ult).toLocaleString()}</div>
            </GridRow>
          ))}
          <GridRow cols={triCols} style={{ padding: '9px 0 2px', alignItems: 'center', gap: 6 }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: color.ghost }}>% complete</div>
            {dev.map((d, j) => <div key={j} style={{ ...mono, fontSize: 11.5, color: color.ai, fontWeight: 600, paddingRight: 4 }}>{(d * 100).toFixed(1)}%</div>)}
            <div />
          </GridRow>
        </div>
      </Card>

      {/* Copilot method note (per-client copy in mockData/prototype) */}
      <div style={{ marginTop: 12, display: 'flex', gap: 10, padding: '14px 16px', background: color.aiPanel, border: `1px solid ${color.aiPanelBorder}`, borderRadius: 11 }}>
        <div style={{ color: color.ai, fontWeight: 600 }}>✦</div>
        <div style={{ fontSize: 13, color: '#3B4046', lineHeight: 1.6, flex: 1, textWrap: 'pretty' }}>
          Completion factors are fit by Copilot and re-fit automatically when lag patterns shift; every re-fit is back-tested and surfaced for approval.
        </div>
      </div>
    </div>
  );
}

function UnderwritingTab({ s, clientId, workflow, nav }) {
  const rd = rateDevelopment(s);
  const rows = [
    { label: 'Experience claims PMPM · incurred', v: fmt$(rd.base), note: '12 months ending May 2026' },
    { label: 'Trend to policy midpoint · 14 mo', v: '× ' + rd.trendF.toFixed(3), note: `${s.medT.toFixed(1)}% med · ${s.rxT.toFixed(1)}% Rx` },
    { label: 'Trended experience claims', v: fmt$(rd.trended), note: '' },
    { label: 'Manual rate PMPM', v: fmt$(rd.manual), note: 'book rate · area-adjusted' },
    { label: 'Credibility-blended claims', v: fmt$(rd.blend), note: `${s.cred}% experience · ${100 - s.cred}% manual` },
    { label: 'Retention & administration', v: '+ ' + fmt$(rd.retention), note: '12.5% of claims' },
    { label: 'Stop-loss premium', v: '+ ' + fmt$(rd.stoploss), note: `specific ${s.ssl}` },
    { label: 'Required premium PMPM', v: fmt$(rd.reqPMPM), note: '', strong: true },
    { label: 'Current premium PMPM', v: fmt$(rd.curPMPM), note: 'in force' },
  ];
  const assumptions = [
    { label: 'Medical trend', v: `${s.medT.toFixed(1)}%`, src: 'Copilot fit · emerging experience' },
    { label: 'Rx trend', v: `${s.rxT.toFixed(1)}%`, src: 'Copilot fit' },
    { label: 'Credibility', v: `${s.cred}%`, src: '24 months of experience' },
    { label: 'Stop-loss · specific', v: s.ssl, src: 'policy terms' },
  ];
  return (
    <div style={{ marginTop: 20, display: 'grid', gridTemplateColumns: '1fr 1.35fr', gap: 12, alignItems: 'start' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {/* Dark action card — the headline of the tab */}
        <div style={{ background: color.ink, color: color.bg, borderRadius: 13, padding: '20px 22px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ fontSize: 12.5, color: '#B9BDB9', flex: 1 }}>{s.uwTitle}</div>
            {/* Status pill: light fill, status-colored text (see prototype) */}
          </div>
          <div style={{ marginTop: 14, fontFamily: font.mono, fontSize: 40, fontWeight: 600, letterSpacing: '-0.02em' }}>
            {s.action >= 0 ? '+' : ''}{s.action.toFixed(1)}%
          </div>
          <div style={{ marginTop: 4, fontSize: 13, color: '#B9BDB9' }}>
            recommended renewal action · carrier ask {s.ask >= 0 ? '+' : ''}{s.ask.toFixed(1)}%
          </div>
          {clientId === 'cascade' && workflow.approvals.cascadeUW === 'awaiting' && (
            <Button variant="primary" size="sm" style={{ marginTop: 16 }} onClick={() => nav.goQueue('cascadeUW')}>Review &amp; approve →</Button>
          )}
        </div>

        <Card style={{ padding: '18px 20px' }}>
          <div style={{ fontSize: 13.5, fontWeight: 600 }}>Assumptions</div>
          <div style={{ marginTop: 10 }}>
            {assumptions.map((a) => (
              <div key={a.label} style={{ display: 'flex', alignItems: 'baseline', gap: 10, padding: '9px 0', borderBottom: `1px solid ${color.lineFaint}` }}>
                <div style={{ fontSize: 13, fontWeight: 500, flex: 1 }}>{a.label}</div>
                <div style={{ fontFamily: font.mono, fontSize: 13, fontWeight: 600 }}>{a.v}</div>
                <div style={{ fontSize: 11, color: color.ai, background: color.aiTint, borderRadius: 5, padding: '2px 7px', whiteSpace: 'nowrap' }}>{a.src}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card style={{ padding: '18px 20px' }}>
        <div style={{ fontSize: 13.5, fontWeight: 600 }}>Rate development · PMPM</div>
        <div style={{ marginTop: 10 }}>
          {rows.map((r) => (
            <div key={r.label} style={{ display: 'flex', alignItems: 'baseline', gap: 12, padding: '9px 12px', borderBottom: `1px solid ${color.lineFaint}`, background: r.strong ? color.rowHover : '#fff', borderRadius: 7 }}>
              <div style={{ fontSize: 13, fontWeight: r.strong ? 600 : 500, flex: 1 }}>{r.label}</div>
              <div style={{ fontSize: 11.5, color: color.faint }}>{r.note}</div>
              <div style={{ fontFamily: font.mono, fontSize: 12.5, fontWeight: r.strong ? 600 : 500, minWidth: 86, textAlign: 'right' }}>{r.v}</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function ContributionsTab({ s, client, onAskCopilot }) {
  const rd = rateDevelopment(s);
  const tiers = contributionTiers(s, rd.reqPMPM);
  const split = `${Math.round(s.split * 100)} / ${Math.round((1 - s.split) * 100)}`;
  const cols = '1.5fr 0.6fr 0.9fr 0.9fr 0.9fr 1fr 0.8fr';
  return (
    <div style={{ marginTop: 20 }}>
      <Card style={{ padding: '15px 20px', display: 'flex', alignItems: 'center', gap: 14 }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 14, fontWeight: 600 }}>Contribution strategy</div>
          <div style={{ fontSize: 12.5, color: color.faint, marginTop: 1 }}>{split} employer-led · proposed rates effective {client.renewal}</div>
        </div>
        <Button variant="ai" size="sm" onClick={onAskCopilot}>✦ Model alternatives</Button>
      </Card>

      <Card style={{ marginTop: 12, padding: '18px 20px' }}>
        <div style={{ fontSize: 13.5, fontWeight: 600 }}>Monthly rates by tier · proposed at {s.action >= 0 ? '+' : ''}{s.action.toFixed(1)}%</div>
        <div style={{ marginTop: 12 }}>
          <GridRow cols={cols} style={{ paddingBottom: 8, borderBottom: `1px solid ${color.lineSoft}`, ...th }}>
            <div>Tier</div><div style={{ textAlign: 'right' }}>EEs</div><div style={{ textAlign: 'right' }}>Total rate</div><div style={{ textAlign: 'right' }}>Employer</div><div style={{ textAlign: 'right' }}>EE today</div><div style={{ textAlign: 'right' }}>EE proposed</div><div style={{ textAlign: 'right' }}>Δ / month</div>
          </GridRow>
          {tiers.map((t) => (
            <GridRow key={t.tier} cols={cols} style={{ padding: '10px 0', borderBottom: `1px solid ${color.lineFaint}`, alignItems: 'baseline' }}>
              <div style={{ fontSize: 13, fontWeight: 600 }}>{t.tier}</div>
              <div style={mono}>{t.ee.toLocaleString()}</div>
              <div style={mono}>{fmt0(t.rate)}</div>
              <div style={mono}>{fmt0(t.er)}</div>
              <div style={mono}>{fmt0(t.now)}</div>
              <div style={{ ...mono, fontWeight: 600 }}>{fmt0(t.prop)}</div>
              <div style={{ ...mono, color: color.brand }}>+${Math.round(t.prop - t.now)}/mo</div>
            </GridRow>
          ))}
        </div>
        <div style={{ marginTop: 12, fontSize: 12.5, color: color.faint, lineHeight: 1.6, textWrap: 'pretty' }}>
          <AiMark />Proposed employee contributions carry the renewal action at the current {split} split.
          Ask Copilot to model flat-dollar increases, a wellness credit, or an HDHP buy-down instead.
        </div>
      </Card>
    </div>
  );
}

// ---------- main screen ----------
// NOTE: The Overview tab (KPI cards, "Copilot read" insights, models & sign-off,
// monthly experience preview, data feeds) follows the same Card/Pill/AiMark vocabulary;
// its full per-client copy lives in the prototype HTML (DETAILS map in the logic class).

export default function ClientDetail({ clientId, nav, workflow, onAskCopilot }) {
  const client = CLIENTS.find((c) => c.id === clientId);
  const s = SEEDS[clientId];
  const { clientTab, setClientTab } = nav;

  return (
    <div style={{ maxWidth: 1060, margin: '0 auto', padding: '32px 32px 64px' }}>
      {/* Header: breadcrumb, name, meta, presence pill, Ask-Copilot button */}
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16 }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 12.5, color: color.faint }}>
            <span onClick={() => nav.setScreen('dashboard')} style={{ cursor: 'pointer' }}>Client book</span> / {client.name}
          </div>
          <div style={{ marginTop: 4, fontFamily: font.display, fontWeight: 600, fontSize: 26, letterSpacing: '-0.02em' }}>{client.name}</div>
          <div style={{ marginTop: 4, fontSize: 13, color: color.sub }}>{client.meta}</div>
        </div>
        <Button variant="ai" onClick={onAskCopilot} style={{ padding: '9px 14px', fontSize: 13 }}>✦ Ask about this client</Button>
      </div>

      {/* Tab bar — crimson underline on active */}
      <div style={{ marginTop: 22, display: 'flex', gap: 2, borderBottom: `1px solid ${color.line}` }}>
        {TABS.map(([id, label]) => {
          const on = clientTab === id;
          return (
            <div key={id} onClick={() => setClientTab(id)}
              style={{ padding: '9px 14px', fontSize: 13.5, fontWeight: on ? 600 : 500, color: on ? color.ink : '#7A817C', borderBottom: `2px solid ${on ? color.brand : 'transparent'}`, marginBottom: -1, cursor: 'pointer', whiteSpace: 'nowrap' }}>
              {label}
            </div>
          );
        })}
      </div>

      {clientTab === 'overview' && (
        <div style={{ marginTop: 24, fontSize: 13, color: color.sub }}>
          {/* See prototype DETAILS map: 4 KPI cards → "Copilot read" insights + monthly
              experience (left) · models & sign-off + data feeds (right). */}
          Overview tab — refer to the prototype HTML for the full per-client layout and copy.
        </div>
      )}
      {clientTab === 'exp' && <ExperienceTab s={s} clientId={clientId} workflow={workflow} nav={nav} />}
      {clientTab === 'ibnp' && <IbnpTab s={s} />}
      {clientTab === 'uw' && <UnderwritingTab s={s} clientId={clientId} workflow={workflow} nav={nav} />}
      {clientTab === 'contrib' && <ContributionsTab s={s} client={client} onAskCopilot={onAskCopilot} />}
    </div>
  );
}
