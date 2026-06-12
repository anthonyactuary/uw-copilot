// Health Consultants — mock data powering the prototype.
// In production these come from: client registry, model pipeline (Copilot drafts),
// approval workflow service, agent scheduler, and the deliverables vault.

export const PEOPLE = {
  DK: { name: 'Dana Kim', role: 'Senior Actuary', bg: '#181B1E' },
  MR: { name: 'Marcus Reed', role: 'Junior Actuary', bg: '#8A6D3B' },
  PS: { name: 'Priya Shah', role: 'Financial Manager', bg: '#5550C7' },
  TA: { name: 'Tom Alvarez', role: 'Junior FM', bg: '#3E6B8A' },
};

export const CLIENTS = [
  { id: 'cascade', name: 'Cascade County Schools', carriers: ['UHC', 'ESI'], ee: 2340, pmpm: 612, renewal: 'Sep 1, 2026', team: ['DK', 'MR'], alert: 'Enrollment anomaly',
    meta: 'Self-funded · UnitedHealthcare medical · Express Scripts Rx · 2,340 employees · renews Sep 1, 2026' },
  { id: 'brightline', name: 'Brightline Manufacturing', carriers: ['CIG', 'CVS'], ee: 1180, pmpm: 574, renewal: 'Jan 1, 2027', team: ['DK', 'PS'], alert: 'High-cost claimant',
    meta: 'Self-funded · Cigna medical · CVS Caremark Rx · 1,180 employees · renews Jan 1, 2027' },
  { id: 'harbor', name: 'Harbor Regional Health', carriers: ['UMR', 'ESI'], ee: 5608, pmpm: 649, renewal: 'Jul 1, 2026', team: ['PS', 'TA', 'DK'], alert: 'Lag pattern shift',
    meta: 'Self-funded · UMR medical · Express Scripts Rx · 5,608 employees · renews Jul 1, 2026' },
  { id: 'orion', name: 'Orion Logistics Group', carriers: ['AET'], ee: 3420, pmpm: 538, renewal: 'Oct 1, 2026', team: ['MR', 'DK'], alert: null,
    meta: 'Self-funded · Aetna medical + Rx · 3,420 employees · renews Oct 1, 2026' },
  { id: 'veridian', name: 'Veridian Hotels', carriers: ['CIG'], ee: 880, pmpm: 591, renewal: 'Nov 1, 2026', team: ['TA', 'PS'], alert: 'Data feed late',
    meta: 'Self-funded · Cigna medical + Rx · 880 employees · renews Nov 1, 2026' },
  { id: 'summit', name: 'Summit Ridge Foods', carriers: ['UHC', 'CVS'], ee: 1975, pmpm: 556, renewal: 'Jul 1, 2026', team: ['MR'], alert: null,
    meta: 'Self-funded · UnitedHealthcare medical · CVS Caremark Rx · 1,975 employees · renews Jul 1, 2026' },
];

// Per-client actuarial seeds — drive the deep-dive tabs (experience, IBNP triangle,
// rate development, contribution tiers). See ClientDetail.jsx for the derivations.
export const SEEDS = {
  cascade:    { ee: 2340, medP: 498.20, rxP: 114.28, lr: 91.8, target: 92.5, ibnpM: 2.94, action: 5.4, ask: 7.0, medT: 7.1, rxT: 9.2, cred: 82, ssl: '$300K', split: 0.80, uwTitle: '9/1/2026 renewal study', plans: [['PPO-1', 1212], ['HDHP-2', 574], ['HMO-3', 554]] },
  brightline: { ee: 1180, medP: 462.33, rxP: 111.77, lr: 96.4, target: 93.0, ibnpM: 1.62, action: 8.9, ask: 9.5, medT: 7.4, rxT: 9.8, cred: 71, ssl: '$250K', split: 0.78, uwTitle: '1/1/2027 renewal study · drafting', plans: [['PPO', 742], ['HDHP', 438]] },
  harbor:     { ee: 5608, medP: 529.40, rxP: 119.52, lr: 88.9, target: 91.0, ibnpM: 4.58, action: 2.8, ask: 4.5, medT: 6.9, rxT: 9.0, cred: 95, ssl: '$400K', split: 0.85, uwTitle: '7/1/2026 renewal · released Apr 22', dev: [0.38, 0.70, 0.85, 0.92, 0.96, 0.985], plans: [['EPO', 3120], ['PPO Buy-Up', 1604], ['HDHP', 884]] },
  orion:      { ee: 3420, medP: 441.08, rxP: 97.13, lr: 87.4, target: 90.5, ibnpM: 2.18, action: 3.1, ask: 5.0, medT: 6.7, rxT: 8.8, cred: 88, ssl: '$350K', split: 0.80, uwTitle: '10/1/2026 renewal · opens Jul 1', plans: [['PPO', 2210], ['HDHP', 1210]] },
  veridian:   { ee: 880,  medP: 478.85, rxP: 112.49, lr: 93.2, target: 92.0, ibnpM: 0.71, action: 6.2, ask: 7.5, medT: 7.2, rxT: 9.4, cred: 64, ssl: '$200K', split: 0.75, uwTitle: '11/1/2026 renewal · opens Aug 1', plans: [['PPO', 624], ['HDHP', 256]] },
  summit:     { ee: 1975, medP: 451.20, rxP: 105.27, lr: 84.1, target: 89.0, ibnpM: 1.05, action: 2.9, ask: 4.0, medT: 6.5, rxT: 8.6, cred: 78, ssl: '$275K', split: 0.82, uwTitle: '7/1/2026 renewal · released May 28', plans: [['PPO', 1318], ['HDHP', 657]] },
};

// Review queue: model runs drafted by Copilot, moving through the sign-off chain
// (Copilot draft → junior peer review → senior approve → FM release).
export const QUEUE = [
  {
    id: 'cascadeUW', clientId: 'cascade', client: 'Cascade County Schools', title: '9/1 Renewal Underwriting', type: 'Underwriting', tweakable: true,
    oneliner: 'Recommends +5.4% vs the carrier’s +7.0% ask',
    summary: 'Rolled forward from the 2025 study with paid claims through May. Medical trend re-fit to 7.1% on emerging experience; Rx trend eased to 9.2% under the new Express Scripts contract terms. Credibility 82% on 24 months of experience. April’s enrollment dip (plant closure) is carried into the exposure basis. Recommended renewal action: +5.4%, versus the carrier’s +7.0% ask.',
    diffs: [
      { label: 'Medical trend', from: '6.8%', to: '7.1%', note: 'emerging experience' },
      { label: 'Rx trend', from: '9.5%', to: '9.2%', note: 'new ESI contract terms' },
      { label: 'Credibility', from: '80%', to: '82%', note: '24 months of experience' },
      { label: 'Renewal action', from: '—', to: '+5.4%', note: 'vs +7.0% carrier ask' },
    ],
    chain: [
      { who: 'Copilot · draft', when: 'Jun 8, 6:12 AM' },
      { who: 'Marcus Reed · peer review', when: 'Jun 10 · approved with note' },
      { who: 'Dana Kim · approve', when: 'waiting on you' },
      { who: 'Priya Shah · release to client', when: 'after your approval' },
    ],
  },
  {
    id: 'harborIBNP', clientId: 'harbor', client: 'Harbor Regional Health', title: 'Q2 IBNP Estimate', type: 'IBNP', tweakable: false,
    oneliner: 'Completion factors re-fit; estimate moves to $4.58M',
    summary: 'UMR’s claims processor migration shifted the paid lag pattern by roughly 0.4 months. I re-fit completion factors on post-migration lags and back-tested against the last three quarters (mean absolute error 2.1%). The Q2 estimate moves from $4.21M to $4.58M; margin held at 6%.',
    diffs: [
      { label: 'Completion factor · mo 1', from: '0.42', to: '0.38', note: 'post-migration lag' },
      { label: 'IBNP estimate', from: '$4.21M', to: '$4.58M', note: '+8.8%' },
      { label: 'Explicit margin', from: '6.0%', to: '6.0%', note: 'unchanged' },
    ],
    chain: [
      { who: 'Copilot · draft', when: 'Jun 9, 6:20 AM' },
      { who: 'Tom Alvarez · peer review', when: 'Jun 11 · approved' },
      { who: 'Dana Kim · approve', when: 'waiting on you' },
      { who: 'Priya Shah · release', when: 'after your approval' },
    ],
  },
  {
    id: 'orionMonthly', clientId: 'orion', client: 'Orion Logistics Group', title: 'May Monthly Reporting', type: 'Monthly report', tweakable: false,
    oneliner: 'Clean roll-forward — nothing unusual flagged',
    summary: 'May data ingested from Aetna on the 5th and reconciled to the penny against the carrier control totals. YTD loss ratio moves 86.1% → 87.4%, in line with seasonality. No new claimants over $200K; enrollment steady. Nothing unusual flagged.',
    diffs: [
      { label: 'YTD loss ratio', from: '86.1%', to: '87.4%', note: 'in line with seasonality' },
      { label: 'Paid PMPM', from: '$531', to: '$538', note: 'May incurral' },
      { label: 'Members over $200K', from: '3', to: '3', note: 'no new entrants' },
    ],
    chain: [
      { who: 'Copilot · draft', when: 'Jun 7, 6:30 AM' },
      { who: 'Marcus Reed · peer review', when: 'Jun 9 · approved' },
      { who: 'Dana Kim · approve', when: 'waiting on you' },
      { who: 'Auto-deliver to client portal', when: 'after your approval' },
    ],
  },
  {
    id: 'brightlineUW', clientId: 'brightline', client: 'Brightline Manufacturing', title: '1/1 UW Refresh — HCC impact', type: 'Underwriting', tweakable: false,
    oneliner: 'Blocked — waiting on stop-loss reimbursement confirmation',
    summary: 'A claimant crossed $412K paid (oncology), above the $250K specific stop-loss deductible. I’ve drafted the refresh with the claimant lasered per the policy terms, but I’m holding it until the carrier confirms the reimbursement amount — expected by Jun 16.',
    diffs: [
      { label: 'Claims over deductible', from: '$0', to: '$162K', note: 'pending reimbursement' },
      { label: 'Net paid claims · YTD', from: '$4.86M', to: '$4.70M', note: 'after expected recovery' },
    ],
    chain: [
      { who: 'Copilot · draft', when: 'in progress — blocked on carrier' },
      { who: 'Marcus Reed · peer review', when: 'queued' },
      { who: 'Dana Kim · approve', when: 'queued' },
      { who: 'Priya Shah · release', when: 'queued' },
    ],
  },
];

// Overnight AI flags shown on the dashboard. `go` targets are screen routes.
export const ALERTS = [
  { tag: 'High-cost claimant', severity: 'high', client: 'Brightline Manufacturing', action: 'Review impact', target: { screen: 'client', clientId: 'brightline' },
    text: 'A claimant crossed $412K paid (oncology) — above the $250K stop-loss deductible. I drafted the impact on the 1/1 UW refresh and queued it pending the carrier’s reimbursement confirmation.' },
  { tag: 'Enrollment anomaly', severity: 'warn', client: 'Cascade County Schools', action: 'See client', target: { screen: 'client', clientId: 'cascade' },
    text: 'April enrollment fell 6.2% in plan HDHP-2 (612 → 574). Cross-checked against the payroll file — a plant-level layoff, not a data error. Exposure basis updated in the 9/1 draft.' },
  { tag: 'Completion factors re-fit', severity: 'warn', client: 'Harbor Regional Health', action: 'Review IBNP', target: { screen: 'queue', expand: 'harborIBNP' },
    text: 'Paid-claims lag shifted ~0.4 months after UMR’s processor migration. I re-fit the factors and back-tested 3 quarters; Q2 IBNP moves $4.21M → $4.58M.' },
  { tag: 'Agent needs attention', severity: 'high', client: 'Veridian Hotels', action: 'Fix credentials', target: { screen: 'agents' },
    text: 'The Cigna portal agent failed sign-in on Jun 5 — the password was likely rotated. May claims aren’t in yet; I’ll retry as soon as credentials are updated.' },
];

export const AGENTS = [
  { id: 'a1', carrier: 'UnitedHealthcare', mono: 'UHC', pulls: 'Enrollment · Paid claims · HCC', clients: 'Cascade County Schools, Summit Ridge Foods', sched: '5th of each month · 6:00 AM', last: 'Jun 5, 6:04 AM · 4 files ingested', status: 'ok' },
  { id: 'a2', carrier: 'Cigna', mono: 'CIG', pulls: 'Enrollment · Paid claims', clients: 'Brightline Manufacturing, Veridian Hotels', sched: '5th of each month · 6:00 AM', last: 'Jun 5 · sign-in failed (password rotated)', status: 'failed' },
  { id: 'a3', carrier: 'Express Scripts', mono: 'ESI', pulls: 'Rx claims · Rebates', clients: 'Cascade County Schools, Harbor Regional Health', sched: '6th of each month · 6:00 AM', last: 'Jun 6, 6:11 AM · 3 files ingested', status: 'ok' },
  { id: 'a4', carrier: 'Aetna', mono: 'AET', pulls: 'Enrollment · Paid claims · HCC', clients: 'Orion Logistics Group', sched: '5th of each month · 7:00 AM', last: 'Jun 5, 7:02 AM · 3 files ingested', status: 'ok' },
  { id: 'a5', carrier: 'CVS Caremark', mono: 'CVS', pulls: 'Rx claims', clients: 'Brightline Manufacturing, Summit Ridge Foods', sched: '7th of each month · 6:00 AM', last: 'Jun 7, 6:01 AM · 2 files ingested', status: 'ok' },
  { id: 'a6', carrier: 'UMR', mono: 'UMR', pulls: 'Enrollment · Paid claims · HCC', clients: 'Harbor Regional Health', sched: '5th of each month · 6:30 AM', last: 'Jun 5, 6:33 AM · 5 files ingested', status: 'ok' },
];

export const WIZ_CARRIERS = [
  { mono: 'UHC', name: 'UnitedHealthcare' }, { mono: 'CIG', name: 'Cigna' }, { mono: 'AET', name: 'Aetna' },
  { mono: 'CVS', name: 'CVS Caremark' }, { mono: 'UMR', name: 'UMR' }, { mono: 'ESI', name: 'Express Scripts' },
];

export const WIZ_TYPES = [
  { id: 'enr', name: 'Monthly enrollment by plan', sub: 'Subscriber & member counts, by plan and tier' },
  { id: 'clm', name: 'Monthly paid claims by plan', sub: 'Med/Rx paid amounts with incurred dates' },
  { id: 'hcc', name: 'High-cost claimant report', sub: 'Claimants over the stop-loss tracking threshold' },
];

export const VAULT = [
  { file: 'Summit Ridge Foods — 7/1 Renewal Underwriting (Final).xlsx', ext: 'XLS', tag: 'Underwriting', client: 'Summit Ridge Foods', by: 'Priya Shah', date: 'May 28, 2026', ver: 'v3 · final' },
  { file: 'Orion Logistics — April Monthly Report.pdf', ext: 'PDF', tag: 'Monthly report', client: 'Orion Logistics Group', by: 'Marcus Reed', date: 'May 15, 2026', ver: 'v1 · final' },
  { file: 'Harbor Regional Health — Q1 IBNP Opinion Letter.pdf', ext: 'PDF', tag: 'IBNP', client: 'Harbor Regional Health', by: 'Dana Kim', date: 'Apr 22, 2026', ver: 'v2 · final' },
  { file: 'Brightline — Stop-Loss Placement Analysis.xlsx', ext: 'XLS', tag: 'Analysis', client: 'Brightline Manufacturing', by: 'Dana Kim', date: 'Apr 10, 2026', ver: 'v1 · final' },
  { file: 'Cascade County Schools — 2025 Plan Year Settlement.pdf', ext: 'PDF', tag: 'Settlement', client: 'Cascade County Schools', by: 'Priya Shah', date: 'Mar 30, 2026', ver: 'v4 · final' },
];

// Canned copilot exchanges used by the prototype (production: streaming LLM responses).
export const COPILOT_CHIPS = [
  { key: 'enroll', q: 'Why did April enrollment drop?' },
  { key: 'scenario', q: 'Model Rx trend at 10.5%' },
  { key: 'renewal', q: 'Where does the 9/1 renewal stand?' },
];

export const COPILOT_ANSWERS = {
  enroll: { text: 'April’s dip is concentrated in plan HDHP-2: 612 → 574 employees (−6.2%). I cross-checked the payroll extract — all 38 terminations trace to the Maple St. plant closure on Apr 3, so it’s a true enrollment change, not a data error. PPO-1 (−0.3%) and HMO-3 (+0.1%) are stable, and 9 COBRA elections have come through so far. The lower exposure is already reflected in the 9/1 draft.' },
  scenario: { text: 'Done — I stress-tested the 9/1 renewal with Rx trend at 10.5% versus 9.2% in the draft. The recommended action moves from +5.4% to +6.1%, still under the carrier’s +7.0% ask. Here’s the working spreadsheet:', artifact: true },
  renewal: { text: 'The 9/1 underwriting is drafted and through Marcus’s peer review — it’s waiting on your approval in the queue. Headline: +5.4% recommended vs the carrier’s +7.0% ask, on med trend 7.1%, Rx trend 9.2%, credibility 82%. Once you approve, Priya releases it and the final file is archived to the vault.' },
};

// Scenario artifact rendered in the copilot workspace (columns: Current draft / Scenario / Δ)
export const ARTIFACT_ROWS = [
  { label: 'Rx trend', cur: '9.2%', scn: '10.5%', d: '+1.3 pts' },
  { label: 'Medical trend', cur: '7.1%', scn: '7.1%', d: '—' },
  { label: 'Projected Rx PMPM', cur: '$124.91', scn: '$126.78', d: '+$1.87' },
  { label: 'Projected Med PMPM', cur: '$533.57', scn: '$533.57', d: '—' },
  { label: 'Projected total PMPM', cur: '$658.48', scn: '$660.35', d: '+$1.87' },
  { label: 'Required premium PEPM', cur: '$1,435.20', scn: '$1,444.92', d: '+$9.72' },
  { label: 'Recommended renewal action', cur: '+5.4%', scn: '+6.1%', d: '+0.7 pts', strong: true },
];
