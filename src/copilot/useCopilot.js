// Copilot chat state — shared by the side panel and the workspace.
// Prototype uses canned answers with a 1.1s typing delay; production streams LLM output.

import { useState, useCallback } from 'react';
import { COPILOT_CHIPS, COPILOT_ANSWERS } from '../mockData';

export const GREETING = {
  role: 'ai',
  text: "Morning, Dana — I'm caught up on your book. Three approvals are waiting on you and I flagged four data items overnight. Ask me anything, or have me model a scenario.",
};

// Module-level so panel ↔ workspace share one conversation (swap for context/store in prod)
let sharedMessages = [GREETING];
let listeners = [];
const emit = () => listeners.forEach((l) => l([...sharedMessages]));

export default function useCopilot() {
  const [messages, setMessages] = useState([...sharedMessages]);
  const [typing, setTyping] = useState(false);
  const [artifactReady, setArtifactReady] = useState(true); // workspace shows the latest analysis by default

  useState(() => { listeners.push(setMessages); return () => { listeners = listeners.filter((l) => l !== setMessages); }; });

  const push = (msg) => { sharedMessages = [...sharedMessages, msg]; emit(); };

  const ask = useCallback((key) => {
    const chip = COPILOT_CHIPS.find((c) => c.key === key);
    const answer = COPILOT_ANSWERS[key];
    push({ role: 'user', text: chip.q });
    setTyping(true);
    setTimeout(() => {
      push({ role: 'ai', text: answer.text, artifact: !!answer.artifact });
      setTyping(false);
      if (answer.artifact) setArtifactReady(true);
    }, 1100);
  }, []);

  const askFreeform = useCallback((q) => {
    push({ role: 'user', text: q });
    setTyping(true);
    setTimeout(() => {
      push({
        role: 'ai',
        text: 'From May data: the rolling-12 loss ratio is 91.8% against a 92.5% target, the trend fit is stable, and no new claimants have crossed $200K. Want me to turn that into a scenario? I can build a working spreadsheet you can save.',
      });
      setTyping(false);
    }, 1100);
  }, []);

  return { messages, typing, artifactReady, ask, askFreeform, chips: COPILOT_CHIPS };
}
