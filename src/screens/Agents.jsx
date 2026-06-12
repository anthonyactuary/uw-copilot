// Data agents — grid of carrier portal agents (status, schedule, last run, failed-state
// recovery) + 4-step "New agent" wizard modal.

import React, { useState } from 'react';
import { color, font } from '../tokens';
import { CLIENTS, WIZ_CARRIERS, WIZ_TYPES } from '../mockData';
import { Card, Button, StatusPill, CarrierMono, Modal } from '../components/primitives';

const TYPE_NAMES = { enr: 'Enrollment', clm: 'Paid claims', hcc: 'HCC' };

function AgentCard({ agent, onFix }) {
  const failed = agent.status === 'failed';
  return (
    <Card style={{ padding: '18px 20px', borderColor: failed ? color.brandTintBorder : color.line }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
        <CarrierMono size="lg">{agent.mono}</CarrierMono>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 14, fontWeight: 600 }}>{agent.carrier} portal agent</div>
          <div style={{ fontSize: 12, color: color.faint }}>{agent.pulls}</div>
        </div>
        <StatusPill tone={agent.status === 'ok' ? 'good' : failed ? 'bad' : 'neutral'}>
          {agent.status === 'ok' ? 'Healthy' : failed ? 'Needs attention' : 'Scheduled'}
        </StatusPill>
      </div>
      <div style={{ marginTop: 13, display: 'flex', flexDirection: 'column', gap: 5, fontSize: 12.5 }}>
        {[['Clients', agent.clients], ['Schedule', agent.sched], ['Last run', agent.last]].map(([k, v]) => (
          <div key={k} style={{ display: 'flex', gap: 8 }}>
            <div style={{ width: 74, color: color.ghost }}>{k}</div>
            <div style={{ color: k === 'Last run' && failed ? color.brand : color.body }}>{v}</div>
          </div>
        ))}
      </div>
      {failed && (
        <button onClick={onFix} style={{ marginTop: 12, background: color.brandTint, border: `1px solid ${color.brandTintBorder}`, color: color.brand, borderRadius: 8, padding: '8px 14px', fontSize: 12.5, fontWeight: 600, cursor: 'pointer', fontFamily: font.body }}>
          Update credentials &amp; retry
        </button>
      )}
    </Card>
  );
}

export default function Agents({ agents, setAgents, showToast }) {
  const [wizardOpen, setWizardOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [carrier, setCarrier] = useState(null);
  const [types, setTypes] = useState([]);
  const [clients, setClients] = useState([]);
  const [sched, setSched] = useState('5th of each month · 6:00 AM');

  const canNext = (step === 1 && carrier) || (step === 2 && types.length) || (step === 3 && clients.length) || step === 4;
  const stepLabels = {
    1: 'Step 1 of 4 · Choose the carrier portal',
    2: 'Step 2 of 4 · What should it pull?',
    3: 'Step 3 of 4 · Which clients does this cover?',
    4: 'Step 4 of 4 · Credentials & schedule',
  };

  const openWizard = () => { setWizardOpen(true); setStep(1); setCarrier(null); setTypes([]); setClients([]); };
  const create = () => {
    setAgents((a) => a.concat([{
      id: `a${a.length + 1}`,
      carrier, mono: WIZ_CARRIERS.find((c) => c.name === carrier)?.mono ?? '—',
      pulls: types.map((t) => TYPE_NAMES[t]).join(' · '),
      clients: CLIENTS.filter((c) => clients.includes(c.id)).map((c) => c.name).join(', '),
      sched, last: 'Never run — first run Jul 5', status: 'new',
    }]));
    setWizardOpen(false);
    showToast('Agent created — it will sign in and pull files on the 5th, then ingest automatically.');
  };

  const toggle = (list, setList, id) => setList(list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);
  const inputStyle = { width: '100%', padding: '10px 13px', border: '1px solid #D9D6CF', borderRadius: 9, fontSize: 13.5, background: '#fff', fontFamily: font.body };

  return (
    <div style={{ maxWidth: 1060, margin: '0 auto', padding: '32px 32px 64px' }}>
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 16 }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: font.display, fontWeight: 600, fontSize: 24, letterSpacing: '-0.02em' }}>Data agents</div>
          <div style={{ marginTop: 5, color: color.sub, fontSize: 13.5 }}>
            Each agent signs into a carrier portal on schedule, pulls enrollment, claims, and HCC files, and ingests them — no manual downloads.
          </div>
        </div>
        <Button variant="primary" onClick={openWizard} style={{ whiteSpace: 'nowrap' }}>+ New agent</Button>
      </div>

      <div style={{ marginTop: 24, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        {agents.map((a) => (
          <AgentCard key={a.id} agent={a} onFix={() => {
            setAgents((list) => list.map((x) => x.id === a.id ? { ...x, status: 'ok', last: 'Jun 12, 9:41 AM · credentials updated · 2 files ingested' } : x));
            showToast('Cigna agent retried successfully — May files ingested for Veridian Hotels.');
          }} />
        ))}
      </div>

      {wizardOpen && (
        <Modal width={560} onClose={() => setWizardOpen(false)}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: font.display, fontWeight: 600, fontSize: 18 }}>New data agent</div>
              <div style={{ marginTop: 3, fontSize: 12.5, color: color.sub }}>{stepLabels[step]}</div>
            </div>
            <div style={{ display: 'flex', gap: 5 }}>
              {[1, 2, 3, 4].map((i) => <div key={i} style={{ width: 22, height: 4, borderRadius: 99, background: i <= step ? color.brand : color.line }} />)}
            </div>
          </div>

          {step === 1 && (
            <div style={{ marginTop: 20, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 9 }}>
              {WIZ_CARRIERS.map((c) => (
                <div key={c.mono} onClick={() => setCarrier(c.name)}
                  style={{ border: `1.5px solid ${carrier === c.name ? color.brand : color.line}`, background: carrier === c.name ? '#FBF0ED' : '#fff', borderRadius: 11, padding: '14px 12px', cursor: 'pointer', textAlign: 'center' }}>
                  <CarrierMono size="lg">{c.mono}</CarrierMono>
                  <div style={{ marginTop: 8, fontSize: 12.5, fontWeight: 600 }}>{c.name}</div>
                </div>
              ))}
            </div>
          )}

          {step === 2 && (
            <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 9 }}>
              {WIZ_TYPES.map((t) => {
                const on = types.includes(t.id);
                return (
                  <div key={t.id} onClick={() => toggle(types, setTypes, t.id)}
                    style={{ display: 'flex', alignItems: 'center', gap: 12, border: `1.5px solid ${on ? color.brand : color.line}`, background: on ? '#FBF0ED' : '#fff', borderRadius: 11, padding: '13px 16px', cursor: 'pointer' }}>
                    <div style={{ width: 18, height: 18, borderRadius: 5, border: `1.5px solid ${on ? color.brand : '#D9D6CF'}`, background: on ? color.brand : '#fff', display: 'grid', placeItems: 'center', color: '#fff', fontSize: 11, fontWeight: 700 }}>{on ? '✓' : ''}</div>
                    <div>
                      <div style={{ fontSize: 13.5, fontWeight: 600 }}>{t.name}</div>
                      <div style={{ fontSize: 12, color: color.faint }}>{t.sub}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {step === 3 && (
            <>
              <div style={{ marginTop: 20, display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {CLIENTS.map((c) => {
                  const on = clients.includes(c.id);
                  return (
                    <div key={c.id} onClick={() => toggle(clients, setClients, c.id)}
                      style={{ border: `1.5px solid ${on ? color.brand : '#E2DFD8'}`, background: on ? '#FBF0ED' : '#fff', color: on ? color.brand : '#454B4E', borderRadius: 99, padding: '8px 15px', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>
                      {c.name}
                    </div>
                  );
                })}
              </div>
              <div style={{ marginTop: 14, fontSize: 12.5, color: color.faint }}>
                Plan mapping is inferred from the carrier's file layout — you can adjust it after the first pull.
              </div>
            </>
          )}

          {step === 4 && (
            <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div>
                <div style={{ fontSize: 12.5, fontWeight: 600, color: '#454B4E', marginBottom: 6 }}>Portal username</div>
                <input defaultValue="hc-svc-account@healthconsultants.com" style={inputStyle} />
              </div>
              <div>
                <div style={{ fontSize: 12.5, fontWeight: 600, color: '#454B4E', marginBottom: 6 }}>Portal password</div>
                <input type="password" defaultValue="••••••••••••" style={inputStyle} />
                <div style={{ marginTop: 5, fontSize: 11.5, color: color.faint }}>Stored in the credential vault — encrypted, never shown to Copilot in plain text.</div>
              </div>
              <div>
                <div style={{ fontSize: 12.5, fontWeight: 600, color: '#454B4E', marginBottom: 6 }}>Run schedule</div>
                <select value={sched} onChange={(e) => setSched(e.target.value)} style={{ ...inputStyle, color: color.ink }}>
                  <option>5th of each month · 6:00 AM</option>
                  <option>1st of each month · 6:00 AM</option>
                  <option>7th of each month · 6:00 AM</option>
                  <option>10th of each month · 6:00 AM</option>
                </select>
                <div style={{ marginTop: 5, fontSize: 11.5, color: color.faint }}>The agent retries daily for 5 days if the carrier hasn't posted files yet.</div>
              </div>
            </div>
          )}

          <div style={{ marginTop: 24, display: 'flex', gap: 9, justifyContent: 'flex-end', borderTop: `1px solid ${color.lineSoft}`, paddingTop: 18 }}>
            <Button variant="ghost" onClick={() => (step === 1 ? setWizardOpen(false) : setStep(step - 1))}>
              {step === 1 ? 'Cancel' : '← Back'}
            </Button>
            <Button variant="primary" style={{ opacity: canNext ? 1 : 0.45 }}
              onClick={() => { if (!canNext) return; step < 4 ? setStep(step + 1) : create(); }}>
              {step === 4 ? 'Create agent' : 'Continue →'}
            </Button>
          </div>
        </Modal>
      )}
    </div>
  );
}
