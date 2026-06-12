// App shell: sidebar + topbar + screen router + copilot panel/workspace + global toast.
// State shape here is the contract the screens rely on.

import React, { useState, useCallback, useRef } from 'react';
import { color, font, layout } from './tokens';
import { CLIENTS, QUEUE, AGENTS, PEOPLE } from './mockData';
import { Toast, Avatar, Button } from './components/primitives';
import Sidebar from './components/Sidebar';
import Login from './screens/Login';
import Dashboard from './screens/Dashboard';
import ClientDetail from './screens/ClientDetail';
import ReviewQueue from './screens/ReviewQueue';
import Agents from './screens/Agents';
import Vault from './screens/Vault';
import CopilotPanel from './copilot/CopilotPanel';
import CopilotWorkspace from './copilot/CopilotWorkspace';

const SCREEN_TITLES = {
  dashboard: 'Home', client: 'Client detail', queue: 'Review queue',
  agents: 'Data agents', vault: 'Deliverables vault',
};

export function useToast() {
  const [toast, setToast] = useState(null);
  const timer = useRef(null);
  const show = useCallback((text) => {
    clearTimeout(timer.current);
    setToast(text);
    timer.current = setTimeout(() => setToast(null), 4200);
  }, []);
  return [toast, show];
}

export default function App() {
  // ---- routing ----
  const [screen, setScreen] = useState('login');         // login | dashboard | client | queue | agents | vault
  const [clientId, setClientId] = useState('cascade');
  const [clientTab, setClientTab] = useState('overview'); // overview | exp | ibnp | uw | contrib
  const [expandedQueue, setExpandedQueue] = useState('cascadeUW');

  // ---- workflow state ----
  // approval status per queue item: awaiting | approved | changes | blocked
  const [approvals, setApprovals] = useState({ cascadeUW: 'awaiting', harborIBNP: 'awaiting', orionMonthly: 'awaiting', brightlineUW: 'blocked' });
  const [agents, setAgents] = useState(AGENTS);
  const [toast, showToast] = useToast();

  // ---- copilot ----
  const [copilotOpen, setCopilotOpen] = useState(false);
  const [copilotExpanded, setCopilotExpanded] = useState(false);

  const openClient = (id) => { setClientId(id); setClientTab('overview'); setScreen('client'); };
  const goQueue = (expandId) => { if (expandId) setExpandedQueue(expandId); setScreen('queue'); };

  const approve = (id) => {
    const item = QUEUE.find((q) => q.id === id);
    setApprovals((a) => ({ ...a, [id]: 'approved' }));
    const tail = id === 'orionMonthly'
      ? 'delivering to the client portal and archiving to the vault'
      : 'routed to Priya Shah for release';
    showToast(`${item.title} approved — ${tail}.`);
  };
  const sendBack = (id) => {
    setApprovals((a) => ({ ...a, [id]: 'changes' }));
    showToast('Sent back to the preparer with your note.');
  };

  if (screen === 'login') return <Login onSignIn={() => setScreen('dashboard')} />;

  const nav = { screen, openClient, goQueue, setScreen, clientTab, setClientTab };
  const workflow = { approvals, approve, sendBack, showToast };

  return (
    <div style={{ fontFamily: font.body, color: color.ink, fontSize: 14, height: '100vh', overflow: 'hidden', background: color.bg, display: 'flex' }}>
      <Sidebar nav={nav} approvals={approvals} clientId={clientId} />

      <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
        {/* Topbar */}
        <div style={{ height: layout.topbarHeight, flexShrink: 0, borderBottom: `1px solid ${color.line}`, display: 'flex', alignItems: 'center', gap: 14, padding: '0 24px' }}>
          <div style={{ fontFamily: font.display, fontWeight: 600, fontSize: 16, letterSpacing: '-0.01em', flex: 1 }}>
            {SCREEN_TITLES[screen]}
          </div>
          {/* Presence: teammates online (overlapping avatar stack) */}
          <div style={{ display: 'flex' }}>
            <Avatar initials="PS" bg={PEOPLE.PS.bg} size={28} stacked title="Priya Shah — online" />
            <Avatar initials="MR" bg={PEOPLE.MR.bg} size={28} stacked title="Marcus Reed — online" />
            <Avatar initials="DK" bg={PEOPLE.DK.bg} size={28} stacked title="You" />
          </div>
          <Button variant="ai" style={{ borderRadius: 99, padding: '7px 15px', fontSize: 13 }} onClick={() => setCopilotOpen((v) => !v)}>
            ✦ Copilot
          </Button>
        </div>

        {/* Screen router */}
        <div style={{ flex: 1, overflow: 'auto' }}>
          {screen === 'dashboard' && <Dashboard nav={nav} workflow={workflow} />}
          {screen === 'client' && <ClientDetail clientId={clientId} nav={nav} workflow={workflow} onAskCopilot={() => setCopilotOpen(true)} />}
          {screen === 'queue' && <ReviewQueue expandedId={expandedQueue} setExpandedId={setExpandedQueue} workflow={workflow} />}
          {screen === 'agents' && <Agents agents={agents} setAgents={setAgents} showToast={showToast} />}
          {screen === 'vault' && <Vault showToast={showToast} />}
        </div>
      </div>

      {/* Copilot side panel (392px). Expands to full-screen workspace. */}
      {copilotOpen && !copilotExpanded && (
        <CopilotPanel
          contextLabel={screen === 'client' ? `Context: ${CLIENTS.find((c) => c.id === clientId).name}` : 'Context: your full book'}
          onClose={() => setCopilotOpen(false)}
          onExpand={() => setCopilotExpanded(true)}
        />
      )}
      {copilotExpanded && (
        <CopilotWorkspace
          contextLabel={screen === 'client' ? `Context: ${CLIENTS.find((c) => c.id === clientId).name}` : 'Context: your full book'}
          onCollapse={() => setCopilotExpanded(false)}
          showToast={showToast}
        />
      )}

      <Toast text={toast} />
    </div>
  );
}
